export default function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between sticky top-0 z-50">

      {/* Logo → Home */}
      <a href="/" className="flex items-center gap-1 cursor-pointer">
        <span className="text-xl font-bold">
          <span className="text-[#1B2B6B]">SKOLO</span>
          <span className="text-[#10B981]">WINGS</span>
        </span>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="ml-0.5">
          <path d="M12 2L3 7v10l9 5 9-5V7L12 2z" fill="#10B981" opacity="0.2"/>
          <path d="M12 2L3 7l9 5 9-5-9-5z" fill="#10B981"/>
          <path d="M3 7v10l9 5V12L3 7z" fill="#1B2B6B" opacity="0.6"/>
          <path d="M21 7v10l-9 5V12l9-5z" fill="#1B2B6B" opacity="0.4"/>
        </svg>
      </a>

      <div className="flex items-center gap-4">
        {/* List Your School → /search */}
        <a href="/search" className="text-sm text-gray-700 font-medium hover:text-gray-900 cursor-pointer">
          List Your School
        </a>

        {/* Free Counselling → /search */}
        <a
          href="/search"
          className="flex items-center gap-1.5 bg-[#10B981] text-white text-sm font-medium px-4 py-2 rounded-full hover:bg-[#059669] transition-colors cursor-pointer"
        >
          Free Counselling
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>

        {/* Sign Up */}
        <a
          href="#"
          className="text-sm text-gray-700 font-medium border border-gray-300 px-4 py-2 rounded-full hover:bg-gray-50 transition-colors cursor-pointer"
        >
          Sign Up
        </a>
      </div>
    </nav>
  )
}
