import { useMemo, useState } from 'react'
import { getTotalsForMonth } from '../utils/totals.js'

function Stat({ label, value, tone = 'neutral' }) {
  const toneClasses = tone === 'positive'
    ? 'text-green-700 bg-green-50 border-green-100'
    : tone === 'negative'
    ? 'text-red-700 bg-red-50 border-red-100'
    : 'text-gray-800 bg-gray-50 border-gray-100'
  return (
    <div className={`flex-1 rounded-2xl border ${toneClasses} p-4 shadow-sm`}> 
      <div className="text-sm text-gray-600">{label}</div>
      <div className="mt-1 text-2xl font-semibold">${value.toLocaleString()}</div>
    </div>
  )
}

export default function SummaryCard({ transactions }) {
  const now = new Date()
  const [year, setYear] = useState(now.getFullYear())
  const [month, setMonth] = useState(now.getMonth())

  const totals = useMemo(() => getTotalsForMonth(transactions, year, month), [transactions, year, month])

  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2">
        <select
          aria-label="Month"
          className="p-2 rounded-md border border-gray-300 bg-white"
          value={month}
          onChange={(e) => setMonth(Number(e.target.value))}
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <option key={i} value={i}>{new Date(2000, i, 1).toLocaleString(undefined, { month: 'long' })}</option>
          ))}
        </select>
        <input
          aria-label="Year"
          className="p-2 rounded-md border border-gray-300 w-24"
          type="number"
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <Stat label="Income" value={totals.income} tone="positive" />
        <Stat label="Expenses" value={totals.expense} tone="negative" />
        <Stat label="Net" value={totals.net} tone={totals.net >= 0 ? 'positive' : 'negative'} />
      </div>
    </section>
  )
}


