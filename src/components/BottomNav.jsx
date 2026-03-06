const NAV_ITEMS = [
  { id: 'Home', label: 'Home' },
  { id: 'fwd', label: 'Under ₹999' },
  { id: 'mnow', label: 'From 30 min' },
  { id: 'luxe', label: 'Luxury' },
  { id: 'bag', label: 'Bag' },
]

function NavIcon({ id, active }) {
  if (id === 'Home') {
    return (
      <img
        src="/myntra-logo.png"
        alt="Myntra"
        style={{ width: 28, height: 24, objectFit: 'contain', display: 'block' }}
      />
    )
  }
  if (id === 'fwd') {
    return <div className="logo-fwd">fwd</div>
  }
  if (id === 'mnow') {
    return (
      <div className="logo-mnow">
        <span className="mm">M</span>
        <span className="now">now</span>
      </div>
    )
  }
  if (id === 'luxe') {
    return <div className="logo-luxe">LUXE</div>
  }
  if (id === 'bag') {
    return (
      <>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
        <div className="cart-badge">1</div>
      </>
    )
  }
  return null
}

export default function BottomNav({ activeNav, setActiveNav }) {
  return (
    <div className="bottom-nav">
      {NAV_ITEMS.map((item) => {
        const isOn = activeNav === item.id
        return (
          <div
            key={item.id}
            className={`nav-tab${isOn ? ' on' : ''}`}
            onClick={() => setActiveNav(item.id)}
          >
            <div className="nav-icon-wrap">
              <NavIcon id={item.id} active={isOn} />
            </div>
            <div className="nav-lbl">{item.label}</div>
          </div>
        )
      })}
    </div>
  )
}
