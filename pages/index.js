import Link from 'next/link'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SearchBar from '../components/SearchBar'
import ProductCard from '../components/ProductCard'

const schools = Array(5).fill(null).map((_, i) => ({
  id: i,
  name: 'Delhi Public School',
  location: 'Kankarbagh, Patna • CBSE',
  rating: '4.8',
  image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&q=80',
}))

const products = Array(5).fill(null).map((_, i) => ({
  id: i,
  category: ['Books', 'NoteBook', 'Stationery', 'Books', 'Books'][i],
  name: 'Book Set Class 4',
  price: 199,
  discount: 43,
  bestseller: true,
  image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80',
}))

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Sub nav */}
      <div className="flex items-center justify-center gap-1 pt-6 pb-2">
        <Link href="/" className="text-sm font-medium text-gray-700 border border-gray-300 px-5 py-1.5 rounded-full bg-white">
          Home
        </Link>
        <Link href="/store" className="text-sm font-medium text-gray-500 px-5 py-1.5 rounded-full hover:bg-gray-100">
          Products
        </Link>
      </div>

      {/* Hero */}
      <section className="relative flex flex-col items-center text-center px-6 pt-8 pb-10 overflow-hidden">
        <div className="absolute left-0 top-8 opacity-20">
          <svg width="100" height="120" viewBox="0 0 100 120" fill="none">
            <ellipse cx="50" cy="60" rx="40" ry="55" stroke="#1B2B6B" strokeWidth="2" fill="none"/>
            <ellipse cx="50" cy="60" rx="30" ry="42" stroke="#1B2B6B" strokeWidth="2" fill="none"/>
            <ellipse cx="50" cy="60" rx="20" ry="28" stroke="#1B2B6B" strokeWidth="2" fill="none"/>
            <ellipse cx="50" cy="60" rx="10" ry="14" stroke="#1B2B6B" strokeWidth="2" fill="none"/>
          </svg>
        </div>
        <div className="absolute right-4 top-4">
          <svg width="90" height="100" viewBox="0 0 90 100" fill="none">
            <path d="M65 10 C80 10, 90 25, 85 45 C80 65, 65 80, 45 85 C25 90, 5 75, 5 55 C5 35, 20 5, 45 5 C55 5, 50 10, 65 10 Z" fill="#FF6B9D" opacity="0.7"/>
          </svg>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight max-w-2xl mb-3">
          Find the right School in Bihar<br />for your Child's future.
        </h1>
        <p className="text-gray-500 text-sm mb-6">Search, compare & apply to the best schools near you.</p>

        {/* ✅ Search bar — type + click green button → /search */}
        <SearchBar />

        {/* Quick tags — click karo seedha /search khulega */}
        <div className="flex items-center gap-2 mt-3 flex-wrap justify-center">
          {['Schools near me', 'Best School in Patna', 'Top School in Bihar'].map(tag => (
            <button
              key={tag}
              onClick={() => { window.location.href = `/search?school=${encodeURIComponent(tag)}` }}
              className="text-xs text-gray-500 border border-gray-300 px-3 py-1 rounded-full hover:bg-gray-50 cursor-pointer"
            >
              {tag} ×
            </button>
          ))}
        </div>
      </section>

      {/* Best Schools Section */}
      <section className="max-w-7xl mx-auto px-6 pb-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-gray-900">Best School in Bihar</h2>
            {/* ✅ Arrow → /search */}
            <button onClick={() => { window.location.href = '/search' }} className="cursor-pointer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button className="border border-gray-300 rounded-full p-1.5 hover:bg-gray-50">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <button className="border border-gray-300 rounded-full p-1.5 hover:bg-gray-50">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {schools.map((school) => (
            /* ✅ School card click → /school-detail */
            <div
              key={school.id}
              onClick={() => { window.location.href = '/school-detail' }}
              className="rounded-xl overflow-hidden border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="relative">
                <img src={school.image} alt={school.name} className="w-full h-32 object-cover"/>
                <div className="absolute top-2 left-2 flex items-center gap-1 bg-white/90 text-[#10B981] text-[10px] font-semibold px-2 py-0.5 rounded-full border border-[#10B981]">
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  Verified
                </div>
                <button
                  onClick={e => e.stopPropagation()}
                  className="absolute top-2 right-2 bg-white/90 rounded-full p-1"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                </button>
              </div>
              <div className="p-2.5">
                <h3 className="text-xs font-semibold text-gray-900 truncate">{school.name}</h3>
                <p className="text-[10px] text-gray-500 flex items-center gap-1 mt-0.5">
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  {school.location}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-yellow-400 text-[10px]">★</span>
                  <span className="text-[10px] font-medium text-gray-700">{school.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shop School Essentials */}
      <section className="max-w-7xl mx-auto px-6 pb-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-gray-900">Shop School Essentials</h2>
            {/* ✅ Arrow → /store */}
            <button onClick={() => { window.location.href = '/store' }} className="cursor-pointer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button className="border border-gray-300 rounded-full p-1.5 hover:bg-gray-50">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <button className="border border-gray-300 rounded-full p-1.5 hover:bg-gray-50">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-4 flex-wrap">
          {Array(7).fill('📚 Books').map((cat, i) => (
            <button
              key={i}
              onClick={() => { window.location.href = '/store' }}
              className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border transition-colors cursor-pointer ${
                i === 0 ? 'border-gray-400 text-gray-700 bg-white' : 'bg-[#1B2B6B] text-white border-[#1B2B6B]'
              }`}
            >
              {cat}
            </button>
          ))}
          <button
            onClick={() => { window.location.href = '/store' }}
            className="ml-auto flex items-center gap-1 text-xs text-gray-600 border border-gray-300 px-3 py-1.5 rounded-full hover:bg-gray-50 cursor-pointer"
          >
            Sort by School
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 9l6 6 6-6"/></svg>
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* School Administrator CTA */}
      <section className="max-w-7xl mx-auto px-6 pb-10">
        <div className="border border-gray-200 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex-1">
            <span className="inline-block text-xs font-medium text-[#1B2B6B] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full mb-4">
              For School Administrators
            </span>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 leading-tight">
              Fill your Seats without the<br />Marketing Headache.
            </h3>
            <ul className="space-y-2 mb-6">
              {['Boost qualified Inquiries by 10X.', 'Digitize admission forms instantly', 'and many more support....'].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  {item}
                </li>
              ))}
            </ul>
            <button className="border border-gray-300 text-gray-700 text-sm font-medium px-6 py-2 rounded-full hover:bg-gray-50">
              Partner with Us
            </button>
          </div>
          <div className="bg-[#10B981] rounded-2xl p-6 text-white min-w-[200px] text-center">
            <div className="text-sm font-medium mb-1 opacity-90">Admission Growth</div>
            <div className="text-4xl font-bold mb-4">+145%</div>
            <div className="flex items-end justify-center gap-2 h-16">
              {[30, 45, 40, 55, 50, 65, 80].map((h, i) => (
                <div key={i} className={`rounded-sm w-5 ${i === 6 ? 'bg-yellow-400' : 'bg-white/40'}`} style={{ height: `${h}%` }}/>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Matchmaker — ✅ Smart Search → /search */}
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
          <button
            onClick={() => { window.location.href = '/search' }}
            className="flex items-center gap-2 bg-[#10B981] text-white font-medium text-sm px-5 py-2.5 rounded-full hover:bg-[#059669] transition-colors whitespace-nowrap cursor-pointer"
          >
            Smart Search
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
