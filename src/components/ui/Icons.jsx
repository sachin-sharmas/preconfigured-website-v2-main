import { useId } from 'react'

/**
 * Small inline icons used across the landing page. All draw in `currentColor`
 * so the parent text colour sets the icon colour. Sizes come from Figma.
 */

export function ArrowRight({ size = 16, strokeWidth = 1.33333, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M3.33594 8H12.6693" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 3.33333L12.6667 8L8 12.6667" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ArrowLeft({ size = 16, strokeWidth = 1.33333, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M12.6667 8H3.33333" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 12.6667L3.33333 8L8 3.33333" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ArrowUpRight({ size = 16, strokeWidth = 1.33333, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M4.66667 11.3333L11.3333 4.66667" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4.66667 4.66667H11.3333V11.3333" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** 20px chevron pointing right (tab lists / accordions). */
export function ChevronRight({ size = 20, strokeWidth = 1.5, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M7.5 4.5L13 10L7.5 15.5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** 11px check mark (the badge pills on the Platform page). */
export function Check({ size = 11, strokeWidth = 1.8, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M2 5.8 4.4 8.2 9 3.2" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* "Secure by design" card icons: the Figma glyphs (Platform 2909:2331), filled with the brand gradient. */
function SecurityGradient({ id, x1, y1, x2, y2 }) {
  return (
    <defs>
      <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits="userSpaceOnUse">
        <stop offset="0.05" stopColor="#690375" />
        <stop offset="0.6" stopColor="#CB429F" />
        <stop offset="1" stopColor="#E84C20" />
      </linearGradient>
    </defs>
  )
}

export function Fingerprint({ className = '' }) {
  const id = useId()
  return (
    <svg width="27" height="29" viewBox="0 0 27 29" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" fill={`url(#${id})`} d="M17.561 2.93296C16.6991 2.93296 16.6991 1.61719 17.561 1.61719H21.4228C24.2321 1.61719 26.528 3.92541 26.528 6.74758V10.6285C26.528 11.4946 25.2186 11.4946 25.2186 10.6285V6.74868C25.2186 4.65138 23.5088 2.93302 21.4217 2.93302L17.561 2.93296ZM6.10641 5.07096C5.18808 5.07096 4.43702 5.82573 4.43702 6.74859V22.1406C4.43702 23.0635 5.18808 23.8182 6.10641 23.8182H21.4228C22.3411 23.8182 23.0922 23.0635 23.0922 22.1406L23.0911 6.74859C23.0911 5.82573 22.34 5.07096 21.4217 5.07096H6.10641ZM19.3348 17.114C19.3348 17.9802 18.0255 17.9802 18.0255 17.114V13.9578C18.0255 13.0917 19.3348 13.0917 19.3348 13.9578V17.114ZM18.6711 11.3179C18.1927 10.4251 17.4789 9.67669 16.6139 9.15532C12.9086 6.92206 8.19343 9.6435 8.19343 13.9579V17.1142C8.19343 17.9803 9.50274 17.9803 9.50274 17.1142V13.9579C9.50274 12.7813 9.9832 11.7107 10.7556 10.9346C12.7914 8.8887 16.1698 9.41649 17.5217 11.9399C17.9286 12.7011 19.078 12.0791 18.6711 11.3179ZM13.1099 14.3585C13.1099 13.4924 14.4192 13.4924 14.4192 14.3585C14.4192 14.7814 14.5204 15.5983 13.7651 15.5983C13.0076 15.5983 13.1099 14.7803 13.1099 14.3585ZM13.1099 16.7599C13.1099 15.8937 14.4192 15.8937 14.4192 16.7599V19.8701C14.4192 20.7362 13.1099 20.7362 13.1099 19.8701V16.7599ZM16.8514 18.6334V13.9056C16.8514 13.0545 16.5031 12.2783 15.9438 11.7162C13.9803 9.74313 10.6777 11.1916 10.6777 13.9056C10.6777 14.7718 11.987 14.7718 11.987 13.9056C11.987 13.4174 12.1883 12.971 12.5111 12.6466C13.6511 11.501 15.542 12.3575 15.542 13.9056V18.6323C15.542 19.4995 16.8514 19.4995 16.8514 18.6334ZM10.6777 16.0329C10.6777 15.1668 11.987 15.1668 11.987 16.0329V18.6334C11.987 19.4995 10.6777 19.4995 10.6777 18.6334V16.0329ZM25.2184 18.2598C25.2184 17.3936 26.5277 17.3936 26.5277 18.2598V22.1406C26.5277 24.9639 24.2309 27.271 21.4226 27.271H17.5607C16.6989 27.271 16.6989 25.9553 17.5607 25.9553H21.4226C23.5085 25.9553 25.2184 24.237 25.2184 22.1396L25.2184 18.2598ZM9.96697 25.9552C10.8288 25.9552 10.8288 27.271 9.96697 27.271H6.10625C3.29688 27.271 1.00107 24.9638 1.00107 22.1406L1 18.2597C1 17.3936 2.30931 17.3936 2.30931 18.2597V22.1406C2.30931 24.2368 4.01917 25.9552 6.10622 25.9552L9.96697 25.9552ZM2.30934 10.6284C2.30934 11.4946 1.00003 11.4946 1.00003 10.6284V6.74865C1.00003 3.92541 3.29691 1.61826 6.10521 1.61826H9.96703C10.8289 1.61826 10.8289 2.93403 9.96703 2.93403L6.1063 2.93296C4.01931 2.93296 2.30939 4.65127 2.30939 6.74862L2.30934 10.6284Z" />
      <SecurityGradient id={id} x1="1" y1="11.0072" x2="26.5447" y2="17.8182" />
    </svg>
  )
}

export function Lock({ className = '' }) {
  const id = useId()
  return (
    <svg width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path fill={`url(#${id})`} d="M6.75 24.75C6.13125 24.75 5.60156 24.5297 5.16094 24.0891C4.72031 23.6484 4.5 23.1187 4.5 22.5V11.25C4.5 10.6313 4.72031 10.1016 5.16094 9.66094C5.60156 9.22031 6.13125 9 6.75 9H7.875V6.75C7.875 5.19375 8.42344 3.86719 9.52031 2.77031C10.6172 1.67344 11.9437 1.125 13.5 1.125C15.0562 1.125 16.3828 1.67344 17.4797 2.77031C18.5766 3.86719 19.125 5.19375 19.125 6.75V9H20.25C20.8687 9 21.3984 9.22031 21.8391 9.66094C22.2797 10.1016 22.5 10.6313 22.5 11.25V22.5C22.5 23.1187 22.2797 23.6484 21.8391 24.0891C21.3984 24.5297 20.8687 24.75 20.25 24.75H6.75ZM15.0891 18.4641C15.5297 18.0234 15.75 17.4937 15.75 16.875C15.75 16.2563 15.5297 15.7266 15.0891 15.2859C14.6484 14.8453 14.1187 14.625 13.5 14.625C12.8813 14.625 12.3516 14.8453 11.9109 15.2859C11.4703 15.7266 11.25 16.2563 11.25 16.875C11.25 17.4937 11.4703 18.0234 11.9109 18.4641C12.3516 18.9047 12.8813 19.125 13.5 19.125C14.1187 19.125 14.6484 18.9047 15.0891 18.4641ZM10.125 9H16.875V6.75C16.875 5.8125 16.5469 5.01562 15.8906 4.35938C15.2344 3.70312 14.4375 3.375 13.5 3.375C12.5625 3.375 11.7656 3.70312 11.1094 4.35938C10.4531 5.01562 10.125 5.8125 10.125 6.75V9Z" />
      <SecurityGradient id={id} x1="4.5" y1="9.77235" x2="23.0204" y2="13.5533" />
    </svg>
  )
}

export function Eye({ className = '' }) {
  const id = useId()
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path fill={`url(#${id})`} d="M17.7161 17.1328C18.737 16.112 19.2474 14.8724 19.2474 13.4141C19.2474 11.9557 18.737 10.7161 17.7161 9.69531C16.6953 8.67448 15.4557 8.16406 13.9974 8.16406C12.5391 8.16406 11.2995 8.67448 10.2786 9.69531C9.25781 10.7161 8.7474 11.9557 8.7474 13.4141C8.7474 14.8724 9.25781 16.112 10.2786 17.1328C11.2995 18.1536 12.5391 18.6641 13.9974 18.6641C15.4557 18.6641 16.6953 18.1536 17.7161 17.1328ZM11.7661 15.6453C11.1536 15.0328 10.8474 14.2891 10.8474 13.4141C10.8474 12.5391 11.1536 11.7953 11.7661 11.1828C12.3786 10.5703 13.1224 10.2641 13.9974 10.2641C14.8724 10.2641 15.6161 10.5703 16.2286 11.1828C16.8411 11.7953 17.1474 12.5391 17.1474 13.4141C17.1474 14.2891 16.8411 15.0328 16.2286 15.6453C15.6161 16.2578 14.8724 16.5641 13.9974 16.5641C13.1224 16.5641 12.3786 16.2578 11.7661 15.6453ZM6.23906 19.787C3.90573 18.2023 2.21406 16.078 1.16406 13.4141C2.21406 10.7502 3.90573 8.62587 6.23906 7.04115C8.5724 5.45642 11.1585 4.66406 13.9974 4.66406C16.8363 4.66406 19.4224 5.45642 21.7557 7.04115C24.0891 8.62587 25.7807 10.7502 26.8307 13.4141C25.7807 16.078 24.0891 18.2023 21.7557 19.787C19.4224 21.3717 16.8363 22.1641 13.9974 22.1641C11.1585 22.1641 8.5724 21.3717 6.23906 19.787Z" />
      <SecurityGradient id={id} x1="1.16406" y1="11.0695" x2="24.9933" y2="20.4342" />
    </svg>
  )
}

export function Certificate({ className = '' }) {
  const id = useId()
  return (
    <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path fill={`url(#${id})`} d="M20.694 24.2578L24.8568 20.125L23.599 18.8672L20.694 21.7122L19.526 20.5443L18.2682 21.832L20.694 24.2578ZM7.1875 10.7813H21.5625V8.38542H7.1875V10.7813ZM21.5625 27.5521C19.9054 27.5521 18.4928 26.9681 17.3249 25.8001C16.1569 24.6322 15.5729 23.2196 15.5729 21.5625C15.5729 19.9054 16.1569 18.4928 17.3249 17.3249C18.4928 16.1569 19.9054 15.5729 21.5625 15.5729C23.2196 15.5729 24.6322 16.1569 25.8001 17.3249C26.9681 18.4928 27.5521 19.9054 27.5521 21.5625C27.5521 23.2196 26.9681 24.6322 25.8001 25.8001C24.6322 26.9681 23.2196 27.5521 21.5625 27.5521ZM3.59375 26.3542V5.98958C3.59375 5.33073 3.82834 4.76671 4.29753 4.29753C4.76671 3.82834 5.33073 3.59375 5.98958 3.59375H22.7604C23.4193 3.59375 23.9833 3.82834 24.4525 4.29753C24.9217 4.76671 25.1563 5.33073 25.1563 5.98958V13.9857C24.5972 13.7062 24.0132 13.5015 23.4043 13.3717C22.7954 13.242 22.1814 13.1771 21.5625 13.1771H7.1875V15.5729H15.6927C15.3533 15.9123 15.0388 16.2817 14.7493 16.681C14.4599 17.0803 14.2053 17.5095 13.9857 17.9688H7.1875V20.3646H13.2669C13.227 20.5642 13.202 20.7589 13.1921 20.9486C13.1821 21.1382 13.1771 21.3429 13.1771 21.5625C13.1771 22.401 13.2919 23.2046 13.5215 23.9733C13.7511 24.742 14.0955 25.4757 14.5547 26.1745L14.375 26.3542L12.5781 24.5573L10.7813 26.3542L8.98438 24.5573L7.1875 26.3542L5.39063 24.5573L3.59375 26.3542Z" />
      <SecurityGradient id={id} x1="3.59375" y1="12.3631" x2="27.5521" y2="18.7827" />
    </svg>
  )
}


/* 22px line icons for the Resources cards (1.5px strokes, currentColor). */
export function Calendar({ size = 22, strokeWidth = 1.5, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4.5" width="16" height="14.5" rx="2" />
        <path d="M3 9h16M7.5 2.5v4M14.5 2.5v4" />
      </g>
    </svg>
  )
}

export function Book({ size = 22, strokeWidth = 1.5, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 6.5c-1.6-1.4-3.9-2-7.5-2v12.5c3.6 0 5.9.6 7.5 2 1.6-1.4 3.9-2 7.5-2V4.5c-3.6 0-5.9.6-7.5 2Z" />
        <path d="M11 6.5V19" />
      </g>
    </svg>
  )
}

/* 24px line icons for the event detail rows (Figma Event 9 / Event 10: calendar, pin, people, person, clock). */
function LineIcon({ size, strokeWidth, className, children }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        {children}
      </g>
    </svg>
  )
}

export function CalendarDay({ size = 24, strokeWidth = 1.25, className = '' }) {
  return (
    <LineIcon size={size} strokeWidth={strokeWidth} className={className}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </LineIcon>
  )
}

export function MapPin({ size = 24, strokeWidth = 1.25, className = '' }) {
  return (
    <LineIcon size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </LineIcon>
  )
}

export function People({ size = 24, strokeWidth = 1.25, className = '' }) {
  return (
    <LineIcon size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="9" cy="8.5" r="3.25" />
      <path d="M3 19.5c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />
      <path d="M15.5 5.6a3.25 3.25 0 0 1 0 5.8M17.5 14.3c2 .7 3.5 2.5 3.5 5.2" />
    </LineIcon>
  )
}

export function Person({ size = 24, strokeWidth = 1.25, className = '' }) {
  return (
    <LineIcon size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="8" r="3.75" />
      <path d="M5 20.5c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5" />
    </LineIcon>
  )
}

export function Clock({ size = 24, strokeWidth = 1.25, className = '' }) {
  return (
    <LineIcon size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </LineIcon>
  )
}

export function ExternalLink({ size = 14, strokeWidth = 1.25, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.5 7.75v3.5a1 1 0 0 1-1 1H2.75a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1h3.5" />
        <path d="M8.75 1.75h3.5v3.5M6 8l6.25-6.25" />
      </g>
    </svg>
  )
}

export function ChevronDown({ size = 20, strokeWidth = 1.5, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M5 7.5 10 12.5 15 7.5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
