"""
Pull exact design data (layout, typography, colours) and assets from a Figma node.

Usage (PowerShell):
    $env:FIGMA_TOKEN = "figd_..."        # personal access token, File content: read
    python scripts/figma_pull.py LnfWoFYDeqMzGRc5ioQOv2 743:8997 src/assets/figma-743-8997

Outputs into the out dir:
    node.json       raw Figma node JSON
    spec.md         readable spec: tree, sizes, auto-layout, fills, text styles
    *.png / *.svg   image fills + vector/icon layers found in the node
"""
import json
import os
import re
import sys
import urllib.request
import urllib.parse

API = "https://api.figma.com/v1"
def token_from_env_file():
    """FIGMA_TOKEN from .env.local in the project root (git-ignored), or None."""
    path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".env.local")
    if not os.path.exists(path):
        return None
    with open(path, encoding="utf-8") as f:
        for line in f:
            if line.startswith("FIGMA_TOKEN="):
                return line.split("=", 1)[1].strip() or None
    return None


TOKEN = os.environ.get("FIGMA_TOKEN") or os.environ.get("FIGMA_ACCESS_TOKEN") or token_from_env_file()
if not TOKEN:
    sys.exit("Set FIGMA_TOKEN first (Figma > Settings > Security > Personal access tokens).")


def get(url):
    req = urllib.request.Request(url, headers={"X-Figma-Token": TOKEN})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode())


def download(url, path):
    with urllib.request.urlopen(url, timeout=120) as r, open(path, "wb") as f:
        f.write(r.read())


def hexcolor(c, opacity=1.0):
    r, g, b = (round(c["r"] * 255), round(c["g"] * 255), round(c["b"] * 255))
    a = c.get("a", 1.0) * opacity
    h = f"#{r:02X}{g:02X}{b:02X}"
    return h if a >= 0.999 else f"{h} @ {a:.2f}"


def paint_str(p):
    if not p.get("visible", True):
        return None
    t = p["type"]
    if t == "SOLID":
        return hexcolor(p["color"], p.get("opacity", 1.0))
    if t.startswith("GRADIENT"):
        stops = ", ".join(f"{hexcolor(s['color'])} {round(s['position']*100)}%" for s in p["gradientStops"])
        return f"{t}({stops})"
    if t == "IMAGE":
        return f"IMAGE(ref={p.get('imageRef')}, scale={p.get('scaleMode')})"
    return t


def slug(s):
    s = re.sub(r"[^a-zA-Z0-9]+", "-", s).strip("-").lower()
    return s or "node"


file_key, node_id, out_dir = sys.argv[1], sys.argv[2].replace("-", ":"), sys.argv[3]
os.makedirs(out_dir, exist_ok=True)

