import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'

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
      <div className="bg-[#102A43] text-white text-sm py-5 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex justify-between">
          <span>Your Trusted Partner in Trading and Solutions.</span>
          <span>Serving businesses across South Africa</span>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-5 lg:px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="bg-[#1557A0] text-white font-black text-2xl w-16 h-12 rounded-lg flex items-center justify-center">
            TTN
          </div>

          <div>
            <h1 className="font-bold text-[#102A43] text-lg leading-tight">
              TTN Trading
            </h1>
            <p className="text-xs text-gray-500 tracking-wider">
              AND PROJECTS
            </p>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-6">
          {links.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition ${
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
            className="bg-[#1557A0] text-white px-5 py-3 rounded-lg text-sm font-semibold hover:bg-[#102A43] transition"
          >
            Request a Quote
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-[#102A43]"
          aria-label="Toggle navigation"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-white border-t px-5 py-5 space-y-4">
          {links.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className="block text-gray-700 font-medium"
            >
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/request-quote"
            onClick={() => setOpen(false)}
            className="block text-center bg-[#1557A0] text-white py-3 rounded-lg"
          >
            Request a Quote
          </Link>
        </div>
      )}
    </header>
  )
}