const BRANDS = [
  {
    id: 1,
    name: ['Mast &', 'Harbour'],
    sub: 'Jeans',
    img: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=300&h=500&fit=crop&auto=format&crop=bottom',
    alt: 'Mast & Harbour Jeans',
  },
  {
    id: 2,
    name: ['Highlander'],
    sub: 'Jeans',
    img: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300&h=500&fit=crop&auto=format',
    alt: 'Highlander Jeans',
  },
  {
    id: 3,
    name: ['The Souled', 'Store'],
    sub: 'Jeans',
    img: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=300&h=500&fit=crop&auto=format',
    alt: 'The Souled Store Jeans',
  },
]

export default function BrandCards() {
  return (
    <div className="brand-scroll">
      {BRANDS.map((brand) => (
        <div key={brand.id} className="brand-card">
          <img className="bc-img" src={brand.img} alt={brand.alt} loading="lazy" />
          <div className="bc-body">
            <div className="bc-name">
              {brand.name.map((line, i) => (
                <span key={i}>{i > 0 && <br />}{line}</span>
              ))}
            </div>
            <div className="bc-sub">{brand.sub}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
