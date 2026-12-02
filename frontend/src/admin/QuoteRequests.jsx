
import { useCallback, useEffect, useState } from 'react'
import {
  Search,
  RefreshCw,
  Trash2,
  FileText,
} from 'lucide-react'
import {
  getQuoteRequests,
  updateQuoteStatus,
  deleteQuoteRequest,
} from '../services/adminApi'

const statusStyles = {
  pending: 'bg-amber-100 text-amber-800',
  in_progress: 'bg-blue-100 text-blue-800',
  completed: 'bg-emerald-100 text-emerald-800',
  cancelled: 'bg-red-100 text-red-800',
}

export default function QuoteRequests() {
  const [requests, setRequests] = useState([])
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [pagination, setPagination] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionMessage, setActionMessage] = useState('')
  const [selectedRequest, setSelectedRequest] = useState(null)
  const [detailsLoading, setDetailsLoading] = useState(false)

  const loadRequests = useCallback(async () => {
    try {
      setLoading(true)
      setError('')

      const data = await getQuoteRequests({
        page,
        limit: 10,
        search,
        status,
      })

      setRequests(data.requests)
      setPagination(data.pagination)
    } catch (err) {
      setError(err.message || 'Unable to load quotation requests.')
    } finally {
      setLoading(false)
    }
  }, [page, search, status])

  useEffect(() => {
    loadRequests()
  }, [loadRequests])

  function handleSearch(event) {
    event.preventDefault()
    setPage(1)
    setSearch(searchInput.trim())
  }

  async function handleStatusChange(id, newStatus) {
    try {
      setActionMessage('')
      await updateQuoteStatus(id, newStatus)
      setActionMessage('Quotation status updated successfully.')
      await loadRequests()
    } catch (err) {
      setError(err.message || 'Unable to update quotation status.')
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      'Are you sure you want to permanently delete this quotation request?'
    )

    if (!confirmed) return

    try {
      setActionMessage('')
      await deleteQuoteRequest(id)
      setActionMessage('Quotation request deleted successfully.')

      if (requests.length === 1 && page > 1) {
        setPage((current) => current - 1)
      } else {
        await loadRequests()
      }
    } catch (err) {
      setError(err.message || 'Unable to delete quotation request.')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-cyan-700">
            Enquiry management
          </p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">
            Quote Requests
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Review and manage quotation requests submitted through your website.
          </p>
        </div>

        <button
          type="button"
          onClick={loadRequests}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <form
          onSubmit={handleSearch}
          className="grid gap-3 md:grid-cols-[1fr_220px_auto]"
        >
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4">
            <Search size={18} className="text-slate-400" />
            <input
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search name, company, email or requirement..."
              className="w-full py-3 text-sm outline-none"
            />
          </div>

          <select
            value={status}
            onChange={(event) => {
              setStatus(event.target.value)
              setPage(1)
            }}
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-cyan-500"
          >
            <option value="">All statuses</option>
            <option value="pending">Pending</option>
            <option value="in_progress">In progress</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>

          <button
            type="submit"
            className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-700"
          >
            Search
          </button>
        </form>
      </div>

      {actionMessage && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
          {actionMessage}
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {loading ? (
          <div className="p-10 text-center text-sm text-slate-500">
            Loading quotation requests...
          </div>
        ) : requests.length === 0 ? (
          <div className="p-12 text-center">
            <FileText className="mx-auto text-slate-300" size={38} />
            <h2 className="mt-4 font-semibold text-slate-800">
              No quotation requests found
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              New website quotation submissions will appear here.
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[950px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-4">Customer</th>
                    <th className="px-5 py-4">Requirement</th>
                    <th className="px-5 py-4">Category</th>
                    <th className="px-5 py-4">Date received</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {requests.map((request) => (
                    <tr key={request.id} className="hover:bg-slate-50">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-800">
                          {request.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {request.email}
                        </p>
                        {request.company && (
                          <p className="mt-1 text-xs text-slate-400">
                            {request.company}
                          </p>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-700">
                          {request.requirement}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          Quantity: {request.quantity || 'Not specified'}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {request.category}
                      </td>

                      <td className="px-5 py-4 text-slate-500">
                        {new Date(request.created_at).toLocaleDateString()}
                      </td>

                      <td className="px-5 py-4">
                        <select
                          value={request.status}
                          onChange={(event) =>
                            handleStatusChange(request.id, event.target.value)
                          }
                          className={`rounded-full border-0 px-3 py-2 text-xs font-semibold outline-none ${statusStyles[request.status] || 'bg-slate-100 text-slate-700'}`}
                        >
                          <option value="pending">Pending</option>
                          <option value="in_progress">In progress</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>

                      <td className="px-5 py-4">
                        <button
                          type="button"
                          onClick={() => handleDelete(request.id)}
                          title="Delete quotation request"
                          aria-label={`Delete quotation request ${request.id}`}
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={17} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-4">
              <p className="text-sm text-slate-500">
                {pagination?.total || 0} quotation request(s)
              </p>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((current) => current - 1)}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm disabled:opacity-40"
                >
                  Previous
                </button>

                <span className="text-sm text-slate-600">
                  Page {pagination?.page || page} of {pagination?.totalPages || 1}
                </span>

                <button
                  type="button"
                  disabled={page >= (pagination?.totalPages || 1)}
                  onClick={() => setPage((current) => current + 1)}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
