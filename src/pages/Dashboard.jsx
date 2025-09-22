import { useRef } from 'react'
import { useFinance } from '../context/FinanceContext.jsx'
import TransactionForm from '../components/TransactionForm.jsx'
import SummaryCard from '../components/SummaryCard.jsx'
import BalanceChart from '../components/Charts/BalanceChart.jsx'
import CategoryPie from '../components/Charts/CategoryPie.jsx'
import { exportToCSV, parseCSV } from '../utils/csv.js'

export default function Dashboard() {
  const { transactions, addTransaction, deleteTransaction } = useFinance()
  const fileInputRef = useRef(null)

  return (
    <div className="p-4">
      <h2 className="text-xl font-medium mb-4">Dashboard</h2>

      <div className="mb-6">
        <div className="flex flex-col gap-3">
          <SummaryCard transactions={transactions} />

          <div className="flex items-center gap-3">
            <button
              className="px-4 py-2 rounded-lg font-medium bg-blue-600 text-white hover:bg-blue-700"
              onClick={() => { exportToCSV(transactions, 'transactions.csv'); alert('Exported CSV') }}
            >
              Export CSV
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,text/csv"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files?.[0]
                if (!file) return
                try {
                  const parsed = await parseCSV(file)
                  parsed.forEach(addTransaction)
                  alert('Imported transactions')
                } catch (err) {
                  alert('Failed to import CSV')
                } finally {
                  e.target.value = ''
                }
              }}
            />
            <button
              className="px-4 py-2 rounded-lg font-medium bg-gray-100 hover:bg-gray-200"
              onClick={() => fileInputRef.current?.click()}
            >
              Import CSV
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <BalanceChart transactions={transactions} />
        <CategoryPie transactions={transactions} />
      </div>

      <section className="rounded-2xl shadow-md p-4 bg-white">
        <h3 className="text-lg font-semibold mb-3">Recent Transactions</h3>
        <ul className="divide-y">
          {transactions.slice(0, 5).map((t) => (
            <li key={t.id} className="py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className={`text-sm font-medium ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                  {t.type === 'income' ? '+' : '-'}${t.amount}
                </span>
                <span className="text-sm text-gray-700">{t.category}</span>
                <span className="text-xs text-gray-500">{t.date}</span>
                {t.note && <span className="text-xs text-gray-500">· {t.note}</span>}
              </div>
              <button
                onClick={() => deleteTransaction(t.id)}
                className="text-xs px-3 py-1 rounded-md bg-gray-100 hover:bg-gray-200"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}


