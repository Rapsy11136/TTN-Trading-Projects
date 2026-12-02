import { Link } from 'react-router-dom'
import {
  Mail,
  MapPin,
  ArrowRight,
} from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#102A43] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">

          <div>
            <h2 className="text-2xl font-bold mb-4">
              TTN Trading and Projects
            </h2>

            <p className="text-gray-300 text-sm leading-7">
              Your Trusted Partner in Trading and Solutions.
              Providing IT solutions, general supplies and
              professional project services.
            </p>

            <p className="text-cyan-400 text-xs mt-5 tracking-wider">
              IT SOLUTIONS | GENERAL SUPPLIES | PROJECTS
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-5">Quick Links</h3>

            <div className="space-y-3 text-gray-300 text-sm">
              <Link className="block hover:text-cyan-400" to="/about">About Us</Link>
              <Link className="block hover:text-cyan-400" to="/services">Our Services</Link>
              <Link className="block hover:text-cyan-400" to="/products">Products</Link>
              <Link className="block hover:text-cyan-400" to="/projects">Projects</Link>
              <Link className="block hover:text-cyan-400" to="/contact">Contact Us</Link>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-5">Our Services</h3>

            <div className="space-y-3 text-gray-300 text-sm">
              <p>IT Solutions</p>
              <p>Office Stationery</p>
              <p>Cleaning Materials</p>
              <p>General Trading</p>
              <p>Project Management</p>
              <p>Procurement Services</p>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-5">Get In Touch</h3>

            <div className="space-y-4 text-gray-300 text-sm">
              <div className="flex gap-3">
                <Mail className="text-cyan-400 shrink-0" size={19} />
                <div>
                  <a href="mailto:raphepelat@gmail.com, Phosaneo7@gmail.com, Thabangmanthata55@gmail.com" className="hover:text-cyan-400">
                    Email Us
                  </a>
                </div>
              </div>

              <div className="flex gap-3">
                <MapPin className="text-cyan-400 shrink-0" size={19} />
                <p>South Africa</p>
              </div>
            </div>

            <Link
              to="/request-quote"
              className="inline-flex items-center gap-2 mt-6 text-cyan-400 font-semibold text-sm"
            >
              Request a quotation <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="border-t border-white/15 pt-7 flex flex-col md:flex-row justify-between gap-4 text-gray-400 text-sm">
          <p>
            © {new Date().getFullYear()} TTN Trading and Projects.
            All rights reserved.
          </p>
          <p>Your Trusted Partner in Trading and Solutions.</p>
        </div>

      </div>
    </footer>
  )
}