export default function LocationRow() {
  return (
    <div className="loc-row">
      <svg width="13" height="16" viewBox="0 0 16 20" fill="#333" style={{ flexShrink: 0 }}>
        <path d="M8 0C5.24 0 3 2.24 3 5c0 3.75 5 11 5 11s5-7.25 5-11c0-2.76-2.24-5-5-5zm0 7.5C6.62 7.5 5.5 6.38 5.5 5S6.62 2.5 8 2.5 10.5 3.62 10.5 5 9.38 7.5 8 7.5z" />
      </svg>
      <span className="loc-text">
        Deliver to <b>Harishwar - Hyderabad</b>
      </span>
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#444" strokeWidth="2.5" strokeLinecap="round" style={{ flexShrink: 0 }}>
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  )
}
