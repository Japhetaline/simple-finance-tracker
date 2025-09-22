export default function TransactionList({ transactions, onEdit, onDelete }) {
  const handleDelete = (id) => {
    if (confirm('Delete this transaction?')) onDelete?.(id)
  }

  return (
    <div className="w-full">
      {/* Table for md+ */}
      <div className="hidden md:block overflow-x-auto rounded-2xl shadow-md bg-white">
        <table className="min-w-full text-sm">
          <thead className="text-left text-gray-600 border-b">
            <tr>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Description</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => (
              <tr key={t.id} className="border-b last:border-0">
                <td className="px-4 py-3 whitespace-nowrap text-gray-700">{t.date}</td>
                <td className="px-4 py-3 text-gray-800">{t.note || '-'}</td>
                <td className="px-4 py-3 text-gray-700">{t.category}</td>
                <td className={`px-4 py-3 font-medium ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                  {t.type === 'income' ? '+' : '-'}${t.amount}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      className="text-xs px-3 py-1 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                      onClick={() => onEdit?.(t)}
                    >
                      Edit
                    </button>
                    <button
                      className="text-xs px-3 py-1 rounded-md bg-gray-100 hover:bg-gray-200"
                      onClick={() => handleDelete(t.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Cards for mobile */}
      <div className="md:hidden space-y-3">
        {transactions.map((t) => (
          <div key={t.id} className="rounded-2xl shadow-md p-4 bg-white">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">{t.date}</div>
              <div className={`text-sm font-semibold ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                {t.type === 'income' ? '+' : '-'}${t.amount}
              </div>
            </div>
            <div className="mt-1 text-gray-800 text-sm">{t.note || '-'}</div>
            <div className="mt-1 text-xs text-gray-600">{t.category}</div>
            <div className="mt-3 flex items-center gap-2">
              <button
                className="text-xs px-3 py-1 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                onClick={() => onEdit?.(t)}
              >
                Edit
              </button>
              <button
                className="text-xs px-3 py-1 rounded-md bg-gray-100 hover:bg-gray-200"
                onClick={() => handleDelete(t.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


