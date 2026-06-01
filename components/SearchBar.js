import { useState } from 'react'

export default function SearchBar({ size = 'lg' }) {
  const [school, setSchool] = useState('')
  const [city, setCity] = useState('')

  const handleSearch = () => {
    window.location.href = `/search?school=${encodeURIComponent(school)}&city=${encodeURIComponent(city)}`
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch()
  }

  return (
    <div
      className={`flex items-center bg-white border border-gray-200 rounded-full shadow-sm overflow-hidden ${
        size === 'lg' ? 'max-w-2xl w-full' : 'w-full'
      }`}
    >
      {/* School input */}
      <div className="flex items-center gap-2 flex-1 px-4 py-2.5 border-r border-gray-200">
        <span className="text-lg">🏫</span>
        <input
          type="text"
          placeholder="Search by School Name or Board..."
          value={school}
          onChange={e => setSchool(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 text-sm text-gray-700 placeholder-gray-400 outline-none bg-transparent"
        />
      </div>

      {/* City input */}
      <div className="flex items-center gap-2 flex-1 px-4 py-2.5">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
        <input
          type="text"
          placeholder="Enter City"
          value={city}
          onChange={e => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 text-sm text-gray-700 placeholder-gray-400 outline-none bg-transparent"
        />
      </div>

      {/* Search button */}
      <button
        onClick={handleSearch}
        className="bg-[#10B981] hover:bg-[#059669] transition-colors m-1.5 p-2.5 rounded-full cursor-pointer"
        type="button"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
      </button>
    </div>
  )
}
