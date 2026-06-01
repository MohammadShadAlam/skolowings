import Link from 'next/link'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'

const categories = ['📚 Books', '📚 Books', '📚 Books', '📚 Books', '📚 Books', '📚 Books', '📚 Books']

const products = Array(15).fill({
  category: 'Books',
  name: 'Book Set Class 4',
  price: 199,
  discount: 43,
  bestseller: true,
  image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80',
}).map((p, i) => ({
  ...p,
  category: ['Books', 'NoteBook', 'Stationery', 'Books', 'Books'][i % 5],
}))

export default function StorePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Sub nav */}
      <div className="flex items-center justify-center gap-1 py-5">
        <Link href="/" className="text-sm font-medium text-gray-700 border border-gray-300 px-5 py-1.5 rounded-full bg-white hover:bg-gray-50">
          Home
        </Link>
        <Link href="/store" className="text-sm font-medium text-gray-700 border border-gray-300 px-5 py-1.5 rounded-full bg-white hover:bg-gray-50">
          Products
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-10">
        {/* Header */}
        <div className="flex items-center gap-2 mb-5">
          <h1 className="text-2xl font-bold text-gray-900">Shop School Essentials</h1>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </div>

        {/* Category pills + Sort */}
        <div className="flex items-center gap-2 mb-6 flex-wrap">
          {categories.map((cat, i) => (
            <button
              key={i}
              className={`flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${
                i === 0
                  ? 'border-gray-400 text-gray-700 bg-white'
                  : 'bg-[#1B2B6B] text-white border-[#1B2B6B]'
              }`}
            >
              {cat}
            </button>
          ))}
          <button className="ml-auto flex items-center gap-1 text-xs text-gray-600 border border-gray-300 px-3 py-1.5 rounded-full hover:bg-gray-50">
            Sort by School
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </button>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {products.map((product, i) => (
            <ProductCard key={i} product={product} />
          ))}
        </div>
      </div>

      {/* AI Matchmaker */}
      <section className="bg-[#1B2B6B] py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">✨</span>
              <h3 className="text-xl font-bold text-white">Need Guidance? Try the AI Matchmaker</h3>
            </div>
            <p className="text-sm text-blue-200">
              Unsure which school fits your child's personality? Take our 2-minute quiz<br />for personalized recomendations.
            </p>
          </div>
          <button className="flex items-center gap-2 bg-[#10B981] text-white font-medium text-sm px-5 py-2.5 rounded-full hover:bg-[#059669] transition-colors whitespace-nowrap">
            Smart Search
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
