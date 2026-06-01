import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SearchBar from '../components/SearchBar'
import SchoolCard from '../components/SchoolCard'

const schools = Array(5).fill({
  name: 'Delhi Public School, Patna',
  location: 'Kankarbagh, Patna',
  rating: '4.8',
  board: 'CBSE',
  level: 'Nur – 5th Class',
  fees: '₹1000/m',
  type: 'Co-Ed',
  facilities: ['Smart Classes', 'Sports', 'Lab', 'Coding', 'Hostel'],
  image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&q=80',
})

const locations = ['Kankarbagh', 'Boring Road', 'Rajendra Nagar', 'Bailey Road', 'Danapur', 'Ashok Rajpath', 'Fraser Road']
const boards = ['CBSE', 'ICSE', 'BSEB', 'International Board']
const classLevels = ['Nursery', 'Primary', 'Middle School', 'High School']
const facilities = ['Computer Lab', 'Playground', 'Smart Classroom', 'Hostel', '📚 Books', 'Transport', '📚 Books']
const schoolTypes = ['Day School', 'Disable Friendly', 'Special School', 'Co Ed', 'Girls', 'Boys']

export default function SearchPage() {
  const [priceRange, setPriceRange] = useState(3000)
  const [checkedLocations, setCheckedLocations] = useState({ Kankarbagh: true })
  const [checkedBoards, setCheckedBoards] = useState({ CBSE: false })

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Search bar */}
      <div className="flex justify-center py-6 px-6">
        <SearchBar />
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-10 flex gap-6">
        {/* Sidebar filters */}
        <aside className="w-52 flex-shrink-0">
          <div className="flex items-center gap-2 mb-5">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="4" y1="6" x2="20" y2="6"/>
              <line x1="8" y1="12" x2="16" y2="12"/>
              <line x1="12" y1="18" x2="12" y2="18"/>
            </svg>
            <span className="text-base font-semibold text-gray-900">Filters</span>
          </div>

          {/* Location */}
          <FilterSection title="Location">
            {locations.map(loc => (
              <CheckboxItem
                key={loc}
                label={loc}
                checked={!!checkedLocations[loc]}
                onChange={() => setCheckedLocations(p => ({ ...p, [loc]: !p[loc] }))}
              />
            ))}
          </FilterSection>

          {/* Board */}
          <FilterSection title="Board">
            {boards.map(b => (
              <CheckboxItem
                key={b}
                label={b}
                checked={!!checkedBoards[b]}
                onChange={() => setCheckedBoards(p => ({ ...p, [b]: !p[b] }))}
              />
            ))}
          </FilterSection>

          {/* Monthly fee range */}
          <FilterSection title="Monthly Fee Range">
            <input
              type="range"
              min={0}
              max={6000}
              value={priceRange}
              onChange={e => setPriceRange(Number(e.target.value))}
              className="range-slider w-full accent-[#10B981]"
            />
            <div className="text-xs text-gray-600 mt-1">₹0 - ₹{priceRange.toLocaleString()}</div>
          </FilterSection>

          {/* Class level */}
          <FilterSection title="Class Level">
            {classLevels.map(l => (
              <CheckboxItem key={l} label={l} />
            ))}
          </FilterSection>

          {/* Facilities */}
          <FilterSection title="Facilities">
            <div className="flex flex-wrap gap-1.5">
              {facilities.map((f, i) => (
                <button
                  key={i}
                  className="text-xs border border-gray-300 px-2.5 py-1 rounded-full text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  {f}
                </button>
              ))}
            </div>
          </FilterSection>

          {/* School Type */}
          <FilterSection title="School Type">
            {schoolTypes.map(t => (
              <CheckboxItem key={t} label={t} />
            ))}
          </FilterSection>
        </aside>

        {/* Results */}
        <div className="flex-1">
          {/* Sort bar */}
          <div className="flex items-center justify-end mb-4">
            <button className="flex items-center gap-1.5 text-sm text-gray-600 border border-gray-300 px-4 py-2 rounded-full hover:bg-gray-50">
              Sort by
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M6 9l6 6 6-6"/>
              </svg>
            </button>
          </div>

          <div className="space-y-4">
            {schools.map((school, i) => (
              <SchoolCard key={i} school={school} />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

function FilterSection({ title, children }) {
  return (
    <div className="mb-5">
      <h4 className="text-sm font-semibold text-gray-900 mb-2.5">{title}</h4>
      <div className="space-y-1.5">{children}</div>
    </div>
  )
}

function CheckboxItem({ label, checked, onChange }) {
  return (
    <label className="flex items-center gap-2 cursor-pointer group">
      <input
        type="checkbox"
        checked={checked || false}
        onChange={onChange}
        className="w-3.5 h-3.5 accent-[#10B981] rounded"
      />
      <span className="text-xs text-gray-600 group-hover:text-gray-800">{label}</span>
    </label>
  )
}
