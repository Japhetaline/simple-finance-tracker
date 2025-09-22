import { Pie } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { useMemo, useState } from 'react'
import { getCategoryTotalsForMonth } from '../../utils/chartData.js'

ChartJS.register(ArcElement, Tooltip, Legend)

const COLORS = ['#60a5fa','#34d399','#f472b6','#f59e0b','#a78bfa','#10b981','#ef4444','#3b82f6']

export default function CategoryPie({ transactions }) {
  const now = new Date()
  const [year, setYear] = useState(now.getFullYear())
  const [month, setMonth] = useState(now.getMonth())

  const series = useMemo(() => getCategoryTotalsForMonth(transactions, year, month), [transactions, year, month])
  const data = {
    labels: series.labels,
    datasets: [
      {
        data: series.data,
        backgroundColor: series.labels.map((_, i) => COLORS[i % COLORS.length]),
        borderWidth: 0,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true, position: 'bottom' },
      tooltip: { enabled: true },
    },
  }

  return (
    <section className="rounded-2xl shadow-md p-4 bg-white">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold">Spending by Category</h3>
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
      </div>
      <div className="h-64">
        <Pie data={data} options={options} />
      </div>
    </section>
  )
}


