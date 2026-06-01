import { useState } from 'react'
import Link from 'next/link'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const schoolImages = [
  'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80',
  'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&q=80',
  'https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=400&q=80',
  'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=400&q=80',
  'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=400&q=80',
]

const reviews = [
  {
    name: 'Katharina',
    date: 'Oct 2023',
    rating: 1,
    text: "It's a good place for a short time if you have basic needs of just having a place to sleep. They created a good looking charming room. Unfortunately",
  },
  {
    name: 'Katharina',
    date: 'Oct 2023',
    rating: 4,
    text: "It's a good place for a short time if you have basic needs of just having a place to sleep. They created a good looking charming room. Unfortunately",
  },
  {
    name: 'Katharina',
    date: 'Oct 2023',
    rating: 1,
    text: "It's a good place for a short time if you have basic needs of just having a place to sleep. They created a good looking charming room. Unfortunately",
  },
  {
    name: 'Katharina',
    date: 'Oct 2023',
    rating: 4,
    text: "It's a good place for a short time if you have basic needs of just having a place to sleep. They created a good looking charming room. Unfortunately",
  },
]

function StarRating({ rating, max = 5 }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill={i < rating ? '#FBBF24' : 'none'} stroke="#FBBF24" strokeWidth="1.5">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  )
}

