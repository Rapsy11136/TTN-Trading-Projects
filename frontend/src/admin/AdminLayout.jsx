
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  LogOut,
  Menu,
  X,
  ShieldCheck,
} from 'lucide-react'
import { useState } from 'react'
import { adminLogout } from '../services/adminApi'
import ttnLogo from '../assets/logo/ttn-logo.png'

const navigation = [
  {
    name: 'Dashboard',
    path: '/admin/dashboard',
    icon: LayoutDashboard,
  },
  {
    name: 'Quote Requests',
    path: '/admin/quotes',
    icon: FileText,
  },
  {
    name: 'Contact Messages',
    path: '/admin/messages',
    icon: MessageSquare,
  },
]

export default function AdminLayout() {
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  function handleLogout() {
    adminLogout()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-slate-100 md:flex">

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-slate-950 text-white transition-transform duration-300 md:static md:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >

        {/* Company branding */}
        <div className="relative border-b border-white/10 px-5 py-5">

          <div className="rounded-xl bg-white p-2">
            <img
              src={ttnLogo}
              alt="TTN Trading and Projects"
              className="mx-auto h-auto max-h-36 w-full object-contain"
            />
          </div>

          <p className="mt-3 text-center text-xs font-medium tracking-wide text-slate-400">
            Administration Portal
          </p>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="absolute right-3 top-3 rounded-lg p-1 text-slate-700 hover:bg-slate-200 md:hidden"
            aria-label="Close menu"
          >
            <X size={21} />
          </button>

        </div>

        {/* Administrator information */}
        <div className="flex items-center gap-3 border-b border-white/10 px-6 py-5">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
            <ShieldCheck size={21} />
          </div>

          <div>
            <p className="text-sm font-semibold">
              Administrator
            </p>
            <p className="text-xs text-slate-400">
              Control panel
            </p>
          </div>

        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 px-4 py-6">

          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Main menu
          </p>

          {navigation.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/admin/dashboard'}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'bg-cyan-500 text-slate-950'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <Icon size={19} />
                {item.name}
              </NavLink>
            )
          })}

        </nav>

        {/* Logout */}
        <div className="border-t border-white/10 p-4">

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-300 transition hover:bg-red-500/10"
          >
            <LogOut size={19} />
            Sign Out
          </button>

        </div>

      </aside>

      {/* Main dashboard area */}
      <div className="min-w-0 flex-1">

        {/* Top header */}
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 md:px-8">

          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="text-slate-700 md:hidden"
            aria-label="Open menu"
          >
            <Menu size={23} />
          </button>

          <div className="hidden md:block">
            <p className="font-semibold text-slate-800">
              TTN Administration
            </p>

            <p className="text-xs text-slate-500">
              Manage business enquiries and messages
            </p>
          </div>

          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            Admin Portal
          </span>

        </header>

        {/* Dashboard content */}
        <main className="p-5 md:p-8">
          <Outlet />
        </main>

      </div>

    </div>
  )
}
