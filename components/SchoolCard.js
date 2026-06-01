import Link from 'next/link'

export default function SchoolCard({ school }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden flex hover:shadow-md transition-shadow">
      {/* Image — click goes to school detail */}
      <Link href="/school-detail" className="w-44 min-h-[160px] flex-shrink-0 block">
        <img
          src={school.image || 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&q=80'}
          alt={school.name}
          className="w-full h-full object-cover"
        />
      </Link>

      <div className="flex-1 p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between mb-1">
            <div>
              <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                {/* Name links to detail */}
                <Link href="/school-detail">
                  <h3 className="text-base font-semibold text-gray-900 hover:text-[#10B981] transition-colors">
                    {school.name}
                  </h3>
                </Link>
                <span className="flex items-center gap-1 bg-[#1B2B6B] text-white text-xs px-2 py-0.5 rounded-full font-medium">
                  ⭐ {school.rating}
                </span>
                <span className="flex items-center gap-1 text-[#10B981] text-xs font-medium border border-[#10B981] px-2 py-0.5 rounded-full">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  Verified
                </span>
              </div>
              <p className="text-xs text-gray-500 flex items-center gap-1">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                {school.location}
              </p>
            </div>
            <button className="text-gray-400 hover:text-red-500 flex items-center gap-1 text-xs">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              Save
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2 mt-3 mb-3">
            {[
              { label: 'Board', value: school.board, icon: '📖' },
              { label: 'Level', value: school.level, icon: '👤' },
              { label: 'Starting Fees', value: school.fees, icon: '💰' },
              { label: 'School Type', value: school.type, icon: '🏠' },
            ].map(item => (
              <div key={item.label} className="border border-gray-200 rounded-lg p-2">
                <div className="text-[10px] text-gray-400 mb-0.5">{item.icon} {item.label}</div>
                <div className="text-xs font-semibold text-gray-800">{item.value}</div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {school.facilities?.map(f => (
              <span key={f} className="text-xs text-gray-600 bg-gray-100 px-2.5 py-0.5 rounded-full">{f}</span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 mt-3">
          <button className="flex items-center gap-1.5 text-xs text-[#10B981] border border-[#10B981] px-3 py-1.5 rounded-lg hover:bg-green-50 transition-colors">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>
            Compare
          </button>
          {/* Enquiry Now → school detail page */}
          <Link
            href="/school-detail"
            className="text-xs text-white bg-[#10B981] px-4 py-1.5 rounded-lg hover:bg-[#059669] transition-colors font-medium"
          >
            Enquiry Now
          </Link>
        </div>
      </div>
    </div>
  )
}
