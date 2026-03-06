import { useNavigate } from "react-router-dom"
import StatusBar from "../components/StatusBar"
import Scene from "../components/Scene"

export default function TryNowPage() {
  const navigate = useNavigate()

  return (
    <div className="trynow-root">
      <StatusBar />

      {/* ── HEADER ── */}
      <div className="trynow-header">
        <button className="trynow-back" onClick={() => navigate(-1)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
            stroke="#111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>
          </svg>
        </button>
        <span className="trynow-title">Try Now</span>
        <span className="trynow-hint">Drag to rotate</span>
      </div>

      {/* ── 3D CANVAS ── */}
      <div className="trynow-canvas">
        <Scene onCTA={() => navigate("/wishlist")} />
        <div className="trynow-cta-over" style={{ bottom: "10px" }}>
          <button className="trynow-cta" onClick={() => navigate("/wishlist")}>
            GET THE LOOK
          </button>
        </div>
        <div className="tnlabel tnlabel-shirt">
          <div className="tnlabel-dot" />
          <div className="tnlabel-line" />
          <span className="tnlabel-text">Tap to change</span>
        </div>
        <div className="tnlabel tnlabel-pants">
          <div className="tnlabel-dot" />
          <div className="tnlabel-line" />
          <span className="tnlabel-text">Tap to change</span>
        </div>
        <div className="tnlabel tnlabel-shoes">
          <div className="tnlabel-dot" />
          <div className="tnlabel-line" />
          <span className="tnlabel-text">Tap to change</span>
        </div>
      </div>
    </div>
  )
}
