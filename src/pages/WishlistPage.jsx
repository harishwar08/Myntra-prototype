import { useState } from "react"
import { useNavigate } from "react-router-dom"
import StatusBar from "../components/StatusBar"

const CATEGORIES = [
  { id: "topwear",    label: "Topwear",     count: 5, rating: 4.5, reviews: "2.1k",  img: "https://plus.unsplash.com/premium_photo-1725075088693-1c51b6084294?w=200&h=260&fit=crop&crop=top&auto=format" },
  { id: "bottomwear", label: "Bottom wear", count: 5, rating: 4.4, reviews: "3.8k",  img: "https://images.unsplash.com/photo-1714729382668-7bc3bb261662?w=200&h=260&fit=crop&crop=top&auto=format" },
  { id: "footwear",   label: "Foot wear",   count: 5, rating: 4.6, reviews: "11.3k", img: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=200&h=260&fit=crop&auto=format" },
]

const TOPWEAR_FILTERS    = ["T-Shirts", "Shirts", "Hoodies", "Sweaters", "Jackets"]
const BOTTOMWEAR_FILTERS = ["Jeans", "Chinos", "Joggers", "Trousers", "Shorts"]
const FOOTWEAR_FILTERS   = ["Sneakers", "Loafers", "Formal Shoes", "Slip-ons", "Boots"]

const TOPWEAR_ITEMS = [
  {
    id: 1, filter: "T-Shirts",
    brand: "Armani Exchange",
    desc: "Logo-Embossed Premium Cotton T-Shirt",
    price: 2999, mrp: 5999, discountPct: "50% OFF!", bestPrice: 2499,
    delivery: "Mar 6", rating: 4.5, reviews: "8.2k",
    img: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=300&h=420&fit=crop&crop=top&auto=format",
  },
  {
    id: 2, filter: "Shirts",
    brand: "Ralph Lauren",
    desc: "Oxford Slim-Fit Button-Down Shirt",
    price: 5499, mrp: 9999, discountPct: "45% OFF!", bestPrice: 4799,
    delivery: "Mar 6", rating: 4.7, reviews: "14.3k",
    img: "https://images.unsplash.com/photo-1740711152088-88a009e877bb?w=300&h=420&fit=crop&crop=top&auto=format",
  },
  {
    id: 3, filter: "Hoodies",
    brand: "Tommy Hilfiger",
    desc: "Flag Logo Fleece-lined Hoodie",
    price: 4499, mrp: 7999, discountPct: "44% OFF!", bestPrice: 3799,
    delivery: "Mar 7", rating: 4.4, reviews: "6.7k",
    img: "https://images.unsplash.com/photo-1728394604722-c1007e3edf09?w=300&h=420&fit=crop&crop=top&auto=format",
  },
  {
    id: 4, filter: "Sweaters",
    brand: "United Colors of Benetton",
    desc: "Merino Wool Crew-neck Sweater",
    price: 3799, mrp: 6999, discountPct: "46% OFF!", bestPrice: 3199,
    delivery: "Mar 7", rating: 4.3, reviews: "4.1k",
    img: "https://images.unsplash.com/photo-1750390200293-92d5a788d3a2?w=300&h=420&fit=crop&crop=top&auto=format",
  },
  {
    id: 5, filter: "Jackets",
    brand: "Superdry",
    desc: "Fuji Mountain Padded Jacket",
    price: 7999, mrp: 14999, discountPct: "47% OFF!", bestPrice: 6999,
    delivery: "Mar 8", rating: 4.6, reviews: "9.8k",
    img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=300&h=420&fit=crop&crop=top&auto=format",
  },
]

const BOTTOMWEAR_ITEMS = [
  {
    id: 6, filter: "Jeans",
    brand: "Levi's",
    desc: "512 Slim Taper Premium Selvedge Jeans",
    price: 3999, mrp: 6999, discountPct: "43% OFF!", bestPrice: 3499,
    delivery: "Mar 6", rating: 4.6, reviews: "41.2k",
    img: "https://images.unsplash.com/photo-1754555009601-498e9873197e?w=300&h=420&fit=crop&crop=top&auto=format",
  },
  {
    id: 7, filter: "Chinos",
    brand: "Polo Ralph Lauren",
    desc: "Stretch Slim Fit Chino Trousers",
    price: 4999, mrp: 8999, discountPct: "44% OFF!", bestPrice: 4299,
    delivery: "Mar 6", rating: 4.5, reviews: "8.7k",
    img: "https://images.unsplash.com/photo-1768696081547-f577a38c4eb1?w=300&h=420&fit=crop&crop=top&auto=format",
  },
  {
    id: 8, filter: "Joggers",
    brand: "Adidas",
    desc: "Tiro 23 League Training Joggers",
    price: 2799, mrp: 4999, discountPct: "44% OFF!", bestPrice: 2299,
    delivery: "Mar 7", rating: 4.4, reviews: "15.3k",
    img: "https://images.unsplash.com/photo-1654465371796-bed91651c3db?w=300&h=420&fit=crop&crop=top&auto=format",
  },
  {
    id: 9, filter: "Trousers",
    brand: "Peter England Elite",
    desc: "Ultra Slim Formal Flat-Front Trousers",
    price: 2499, mrp: 4499, discountPct: "44% OFF!", bestPrice: 1999,
    delivery: "Mar 7", rating: 4.3, reviews: "5.6k",
    img: "https://images.unsplash.com/photo-1584865288642-42078afe6942?w=300&h=420&fit=crop&crop=top&auto=format",
  },
  {
    id: 10, filter: "Shorts",
    brand: "Under Armour",
    desc: "Vanish Woven 6-inch Training Shorts",
    price: 2199, mrp: 3999, discountPct: "45% OFF!", bestPrice: 1799,
    delivery: "Mar 8", rating: 4.4, reviews: "11.8k",
    img: "https://images.unsplash.com/photo-1769072060303-e6601d5e8822?w=300&h=420&fit=crop&crop=top&auto=format",
  },
]

const FOOTWEAR_ITEMS = [
  {
    id: 11, filter: "Sneakers",
    brand: "Adidas",
    desc: "Ultraboost 23 Running Sneakers",
    price: 8999, mrp: 15999, discountPct: "44% OFF!", bestPrice: 7999,
    delivery: "Mar 6", rating: 4.7, reviews: "52.3k",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=420&fit=crop&auto=format",
  },
  {
    id: 12, filter: "Loafers",
    brand: "Clarks",
    desc: "Craftmaster Hall Leather Loafers",
    price: 5499, mrp: 9999, discountPct: "45% OFF!", bestPrice: 4799,
    delivery: "Mar 6", rating: 4.5, reviews: "9.1k",
    img: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=300&h=420&fit=crop&auto=format",
  },
  {
    id: 13, filter: "Formal Shoes",
    brand: "Hush Puppies",
    desc: "Carter Oxford Full-Grain Leather Shoes",
    price: 4999, mrp: 8999, discountPct: "44% OFF!", bestPrice: 4299,
    delivery: "Mar 7", rating: 4.4, reviews: "7.4k",
    img: "https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?w=300&h=420&fit=crop&auto=format",
  },
  {
    id: 14, filter: "Slip-ons",
    brand: "Vans",
    desc: "Classic Slip-On Checkerboard Canvas",
    price: 3499, mrp: 5999, discountPct: "42% OFF!", bestPrice: 2999,
    delivery: "Mar 7", rating: 4.5, reviews: "18.6k",
    img: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=300&h=420&fit=crop&auto=format",
  },
  {
    id: 15, filter: "Boots",
    brand: "Timberland",
    desc: "6-Inch Premium Waterproof Boots",
    price: 12999, mrp: 19999, discountPct: "35% OFF!", bestPrice: 11499,
    delivery: "Mar 8", rating: 4.6, reviews: "14.2k",
    img: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=300&h=420&fit=crop&auto=format",
  },
]

function GreenStar() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="#4CAF50">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}

