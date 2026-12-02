
import { Routes, Route, Navigate, useLocation, Link } from 'react-router-dom'

import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Products from './pages/Products'
import Projects from './pages/Projects'
import Industries from './pages/Industries'
import RequestQuote from './pages/RequestQuote'
import Contact from './pages/Contact'

import AdminLogin from './admin/AdminLogin'
import AdminLayout from './admin/AdminLayout'
import AdminDashboard from './admin/AdminDashboard'
import AdminProtectedRoute from './admin/AdminProtectedRoute'
import QuoteRequests from './admin/QuoteRequests'
import ContactMessages from './admin/ContactMessages'

import './pages/SharedPages.css'

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you are looking for does not exist.</p>

      <Link to="/" className="not-found-link">
        Return Home
      </Link>
    </div>
  )
}

export default function App() {
  const location = useLocation()
  const isAdminPage = location.pathname.startsWith('/admin')

  return (
    <div className="app-shell">
      {!isAdminPage && <Navbar />}

      <main className="app-main">
        <Routes>
          {/* Public website routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/products" element={<Products />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/request-quote" element={<RequestQuote />} />
          <Route path="/contact" element={<Contact />} />

          {/* Administrator login */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Protected administrator routes */}
          <Route
            path="/admin"
            element={
              <AdminProtectedRoute>
                <AdminLayout />
              </AdminProtectedRoute>
            }
          >
            <Route
              index
              element={<Navigate to="/admin/dashboard" replace />}
            />

            <Route
              path="dashboard"
              element={<AdminDashboard />}
            />

            <Route
              path="quotes"
              element={<QuoteRequests />}
            />

            <Route
              path="messages"
              element={<ContactMessages />}
            />
          </Route>

          {/* Redirect unknown routes */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {!isAdminPage && <Footer />}
    </div>
  )
}