export default function SchoolDetailPage() {
  const [selectedGrade, setSelectedGrade] = useState('Class 1')

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 py-6">

        {/* School header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            {/* Logo placeholder */}
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gray-200 bg-gray-100 flex-shrink-0">
              <img src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=100&q=80" alt="school logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl font-bold text-gray-900">Delhi Public School, Patna</h1>
                <span className="flex items-center gap-1 text-[#10B981] text-xs font-medium border border-[#10B981] px-2 py-0.5 rounded-full">
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  Verified
                </span>
                <span className="flex items-center gap-1 bg-[#1B2B6B] text-white text-xs font-medium px-2 py-0.5 rounded-full">
                  ⭐ 4.8
                </span>
              </div>
              <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                Full Address, Kankarbagh, Patna
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-gray-800">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>
                <polyline points="16 6 12 2 8 6"/>
                <line x1="12" y1="2" x2="12" y2="15"/>
              </svg>
              Share
            </button>
            <button className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-red-500">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              Save
            </button>
          </div>
        </div>

        {/* Image gallery */}
        <div className="grid grid-cols-3 gap-2 mb-6 rounded-xl overflow-hidden">
          <div className="col-span-2 row-span-2">
            <img
              src={schoolImages[0]}
              alt="school main"
              className="w-full h-72 object-cover"
            />
          </div>
          {schoolImages.slice(1, 5).map((img, i) => (
            <div key={i} className="relative">
              <img src={img} alt={`school ${i + 2}`} className="w-full h-[138px] object-cover" />
              {i === 3 && (
                <div className="absolute inset-0 bg-black/40 flex items-end justify-end p-2">
                  <button className="flex items-center gap-1.5 bg-white text-gray-800 text-xs font-medium px-3 py-1.5 rounded-lg">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                      <circle cx="8.5" cy="8.5" r="1.5"/>
                      <polyline points="21 15 16 10 5 21"/>
                    </svg>
                    Show All Photos
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Main content + sidebar */}
        <div className="flex gap-6">
          {/* Left content */}
          <div className="flex-1 min-w-0">
            <h2 className="text-base font-semibold text-gray-900 mb-0.5">CBSE Board School in Kankarbagh, Patna</h2>
            <p className="text-xs text-gray-500 mb-4">Estd. 1984 · Affiliated (S30726)</p>

            {/* Highlights */}
            <div className="space-y-4 mb-6">
              <HighlightItem
                icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                }
                title="Top Rated for Academics"
                desc="Consistently ranked in the top 5 schools in Patna in term of results."
              />
              <HighlightItem
                icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2">
                    <path d="M14.5 10c-.83 0-1.5-.67-1.5-1.5v-5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5z"/>
                    <path d="M20.5 10H19V8.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
                    <path d="M9.5 14c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5S8 21.33 8 20.5v-5c0-.83.67-1.5 1.5-1.5z"/>
                    <path d="M3.5 14H5v1.5c0 .83-.67 1.5-1.5 1.5S2 16.33 2 15.5 2.67 14 3.5 14z"/>
                    <path d="M14 14.5c0-.83.67-1.5 1.5-1.5h5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-5c-.83 0-1.5-.67-1.5-1.5z"/>
                    <path d="M15.5 19H14v1.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5-.67-1.5-1.5-1.5z"/>
                    <path d="M10 9.5C10 8.67 9.33 8 8.5 8h-5C2.67 8 2 8.67 2 9.5S2.67 11 3.5 11h5c.83 0 1.5-.67 1.5-1.5z"/>
                    <path d="M8.5 5H10V3.5C10 2.67 9.33 2 8.5 2S7 2.67 7 3.5 7.67 5 8.5 5z"/>
                  </svg>
                }
                title="Registration Opens"
                desc="One of the few schools offering professional swimming coaching."
              />
              <HighlightItem
                icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2">
                    <rect x="1" y="3" width="15" height="13" rx="2"/>
                    <path d="M16 8h4l3 3v5h-7V8z"/>
                    <circle cx="5.5" cy="18.5" r="2.5"/>
                    <circle cx="18.5" cy="18.5" r="2.5"/>
                  </svg>
                }
                title="Free Cancellation before Jan 31"
                desc="Get a full refund on your admission blocking fee if you change your mind."
              />
            </div>

            {/* About */}
            <div className="mb-6">
              <h3 className="text-base font-semibold text-gray-900 mb-2">About School</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                The Glendale Academy is a school located in the Golkonda region of Hyderabad, India. Anjum Babukhan founded the school in 2003 to amalgamate both the Indian and Western educational systems. It is an international school affiliated with the CBSE board and currently headed by Principal Kiranjit Singh Pannu. Glendale's SMC Board comprises leaders and ...
              </p>
              <button className="text-xs text-[#10B981] font-medium mt-1 hover:underline">Show more</button>
            </div>

            {/* Info pills */}
            <div className="grid grid-cols-4 gap-2 mb-8">
              {[
                { label: 'Board', value: 'CBSE', icon: '📖' },
                { label: 'Level', value: 'Nur – 5th Class', icon: '👤' },
                { label: 'Starting Fees', value: '₹1000/m', icon: '💰' },
                { label: 'School Type', value: 'Co-Ed', icon: '🏠' },
              ].map(item => (
                <div key={item.label} className="border border-gray-200 rounded-xl p-2.5">
                  <div className="text-[10px] text-gray-400 mb-0.5">{item.icon} {item.label}</div>
                  <div className="text-sm font-semibold text-gray-800">{item.value}</div>
                </div>
              ))}
            </div>

            {/* Map */}
            <div className="mb-8">
              <h3 className="text-base font-semibold text-gray-900 mb-3">School Location</h3>
              <div className="rounded-xl overflow-hidden border border-gray-200 h-72 bg-gray-100 relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57866.19024699388!2d85.09136927832031!3d25.594095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed5844694a5b8d%3A0xd821c4e4f4fa7e68!2sKankarbagh%2C%20Patna%2C%20Bihar!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="School Location"
                />
              </div>
            </div>

            {/* Reviews */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400 text-base">★</span>
                  <span className="text-base font-bold text-gray-900">4.8</span>
                  <span className="text-sm text-gray-500">· 125 reviews</span>
                </div>
                <button className="flex items-center gap-1.5 text-xs border border-gray-300 px-3 py-1.5 rounded-lg text-gray-700 hover:bg-gray-50">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                  </svg>
                  Write a review
                </button>
              </div>

              {/* Rating breakdown */}
              <div className="flex gap-8 mb-5">
                <div>
                  <div className="text-xs font-medium text-gray-700 mb-2">Overall rating</div>
                  <div className="space-y-1">
                    {[5, 4, 3, 2, 1].map(star => (
                      <div key={star} className="flex items-center gap-1.5">
                        <span className="text-[10px] text-gray-500 w-2">{star}</span>
                        <div className="w-20 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-yellow-400 rounded-full"
                            style={{ width: star === 5 ? '70%' : star === 4 ? '50%' : star === 3 ? '20%' : star === 2 ? '10%' : '5%' }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-x-6 gap-y-3">
                  {[
                    { label: 'Infrastructure', score: '4.8', icon: '🏛️' },
                    { label: 'Academics', score: '5' },
                    { label: 'Sports', score: '4.8', icon: '🏆' },
                    { label: 'Extra-curricular', score: '4.5', icon: '🎵' },
                    { label: 'Safety', score: '4.8', icon: '🛡️' },
                  ].map(item => (
                    <div key={item.label} className="text-center">
                      <div className="text-xs font-medium text-gray-700">{item.label}</div>
                      <div className="text-sm font-bold text-gray-900">{item.score}</div>
                      <div className="text-lg">{item.icon}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Review cards */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                {reviews.map((review, i) => (
                  <div key={i} className="border border-gray-100 rounded-xl p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
                          <img src="https://i.pravatar.cc/40?u=katharina" alt={review.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{review.name}</div>
                          <div className="text-[10px] text-gray-400">{review.date}</div>
                        </div>
                      </div>
                      <StarRating rating={review.rating} />
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed">{review.text}</p>
                    <button className="text-xs text-[#10B981] mt-1 hover:underline">Show more</button>
                  </div>
                ))}
              </div>

              <button className="text-xs border border-gray-300 px-4 py-2 rounded-full text-gray-700 hover:bg-gray-50 transition-colors">
                Show all 20 reviews
              </button>
            </div>
          </div>

          {/* Right sidebar — Application */}
          <div className="w-72 flex-shrink-0">
            <div className="border border-gray-200 rounded-xl p-4 sticky top-20">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-base font-semibold text-gray-900">Processing Fee</span>
                <span className="text-base font-bold text-gray-900">₹50</span>
                <span className="text-sm text-gray-400 line-through">₹600</span>
              </div>

              {/* Session / Date */}
              <div className="grid grid-cols-2 gap-2 mb-3">
                <div className="border border-gray-200 rounded-lg p-2">
                  <div className="text-[10px] text-gray-400 mb-0.5">SESSION</div>
                  <div className="text-xs font-semibold text-gray-800">2025–2026</div>
                </div>
                <div className="border border-gray-200 rounded-lg p-2">
                  <div className="text-[10px] text-gray-400 mb-0.5">LAST APPLICATION DATE</div>
                  <div className="text-xs font-semibold text-gray-800">MAR 31, 2026</div>
                </div>
              </div>

              {/* Grade select */}
              <div className="mb-3">
                <div className="text-xs text-gray-500 mb-1">GRADE</div>
                <select
                  value={selectedGrade}
                  onChange={e => setSelectedGrade(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800 outline-none focus:border-[#10B981]"
                >
                  {['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Nursery', 'KG'].map(g => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>

              {/* Free cancellation notice */}
              <div className="bg-gray-50 rounded-lg px-3 py-2 text-xs text-gray-600 text-center mb-3">
                Free cancellation before 12 March
              </div>

              {/* CTA */}
              <button className="w-full bg-[#1B2B6B] hover:bg-[#0F1A4A] text-white text-sm font-semibold py-3 rounded-xl transition-colors mb-4">
                Start Application
              </button>

              {/* Fee breakdown */}
              <div className="space-y-1.5 text-xs mb-4 border-t border-gray-100 pt-3">
                {[
                  { label: 'Application Fee', value: '₹500' },
                  { label: 'Processing Fee', value: '₹100' },
                  { label: 'Total', value: '₹600' },
                ].map(row => (
                  <div key={row.label} className="flex justify-between">
                    <span className="text-gray-500">{row.label}</span>
                    <span className="text-gray-700 font-medium">{row.value}</span>
                  </div>
                ))}
                <div className="flex justify-between border-t border-gray-100 pt-1.5">
                  <span className="text-gray-700 font-semibold">Total Amount</span>
                  <span className="text-gray-900 font-bold">₹50</span>
                </div>
                <div className="text-[10px] text-gray-400 text-right">(After Discount)</div>
              </div>

              {/* High demand */}
              <div className="border border-orange-200 bg-orange-50 rounded-lg px-3 py-2.5 flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-gray-800">High Demand</div>
                  <div className="text-[10px] text-gray-500">6 students applied this week</div>
                </div>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="2">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                  <polyline points="17 6 23 6 23 12"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

function HighlightItem({ icon, title, desc }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex-shrink-0 mt-0.5">{icon}</div>
      <div>
        <div className="text-sm font-semibold text-gray-800">{title}</div>
        <div className="text-xs text-gray-500 leading-relaxed">{desc}</div>
      </div>
    </div>
  )
}
