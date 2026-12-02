
import { useCallback, useEffect, useState } from 'react'
import {
  Search,
  RefreshCw,
  Trash2,
  MessageSquare,
  Mail,
  MailOpen,
  ChevronDown,
  ChevronUp,
  Download,
} from 'lucide-react'

import {
  getContactMessages,
  updateMessageStatus,
  deleteContactMessage,
} from '../services/adminApi'

import { exportToCsv } from '../services/csvExport'

export default function ContactMessages() {
  const [messages, setMessages] = useState([])
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [pagination, setPagination] = useState(null)
  const [expandedId, setExpandedId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionMessage, setActionMessage] = useState('')

  const loadMessages = useCallback(async () => {
    try {
      setLoading(true)
      setError('')

      const data = await getContactMessages({
        page,
        limit: 10,
        search,
        status,
      })

      setMessages(data.messages || [])
      setPagination(data.pagination || null)
    } catch (err) {
      setError(err.message || 'Unable to load contact messages.')
    } finally {
      setLoading(false)
    }
  }, [page, search, status])

  useEffect(() => {
    loadMessages()
  }, [loadMessages])

  function handleSearch(event) {
    event.preventDefault()
    setPage(1)
    setSearch(searchInput.trim())
  }

  function handleExport() {
    try {
      setError('')
      setActionMessage('')

      exportToCsv(
        'ttn-contact-messages.csv',
        [
          { key: 'id', label: 'Message ID' },
          { key: 'name', label: 'Customer' },
          { key: 'email', label: 'Email' },
          { key: 'subject', label: 'Subject' },
          { key: 'message', label: 'Message' },
          { key: 'status', label: 'Status' },
          { key: 'created_at', label: 'Date received' },
        ],
        messages
      )

      setActionMessage('Contact messages exported successfully.')
    } catch (err) {
      setError(err.message || 'Unable to export contact messages.')
    }
  }

  async function handleStatusChange(id, newStatus) {
    try {
      setError('')
      setActionMessage('')

      await updateMessageStatus(id, newStatus)

      setActionMessage('Message status updated successfully.')
      await loadMessages()
    } catch (err) {
      setError(err.message || 'Unable to update message status.')
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      'Are you sure you want to permanently delete this contact message?'
    )

    if (!confirmed) return

    try {
      setError('')
      setActionMessage('')

      await deleteContactMessage(id)

      setActionMessage('Contact message deleted successfully.')

      if (messages.length === 1 && page > 1) {
        setPage((current) => current - 1)
      } else {
        await loadMessages()
      }
    } catch (err) {
      setError(err.message || 'Unable to delete contact message.')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-cyan-700">
            Communication management
          </p>

          <h1 className="mt-1 text-3xl font-bold text-slate-900">
            Contact Messages
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Review messages sent through the TTN Trading website.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleExport}
            disabled={loading || messages.length === 0}
            className="flex items-center gap-2 rounded-xl bg-cyan-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download size={16} />
            Export CSV
          </button>

          <button
            type="button"
            onClick={loadMessages}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>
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
              placeholder="Search name, email or subject..."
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
            <option value="">All messages</option>
            <option value="unread">Unread</option>
            <option value="read">Read</option>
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
            Loading contact messages...
          </div>
        ) : messages.length === 0 ? (
          <div className="p-12 text-center">
            <MessageSquare
              className="mx-auto text-slate-300"
              size={38}
            />

            <h2 className="mt-4 font-semibold text-slate-800">
              No contact messages found
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Messages submitted through your contact form will appear here.
            </p>
          </div>
        ) : (
          <>
            <div className="divide-y divide-slate-100">
              {messages.map((message) => {
                const isExpanded = expandedId === message.id
                const isUnread = message.status === 'unread'

                return (
                  <article
                    key={message.id}
                    className={`p-5 transition hover:bg-slate-50 ${
                      isUnread ? 'bg-cyan-50/30' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isExpanded ? null : message.id)
                        }
                        className="min-w-0 flex-1 text-left"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          {isUnread ? (
                            <Mail size={17} className="text-cyan-700" />
                          ) : (
                            <MailOpen size={17} className="text-slate-400" />
                          )}

                          <h2 className="font-semibold text-slate-800">
                            {message.subject || 'No subject'}
                          </h2>

                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                              isUnread
                                ? 'bg-cyan-100 text-cyan-800'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {isUnread ? 'Unread' : 'Read'}
                          </span>
                        </div>

                        <p className="mt-2 text-sm text-slate-700">
                          {message.name}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {message.email}
                        </p>

                        <p className="mt-2 text-xs text-slate-400">
                          {message.created_at
                            ? new Date(message.created_at).toLocaleString()
                            : 'Date unavailable'}
                        </p>
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleStatusChange(
                              message.id,
                              isUnread ? 'read' : 'unread'
                            )
                          }
                          title={isUnread ? 'Mark as read' : 'Mark as unread'}
                          className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
                        >
                          {isUnread ? (
                            <MailOpen size={17} />
                          ) : (
                            <Mail size={17} />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(message.id)}
                          title="Delete message"
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId(isExpanded ? null : message.id)
                          }
                          title={isExpanded ? 'Collapse message' : 'Read message'}
                          className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
                        >
                          {isExpanded ? (
                            <ChevronUp size={17} />
                          ) : (
                            <ChevronDown size={17} />
                          )}
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="mt-5 rounded-xl border border-slate-200 bg-white p-5">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                          Full message
                        </p>

                        <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
                          {message.message}
                        </p>

                        <a
                          href={`mailto:${message.email}?subject=${encodeURIComponent(
                            `Re: ${message.subject || 'Your enquiry'}`
                          )}`}
                          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-cyan-700"
                        >
                          Reply by email
                        </a>
                      </div>
                    )}
                  </article>
                )
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-4">
              <p className="text-sm text-slate-500">
                {pagination?.total || 0} message(s)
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
                  Page {pagination?.page || page} of{' '}
                  {pagination?.totalPages || 1}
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