data = get(f"{API}/files/{file_key}/nodes?ids={urllib.parse.quote(node_id)}&geometry=paths")
root = data["nodes"][node_id]["document"]
with open(os.path.join(out_dir, "node.json"), "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2)

lines = [f"# Figma spec — {root['name']} ({node_id})\n"]
image_refs = {}      # imageRef -> node name
vector_nodes = {}    # node id -> name
text_styles = {}     # unique text style signature -> count


def walk(n, depth=0, parent_abs=(0, 0)):
    ind = "  " * depth
    t = n["type"]
    bb = n.get("absoluteBoundingBox") or {}
    x, y = bb.get("x", 0) - parent_abs[0], bb.get("y", 0) - parent_abs[1]
    w, h = bb.get("width"), bb.get("height")
    head = f"{ind}- **{n['name']}** `{t}` {w}×{h} @ ({x:g},{y:g})"
    if not n.get("visible", True):
        head += " (hidden)"
    lines.append(head)

    props = []
    if n.get("layoutMode"):
        props.append(f"auto-layout {n['layoutMode']} gap={n.get('itemSpacing', 0)} "
                     f"pad=({n.get('paddingTop',0)},{n.get('paddingRight',0)},{n.get('paddingBottom',0)},{n.get('paddingLeft',0)}) "
                     f"align={n.get('primaryAxisAlignItems','MIN')}/{n.get('counterAxisAlignItems','MIN')} "
                     f"sizing={n.get('primaryAxisSizingMode','?')}/{n.get('counterAxisSizingMode','?')}")
    if n.get("layoutSizingHorizontal") or n.get("layoutSizingVertical"):
        props.append(f"sizing h={n.get('layoutSizingHorizontal')} v={n.get('layoutSizingVertical')}")
    if n.get("layoutGrow"):
        props.append(f"grow={n['layoutGrow']}")
    fills = [s for s in (paint_str(p) for p in n.get("fills", [])) if s]
    if fills:
        props.append("fill: " + " | ".join(fills))
    strokes = [s for s in (paint_str(p) for p in n.get("strokes", [])) if s]
    if strokes:
        props.append(f"stroke: {' | '.join(strokes)} {n.get('strokeWeight')}px {n.get('strokeAlign','')}")
    if n.get("cornerRadius"):
        props.append(f"radius={n['cornerRadius']}")
    if n.get("rectangleCornerRadii"):
        props.append(f"radii={n['rectangleCornerRadii']}")
    if n.get("opacity", 1) != 1:
        props.append(f"opacity={n['opacity']}")
    for e in n.get("effects", []):
        if e.get("visible", True):
            props.append(f"effect {e['type']} r={e.get('radius')} off={e.get('offset')} color={hexcolor(e['color']) if 'color' in e else ''}")
    if t == "TEXT":
        s = n.get("style", {})
        sig = (s.get("fontFamily"), s.get("fontPostScriptName"), s.get("fontWeight"), s.get("fontSize"),
               s.get("lineHeightPx"), s.get("letterSpacing"), fills[0] if fills else None)
        text_styles[sig] = text_styles.get(sig, 0) + 1
        props.append(f"font: {s.get('fontFamily')} ({s.get('fontPostScriptName')}) w{s.get('fontWeight')} "
                     f"{s.get('fontSize')}px / lh {s.get('lineHeightPx')}px ({s.get('lineHeightUnit')}) "
                     f"ls {s.get('letterSpacing')} align={s.get('textAlignHorizontal')} case={s.get('textCase','ORIGINAL')} "
                     f"autoResize={s.get('textAutoResize')}")
        props.append("text: " + json.dumps(n.get("characters", "")))
    for p in props:
        lines.append(f"{ind}  - {p}")

    for p in n.get("fills", []):
        if p["type"] == "IMAGE" and p.get("imageRef"):
            image_refs[p["imageRef"]] = n["name"]
    if t in ("VECTOR", "BOOLEAN_OPERATION", "STAR", "LINE", "ELLIPSE", "REGULAR_POLYGON") or \
       (t in ("FRAME", "GROUP", "INSTANCE", "COMPONENT") and n.get("children") and
            all(c["type"] in ("VECTOR", "BOOLEAN_OPERATION", "ELLIPSE", "LINE", "STAR", "REGULAR_POLYGON", "RECTANGLE", "GROUP")
                for c in n["children"])):
        vector_nodes[n["id"]] = n["name"]
        return  # export as one SVG, don't descend

    for c in n.get("children", []):
        walk(c, depth + 1, (bb.get("x", 0), bb.get("y", 0)))


walk(root)

lines.append("\n## Unique text styles\n")
for sig, cnt in sorted(text_styles.items(), key=lambda kv: -kv[1]):
    fam, ps, wgt, size, lh, ls, col = sig
    lines.append(f"- {fam} ({ps}) w{wgt} {size}px / lh {lh}px ls {ls} color {col} — used {cnt}×")

# ---- assets ----
assets = []
if image_refs:
    imgs = get(f"{API}/files/{file_key}/images")["meta"]["images"]
    for ref, name in image_refs.items():
        url = imgs.get(ref)
        if not url:
            continue
        ext = "png"
        try:
            with urllib.request.urlopen(url, timeout=60) as r:
                head = r.read(12)
            ext = "jpg" if head[:3] == b"\xff\xd8\xff" else "webp" if head[8:12] == b"WEBP" else "gif" if head[:3] == b"GIF" else "png"
        except Exception:
            pass
        path = os.path.join(out_dir, f"{slug(name)}.{ext}")
        download(url, path)
        assets.append(path)

if vector_nodes:
    ids = ",".join(vector_nodes)
    res = get(f"{API}/images/{file_key}?ids={urllib.parse.quote(ids)}&format=svg&svg_include_id=false")
    used = {}
    for nid, url in res.get("images", {}).items():
        if not url:
            continue
        base = slug(vector_nodes[nid])
        used[base] = used.get(base, 0) + 1
        name = base if used[base] == 1 else f"{base}-{used[base]}"
        path = os.path.join(out_dir, f"{name}.svg")
        download(url, path)
        assets.append(path)

# full-node PNG @2x for visual reference
res = get(f"{API}/images/{file_key}?ids={urllib.parse.quote(node_id)}&format=png&scale=2")
url = res.get("images", {}).get(node_id)
if url:
    path = os.path.join(out_dir, "_reference@2x.png")
    download(url, path)
    assets.append(path)

lines.append("\n## Exported assets\n")
lines += [f"- {os.path.relpath(p)}" for p in assets]

with open(os.path.join(out_dir, "spec.md"), "w", encoding="utf-8") as f:
    f.write("\n".join(lines))

print("\n".join(lines))
print(f"\nWrote {os.path.join(out_dir, 'spec.md')} and {len(assets)} asset(s).")
