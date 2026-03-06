export default function FeaturedBrands() {
  return (
    <>
      <div className="feat-hdr">
        <div className="feat-title">
          Featured <span>Brands</span>
        </div>
        <div className="ad-badge">AD</div>
      </div>

      <div className="feat-grid">
        {/* Left card */}
        <div className="feat-card">
          <img
            src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=300&h=400&fit=crop&auto=format&crop=top"
            alt="Min 40% OFF Brand"
            loading="lazy"
          />
          <div className="feat-overlay">
            <div className="feat-disc">MIN 40% OFF</div>
          </div>
        </div>

        {/* Right card with play button */}
        <div className="feat-card">
          <img
            src="https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=300&h=400&fit=crop&auto=format&crop=top"
            alt="Up to 50% OFF"
            loading="lazy"
          />
          <div className="feat-overlay">
            <div className="feat-disc">UP TO 50% OFF</div>
          </div>
          <div className="play-btn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
              <polygon points="6,3 20,12 6,21" />
            </svg>
          </div>
        </div>
      </div>
    </>
  )
}
