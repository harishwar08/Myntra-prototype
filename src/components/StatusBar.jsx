export default function StatusBar() {
  return (
    <div className="status-bar">
      <div className="s-time">4:58</div>
      <div className="s-right">
        {/* Mail icon */}
        <svg width="15" height="12" viewBox="0 0 24 18" fill="none" stroke="#111" strokeWidth="2">
          <rect x="1" y="1" width="22" height="16" rx="2" />
          <polyline points="1,2 12,11 23,2" />
        </svg>
        {/* X / Twitter icon */}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="#111">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
        {/* Speed */}
        <div className="s-kbs">0.00<br />KB/s</div>
        {/* WiFi */}
        <svg width="16" height="12" viewBox="0 0 32 22" fill="none" stroke="#111" strokeWidth="2.5" strokeLinecap="round">
          <path d="M1 7.5C5.5 2.5 10.5 0.5 16 0.5s10.5 2 15 7" />
          <path d="M5.5 12.5C8.5 9 12 7.5 16 7.5s7.5 1.5 10.5 5" />
          <path d="M10 17.5C12 15.5 14 14.5 16 14.5s4 1 6 3" />
          <circle cx="16" cy="21" r="1.5" fill="#111" stroke="none" />
        </svg>
        {/* Signal bars */}
        <svg width="24" height="12" viewBox="0 0 46 18" fill="#111">
          <rect x="0" y="10" width="4" height="8" rx="0.5" />
          <rect x="5.5" y="7" width="4" height="11" rx="0.5" />
          <rect x="11" y="4" width="4" height="14" rx="0.5" />
          <rect x="16.5" y="1" width="4" height="17" rx="0.5" />
          <rect x="24" y="10" width="4" height="8" rx="0.5" opacity="0.3" />
          <rect x="29.5" y="7" width="4" height="11" rx="0.5" opacity="0.3" />
          <rect x="35" y="4" width="4" height="14" rx="0.5" opacity="0.3" />
          <rect x="40.5" y="1" width="4" height="17" rx="0.5" opacity="0.3" />
        </svg>
        {/* Battery */}
        <svg width="24" height="13" viewBox="0 0 46 24" fill="none">
          <rect x="1" y="1" width="40" height="22" rx="3" stroke="#111" strokeWidth="2" />
          <rect x="41" y="7" width="4" height="10" rx="1.5" fill="#111" />
          <rect x="3" y="3" width="30" height="18" rx="2" fill="#111" />
        </svg>
        <span style={{ fontSize: '11px', fontWeight: 600, color: '#111' }}>80%</span>
      </div>
    </div>
  )
}