function WardrobeHeader() {
  const navigate = useNavigate()
  return (
    <div className="mw-header">
      <button className="mw-back-btn" onClick={() => navigate(-1)}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5" /><path d="M12 19l-7-7 7-7" />
        </svg>
      </button>
      <div className="mw-title-block">
        <div className="mw-title">My Wardrobe</div>
        <div className="mw-count">15 Items</div>
      </div>
      <div className="mw-header-right">
        <button className="mw-trynow-btn" onClick={() => navigate('/try-now')}>Try Now</button>
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
        </svg>
        <div className="mw-bag-wrap">
          <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          <div className="mw-bag-badge">2</div>
        </div>
      </div>
    </div>
  )
}

function CategorySection({ activeCategory, setActiveCategory }) {
  return (
    <div className="mw-cat-section">
      <div className="mw-cat-row-wrap">
        <div className="mw-cat-row">
          {CATEGORIES.map((cat) => {
            const isSel = activeCategory === cat.id
            return (
              <div key={cat.id} className={`mw-cat-card${isSel ? " mw-cat-sel" : ""}`} onClick={() => setActiveCategory(cat.id)}>
                <div className="mw-cat-img-wrap">
                  <img src={cat.img} alt={cat.label} loading="lazy" className="mw-cat-img" />
                </div>
                <div className="mw-cat-label">{cat.label}</div>
                <div className="mw-cat-count">{cat.count} Items</div>
              </div>
            )
          })}
        </div>
        <div className="mw-cat-scroll-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </div>
      </div>
    </div>
  )
}

