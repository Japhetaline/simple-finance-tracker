import { useState } from 'react'
import { useFinance } from '../context/FinanceContext.jsx'
import TransactionForm from '../components/TransactionForm.jsx'
import TransactionList from '../components/TransactionList.jsx'

export default function Transactions() {
  const { transactions, addTransaction, editTransaction, deleteTransaction } = useFinance()
  const [editing, setEditing] = useState(null)

  const handleSubmit = (tx) => {
    if (editing) {
      editTransaction({ ...editing, ...tx })
      setEditing(null)
    } else {
      addTransaction(tx)
    }
  }

  return (
    <div className="p-4 space-y-6">
      <div>
        <h2 className="text-xl font-medium mb-3">{editing ? 'Edit Transaction' : 'Add Transaction'}</h2>
        <TransactionForm
          onSubmit={handleSubmit}
          initialValues={editing || undefined}
          onCancel={editing ? () => setEditing(null) : undefined}
        />
      </div>

      <section>
        <h3 className="text-lg font-semibold mb-3">All Transactions</h3>
        <TransactionList
          transactions={transactions}
          onEdit={(tx) => setEditing(tx)}
          onDelete={deleteTransaction}
        />
      </section>
    </div>
  )
}


