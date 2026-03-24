import { useState } from 'react'
import { Routes, Route, Outlet } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import HomePage from './pages/HomePage'
import WishlistPage from './pages/WishlistPage'
import TryNowPage from './pages/TryNowPage'
import BottomNav from './components/BottomNav'
import './App.css'

function PhoneLayout() {
  const [activeNav, setActiveNav] = useState('Home')
  return (
    <div className="phone">
      <div className="page-scroll">
        <Outlet />
      </div>
      <BottomNav activeNav={activeNav} setActiveNav={setActiveNav} />
    </div>
  )
}

/* Try Now needs overflow:hidden so the R3F canvas gets real pixel height */
function TryNowLayout() {
  const [activeNav, setActiveNav] = useState('Home')
  return (
    <div className="phone">
      <div className="page-noscroll">
        <Outlet />
      </div>
      <BottomNav activeNav={activeNav} setActiveNav={setActiveNav} />
    </div>
  )
}

function App() {
  return (
    <>
      <div className="mockup-scene">
        <div className="iphone-frame">
          <div className="iphone-btn iphone-btn-silent"></div>
          <div className="iphone-btn iphone-btn-vol-up"></div>
          <div className="iphone-btn iphone-btn-vol-down"></div>
          <div className="iphone-btn iphone-btn-power"></div>

          <div className="iphone-screen">
            <Routes>
              <Route element={<PhoneLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/wishlist" element={<WishlistPage />} />
              </Route>
              <Route element={<TryNowLayout />}>
                <Route path="/try-now" element={<TryNowPage />} />
              </Route>
            </Routes>
          </div>

          <div className="iphone-home-bar"></div>
        </div>

        {/* ── Info panel (right of phone) ── */}
        <div className="info-panel">
          <div className="info-profile-wrap">
            <img src="/profile.png" alt="Harishwar Goud" className="info-avatar" />
          </div>

          <h2 className="info-heading">About the Concept</h2>
          <div className="info-card">
            <p className="info-card-text">
              This feature reimagines the wishlist by organizing saved items into
              categories like topwear, bottomwear, and footwear turning it into a
              structured wardrobe that reduces decision fatigue when users decide
              what to buy.
            </p>
            <p className="info-card-text" style={{ marginTop: 14 }}>
              The Try Now concept allows users to combine products on a 3D model
              to visualize complete outfits before purchase. By enabling
              interactive outfit previews, the feature reduces the cognitive
              effort required to imagine styling combinations.
            </p>
            <p className="info-card-text" style={{ marginTop: 14 }}>
              The goal is to improve decision confidence, enhance outfit
              discovery, and create a more intuitive fashion shopping experience.
            </p>
          </div>

          <h2 className="info-heading" style={{ marginTop: 28 }}>Disclamer</h2>
          <p className="info-disclaimer-text">
            This is an independent personal project. The feature concept was
            designed for learning and demonstration purposes.
          </p>
        </div>
      </div>
      <Analytics />
    </>
  )
}

export default App
