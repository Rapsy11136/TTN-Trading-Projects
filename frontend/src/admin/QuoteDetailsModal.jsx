
import { X, Mail, Phone, Building2, Package, CalendarDays } from 'lucide-react'

export default function QuoteDetailsModal({ request, onClose }) {
  if (!request) return null

  const details = [
    ['Customer', request.name],
    ['Company / Organisation', request.company || 'Not provided'],
    ['Email', request.email],
    ['Phone', request.phone],
    ['Category', request.category],
    ['Requirement', request.requirement],
    ['Quantity', request.quantity || 'Not specified'],
    ['Preferred contact method', request.contact_method || 'Not specified'],
    ['Status', request.status.replace('_', ' ')],
    [
      'Date received',
      new Date(request.created_at).toLocaleString(),
    ],
  ]

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-details-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        <header className="sticky top-0 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan-700">
              Quotation enquiry #{request.id}
            </p>
            <h2
              id="quote-details-title"
              className="mt-1 text-xl font-bold text-slate-900"
            >
              Request details
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close quotation details"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={21} />
          </button>
        </header>

        <div className="space-y-6 p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {details.map(([label, value]) => (
              <div key={label} className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-medium text-slate-500">{label}</p>
                <p className="mt-2 break-words text-sm font-semibold capitalize text-slate-800">
                  {value}
                </p>
              </div>
            ))}
          </div>

          <div>
            <div className="mb-2 flex items-center gap-2 text-slate-700">
              <Package size={18} />
              <h3 className="font-semibold">Additional requirements</h3>
            </div>

            <div className="whitespace-pre-wrap rounded-xl border border-slate-200 p-4 text-sm leading-7 text-slate-700">
              {request.description || 'No additional description provided.'}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-5">
            <a
              href={`mailto:${encodeURIComponent(request.email)}?subject=${encodeURIComponent(`Quotation enquiry #${request.id}`)}`}
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-cyan-700"
            >
              <Mail size={16} />
              Email customer
            </a>

            <a
              href={`tel:${request.phone.replace(/[^\d+]/g, '')}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Phone size={16} />
              Call customer
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
