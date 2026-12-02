
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import ttnLogo from '../../assets/logo/ttn-logo.png'

const links = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Products', path: '/products' },
  { name: 'Projects', path: '/projects' },
  { name: 'Industries', path: '/industries' },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">

      {/* Top information bar */}
      <div className="bg-[#102A43] text-white text-sm py-3 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex justify-between">
          <span>Your Trusted Partner in Trading and Solutions.</span>
          <span>Serving businesses across South Africa</span>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="max-w-7xl mx-auto px-4 lg:px-6 min-h-24 flex items-center justify-between gap-4">

        {/* Official company logo */}
        <Link
          to="/"
          className="flex items-center flex-shrink-0"
          aria-label="TTN Trading and Projects Home"
          onClick={() => setOpen(false)}
        >
          <img
            src={ttnLogo}
            alt="TTN Trading and Projects - Your Trusted Partner in Trading and Solutions"
            className="w-20 h-20 sm:w-24 sm:h-24 object-contain"
          />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-6">

          {links.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[#1557A0]'
                    : 'text-gray-600 hover:text-[#16A6D9]'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/request-quote"
            className="bg-[#1557A0] text-white px-5 py-3 rounded-lg text-sm font-semibold hover:bg-[#102A43] transition-colors duration-200 whitespace-nowrap"
          >
            Request a Quote
          </Link>

        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="lg:hidden text-[#102A43] p-2"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>

      </nav>

      {/* Mobile navigation */}
      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-5 py-5 space-y-4 shadow-md">

          {links.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block font-medium transition-colors ${
                  isActive
                    ? 'text-[#1557A0]'
                    : 'text-gray-700 hover:text-[#16A6D9]'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/request-quote"
            onClick={() => setOpen(false)}
            className="block text-center bg-[#1557A0] text-white py-3 rounded-lg font-semibold hover:bg-[#102A43] transition"
          >
            Request a Quote
          </Link>

        </div>
      )}

    </header>
  )
}
