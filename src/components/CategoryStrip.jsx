const CATEGORIES = [
  {
    id: 'Fashion',
    label: 'Fashion',
    img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=100&h=100&fit=crop&auto=format',
  },
  {
    id: 'Beauty',
    label: 'Beauty',
    img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=100&h=100&fit=crop&auto=format',
  },
  {
    id: 'Footwear',
    label: 'Footwear',
    img: 'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=100&h=100&fit=crop&auto=format',
  },
  {
    id: 'Homeliving',
    label: 'Homeliving',
    img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=100&h=100&fit=crop&auto=format',
  },
  {
    id: 'Accessories',
    label: 'Accessories',
    img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=100&h=100&fit=crop&auto=format',
  },
]

export default function CategoryStrip({ activeCategory, setActiveCategory }) {
  return (
    <div className="cat-strip">
      {CATEGORIES.map((cat) => {
        const isSel = activeCategory === cat.id
        return (
          <div key={cat.id} className="cat-item" onClick={() => setActiveCategory(cat.id)}>
            <div className={`cat-ring${isSel ? ' sel' : ''}`}>
              <div className="cat-inner">
                <img src={cat.img} alt={cat.label} loading="lazy" />
              </div>
            </div>
            <span className={`cat-lbl${isSel ? ' sel' : ''}`}>{cat.label}</span>
          </div>
        )
      })}
    </div>
  )
}
