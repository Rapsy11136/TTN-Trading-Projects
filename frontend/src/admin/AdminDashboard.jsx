
import { useCallback, useEffect, useState } from 'react'

import {
  FileText,
  MessageSquare,
  Clock3,
  CheckCircle2,
  Mail,
  RefreshCw,
  Download,
} from 'lucide-react'

import {
  getDashboardStats,
  getQuoteRequests,
  getContactMessages,
} from '../services/adminApi'

import { exportToCsv } from '../services/csvExport'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [exporting, setExporting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const loadStats = useCallback(async () => {
    try {
      setLoading(true)
      setError('')

      const data = await getDashboardStats()

      if (!data.success || !data.stats) {
        throw new Error('Invalid dashboard response from the server.')
      }

      setStats(data.stats)
    } catch (err) {
      setError(err.message || 'Unable to load dashboard statistics.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadStats()
  }, [loadStats])

  // Fetch every page of records from an admin API endpoint.
  async function fetchAllRecords(fetchFunction, resultKey) {
    const limit = 10
    let currentPage = 1
    let totalPages = 1
    const records = []

    do {
      const data = await fetchFunction({
        page: currentPage,
        limit,
      })

      if (!data.success || !Array.isArray(data[resultKey])) {
        throw new Error(`Unable to retrieve ${resultKey}.`)
      }

      records.push(...data[resultKey])

      totalPages = Math.max(
        1,
        Number(data.pagination?.totalPages) || 1
      )

      currentPage += 1
    } while (currentPage <= totalPages)

    return records
  }

  async function handleExport() {
    try {
      setExporting(true)
      setError('')
      setSuccess('')

      // Retrieve all quotation requests.
      const quotes = await fetchAllRecords(
        getQuoteRequests,
        'requests'
      )

      // Retrieve all contact messages.
      const messages = await fetchAllRecords(
        getContactMessages,
        'messages'
      )

      // Convert both record types into one consistent CSV structure.
      const combinedRecords = [
        ...quotes.map((quote) => ({
          record_type: 'Quotation',
          id: quote.id,
          name: quote.name,
          company: quote.company,
          email: quote.email,
          phone: quote.phone,
          subject: '',
          category: quote.category,
          requirement: quote.requirement,
          quantity: quote.quantity,
          message: quote.description,
          status: quote.status,
          created_at: quote.created_at,
        })),

        ...messages.map((message) => ({
          record_type: 'Contact Message',
          id: message.id,
          name: message.name,
          company: '',
          email: message.email,
          phone: '',
          subject: message.subject,
          category: '',
          requirement: '',
          quantity: '',
          message: message.message,
          status: message.status,
          created_at: message.created_at,
        })),
      ]

      if (combinedRecords.length === 0) {
        throw new Error('There are no records available to export.')
      }

      exportToCsv(
        'ttn-trading-admin-report.csv',
        [
          { key: 'record_type', label: 'Record Type' },
          { key: 'id', label: 'Record ID' },
          { key: 'name', label: 'Customer Name' },
          { key: 'company', label: 'Company' },
          { key: 'email', label: 'Email' },
          { key: 'phone', label: 'Phone' },
          { key: 'subject', label: 'Subject' },
          { key: 'category', label: 'Category' },
          { key: 'requirement', label: 'Requirement' },
          { key: 'quantity', label: 'Quantity' },
          { key: 'message', label: 'Description / Message' },
          { key: 'status', label: 'Status' },
          { key: 'created_at', label: 'Date Submitted' },
        ],
        combinedRecords
      )

      setSuccess(
        `Successfully exported ${quotes.length} quotation requests and ${messages.length} contact messages.`
      )
    } catch (err) {
      setError(err.message || 'Unable to export the admin report.')
    } finally {
      setExporting(false)
    }
  }

  const cards = [
    {
      title: 'Total Quote Requests',
      value: stats?.totalQuotes ?? 0,
      description: 'All quotation enquiries',
      icon: FileText,
    },
    {
      title: 'Pending Requests',
      value: stats?.pendingQuotes ?? 0,
      description: 'Awaiting attention',
      icon: Clock3,
    },
    {
      title: 'Completed Requests',
      value: stats?.completedQuotes ?? 0,
      description: 'Marked as completed',
      icon: CheckCircle2,
    },
    {
      title: 'Contact Messages',
      value: stats?.totalMessages ?? 0,
      description: `${stats?.unreadMessages ?? 0} unread messages`,
      icon: MessageSquare,
    },
  ]

  return (
    <div className="space-y-8">

      {/* Dashboard heading and actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-cyan-700">
            Overview
          </p>

          <h1 className="mt-1 text-3xl font-bold text-slate-900">
            Dashboard
          </h1>

          <p className="mt-2 text-slate-500">
            Welcome to your TTN Trading and Projects administration panel.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">

          {/* Combined CSV export */}
          <button
            type="button"
            onClick={handleExport}
            disabled={exporting || loading}
            className="flex items-center gap-2 rounded-xl bg-cyan-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download size={16} />

            {exporting ? 'Exporting...' : 'Export CSV'}
          </button>

          {/* Refresh dashboard */}
          <button
            type="button"
            onClick={loadStats}
            disabled={loading || exporting}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? 'animate-spin' : ''}
            />

            {loading ? 'Refreshing...' : 'Refresh'}
          </button>

        </div>
      </div>

      {/* Success message */}
      {success && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
          {success}
        </div>
      )}

      {/* Error message */}
      {error && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <p>{error}</p>

          <button
            type="button"
            onClick={loadStats}
            className="font-semibold underline"
          >
            Refresh
          </button>
        </div>
      )}

      {/* Dashboard statistics */}
      {loading && !stats ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500 shadow-sm">
          <RefreshCw
            size={24}
            className="mx-auto mb-3 animate-spin text-cyan-600"
          />

          Loading dashboard statistics...
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon

            return (
              <div
                key={card.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                  <Icon size={23} />
                </div>

                <h2 className="mt-5 text-sm font-medium text-slate-500">
                  {card.title}
                </h2>

                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {card.value}
                </p>

                <p className="mt-2 text-xs text-slate-500">
                  {card.description}
                </p>
              </div>
            )
          })}
        </div>
      )}

      {/* Enquiry management information */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-cyan-50 p-3 text-cyan-700">
            <Mail size={22} />
          </div>

          <div>
            <h2 className="font-bold text-slate-900">
              Enquiry Management
            </h2>

            <p className="text-sm text-slate-500">
              Manage quotation requests and website contact messages.
            </p>
          </div>
        </div>

        <p className="mt-5 text-sm leading-6 text-slate-600">
          Use the navigation menu to review new enquiries, follow up
          with customers and update the status of each request.
          You can also export a combined report from this dashboard.
        </p>
      </section>
    </div>
  )
}
