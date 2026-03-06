const TABS = ['All', 'Men', 'Women', 'Kids']

export default function TabsBar({ activeTab, setActiveTab }) {
  return (
    <div className="tabs-bar">
      {TABS.map((tab) => (
        <div
          key={tab}
          className={`ctab${activeTab === tab ? ' on' : ''}`}
          onClick={() => setActiveTab(tab)}
        >
          {tab}
        </div>
      ))}
      <div className="tabs-grid-btn">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      </div>
    </div>
  )
}