function FilterRow({ activeFilter, setActiveFilter, filters }) {
  const [open, setOpen] = useState(true)
  return (
    <div className="mw-filter-row">
      <div
        className="mw-filter-chips-wrap"
        style={{
          maxHeight: open ? "52px" : "0px",
          opacity:   open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
        }}
      >
        <div className="mw-filter-chips">
          {filters.map((f) => (
            <button key={f} className={`mw-chip${activeFilter === f ? " mw-chip-on" : ""}`} onClick={() => setActiveFilter(f)}>{f}</button>
          ))}
        </div>
      </div>
      <button
        className="mw-filter-toggle"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Collapse filters" : "Expand filters"}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
    </div>
  )
}

function ProductCard({ item }) {
  const [wished, setWished] = useState(false)
  return (
    <div className="mw-prod-card">
      <div className="mw-prod-img-wrap">
        <img src={item.img} alt={item.brand} loading="lazy" className="mw-prod-img" />
        <button className="mw-prod-heart" onClick={() => setWished((w) => !w)}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <div className="mw-prod-chip">
          <span className="mw-prod-chip-num">{item.rating}</span>
          <GreenStar />
          <span className="mw-prod-chip-pipe">|</span>
          <span className="mw-prod-chip-rev">{item.reviews}</span>
        </div>
      </div>
      <div className="mw-prod-body">
        <div className="mw-prod-brand">{item.brand}</div>
        <div className="mw-prod-price-row">
          <span className="mw-prod-price">&#8377;{item.price.toLocaleString("en-IN")}</span>
          <span className="mw-prod-mrp">&#8377;{item.mrp.toLocaleString("en-IN")}</span>
          <span className="mw-prod-disc">{item.discountPct}</span>
        </div>
        <button className="mw-move-to-bag">MOVE TO BAG</button>
      </div>
    </div>
  )
}

const ALL_ITEMS = [
  FOOTWEAR_ITEMS[0],  // Adidas Ultraboost Sneakers
  BOTTOMWEAR_ITEMS[0], // Levi's Jeans
  TOPWEAR_ITEMS[0],   // Armani Exchange T-Shirt
  BOTTOMWEAR_ITEMS[1], // Polo Ralph Lauren Chinos
  FOOTWEAR_ITEMS[1],  // Clarks Loafers
  TOPWEAR_ITEMS[1],   // Ralph Lauren Shirt
  FOOTWEAR_ITEMS[2],  // Hush Puppies Formal Shoes
  BOTTOMWEAR_ITEMS[2], // Adidas Joggers
  TOPWEAR_ITEMS[2],   // Tommy Hilfiger Hoodie
  FOOTWEAR_ITEMS[3],  // Vans Slip-ons
  BOTTOMWEAR_ITEMS[3], // Peter England Trousers
  TOPWEAR_ITEMS[3],   // UCB Sweater
  FOOTWEAR_ITEMS[4],  // Timberland Boots
  BOTTOMWEAR_ITEMS[4], // Under Armour Shorts
  TOPWEAR_ITEMS[4],   // Superdry Jacket
]

export default function WishlistPage() {
  const [activeCategory, setActiveCategory] = useState(null)
  const [activeFilter,   setActiveFilter]   = useState(null)

  const filters = activeCategory === "topwear"    ? TOPWEAR_FILTERS
                : activeCategory === "bottomwear" ? BOTTOMWEAR_FILTERS
                : activeCategory === "footwear"   ? FOOTWEAR_FILTERS
                : []

  const allItems = activeCategory === "topwear"    ? TOPWEAR_ITEMS
                 : activeCategory === "bottomwear" ? BOTTOMWEAR_ITEMS
                 : activeCategory === "footwear"   ? FOOTWEAR_ITEMS
                 : ALL_ITEMS

  // null filter = show all in category; clicking active filter deselects
  const items = !activeFilter ? allItems : allItems.filter(i => i.filter === activeFilter)

  // toggle: clicking selected card deselects → show all
  function handleCategoryChange(id) {
    setActiveCategory(prev => prev === id ? null : id)
    setActiveFilter(null)
  }

  function handleFilterClick(f) {
    setActiveFilter(prev => prev === f ? null : f)
  }

  return (
    <>
      <StatusBar />
      <WardrobeHeader />
      <CategorySection activeCategory={activeCategory} setActiveCategory={handleCategoryChange} />
      {filters.length > 0 && (
        <FilterRow activeFilter={activeFilter} setActiveFilter={handleFilterClick} filters={filters} />
      )}
      {items.length > 0 && (
        <div className="mw-prod-grid" style={filters.length === 0 ? { marginTop: 13 } : {}}>
          {items.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </>
  )
}
