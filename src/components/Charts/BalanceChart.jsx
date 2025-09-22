import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, LineElement, PointElement, LinearScale, TimeScale, Tooltip, Legend, CategoryScale } from 'chart.js'
import { getCumulativeBalanceSeries } from '../../utils/chartData.js'

ChartJS.register(LineElement, PointElement, LinearScale, TimeScale, Tooltip, Legend, CategoryScale)

export default function BalanceChart({ transactions }) {
  const series = getCumulativeBalanceSeries(transactions)
  const data = {
    labels: series.labels,
    datasets: [
      {
        label: 'Balance',
        data: series.data,
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37, 99, 235, 0.15)',
        fill: true,
        tension: 0.3,
        pointRadius: 0,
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
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: 'rgba(0,0,0,0.05)' }, beginAtZero: true },
    },
  }

  return (
    <section className="rounded-2xl shadow-md p-4 bg-white">
      <h3 className="text-lg font-semibold mb-3">Balance (Cumulative)</h3>
      <div className="h-64">
        <Line data={data} options={options} />
      </div>
    </section>
  )
}


