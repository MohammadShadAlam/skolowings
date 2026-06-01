import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-1 mb-3">
              <span className="text-lg font-bold">
                <span className="text-[#1B2B6B]">SKOLO</span>
                <span className="text-[#10B981]">WINGS</span>
              </span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L3 7l9 5 9-5-9-5z" fill="#10B981"/>
                <path d="M3 7v10l9 5V12L3 7z" fill="#1B2B6B" opacity="0.6"/>
                <path d="M21 7v10l-9 5V12l9-5z" fill="#1B2B6B" opacity="0.4"/>
              </svg>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              Bihar's #1 platform for finding the best schools and shopping for school essentials.
            </p>
            <div className="flex items-center gap-2 mb-2">
              <button className="flex items-center gap-1.5 border border-gray-300 rounded-full px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-100">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                </svg>
                English
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M6 9l6 6 6-6"/>
                </svg>
              </button>
              <button className="border border-gray-300 rounded-full p-1.5 hover:bg-gray-100">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 8v4l3 3"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Contact Us</h4>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-2 text-sm text-gray-600">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.6a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.72 18z"/>
                </svg>
                +91 99999bbb
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-600">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                contact@skolowings.com
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-600">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                Address
              </li>
            </ul>
          </div>

          {/* For Parents */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">For Parents</h4>
            <ul className="space-y-2.5">
              {['Search School', 'Compare School', 'Smart Search', 'Free Consultancy', 'CAF', 'School Store'].map(item => (
                <li key={item}>
                  <Link href="#" className="text-sm text-gray-600 hover:text-gray-900">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Schools */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">For Schools</h4>
            <ul className="space-y-2.5">
              {['Manage Your School', 'Get Listed in Free', 'Manage Applications', 'Pricing'].map(item => (
                <li key={item}>
                  <Link href="#" className="text-sm text-gray-600 hover:text-gray-900">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Who we are */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Who we are</h4>
            <ul className="space-y-2.5">
              {['About Us', 'Contact Us', 'Privacy Policy', 'Refund Policy', 'Careers', 'Blogs', "FAQ's"].map(item => (
                <li key={item}>
                  <Link href="#" className="text-sm text-gray-600 hover:text-gray-900">{item}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Social */}
          <div className="flex items-center gap-4">
            <Link href="#" className="text-gray-600 hover:text-gray-900">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </Link>
            <Link href="#" className="text-gray-600 hover:text-gray-900">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
              </svg>
            </Link>
            <Link href="#" className="text-gray-600 hover:text-gray-900">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </Link>
          </div>

          {/* Legal */}
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span>© skolowings</span>
            <Link href="#" className="hover:text-gray-700">Terms of Service</Link>
            <Link href="#" className="hover:text-gray-700">Product Privacy Policy</Link>
            <Link href="#" className="hover:text-gray-700">Website Privacy Policy</Link>
          </div>

          {/* App stores */}
          <div className="flex items-center gap-2">
            <Link href="#" className="flex items-center gap-1.5 bg-black text-white rounded-lg px-3 py-1.5">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm-1 14.5v-9l6.5 4.5-6.5 4.5z"/>
              </svg>
              <div>
                <div className="text-[9px] leading-none opacity-70">Download on the</div>
                <div className="text-xs font-semibold leading-none">App Store</div>
              </div>
            </Link>
            <Link href="#" className="flex items-center gap-1.5 bg-black text-white rounded-lg px-3 py-1.5">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 20.5v-17c0-.83.94-1.3 1.6-.8l14.4 8.5c.63.37.63 1.23 0 1.6L4.6 21.3c-.66.5-1.6.03-1.6-.8z"/>
              </svg>
              <div>
                <div className="text-[9px] leading-none opacity-70">GET IT ON</div>
                <div className="text-xs font-semibold leading-none">Google Play</div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
