export default function ProductCard({ product }) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
      {/* Image */}
      <div className="relative">
        <img
          src={product.image || 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80'}
          alt={product.name}
          className="w-full h-40 object-cover"
        />
        {product.bestseller && (
          <span className="absolute top-2 left-2 bg-[#1B2B6B] text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
            Bestseller
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        <div className="text-[10px] text-gray-400 mb-0.5">{product.category}</div>
        <div className="text-sm font-medium text-gray-800 mb-2 truncate">{product.name}</div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-gray-900">₹{product.price}</span>
            <span className="text-xs text-[#10B981] font-medium">{product.discount}% off</span>
          </div>
          <button className="flex items-center gap-1 text-xs text-[#10B981] border border-[#10B981] px-2.5 py-1 rounded-lg hover:bg-green-50 transition-colors">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            Add
          </button>
        </div>
      </div>
    </div>
  )
}
