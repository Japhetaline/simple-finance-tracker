import { useForm } from 'react-hook-form'

const TYPE_OPTIONS = [
  { value: 'income', label: 'Income' },
  { value: 'expense', label: 'Expense' },
]

const CATEGORY_OPTIONS = [
  { value: 'Income', label: 'Income' },
  { value: 'Food', label: 'Food' },
  { value: 'Bills', label: 'Bills' },
  { value: 'Transport', label: 'Transport' },
  { value: 'Entertainment', label: 'Entertainment' },
  { value: 'Other', label: 'Other' },
]

export default function TransactionForm({ onSubmit, initialValues, onCancel }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      amount: initialValues?.amount ?? '',
      date: initialValues?.date ?? new Date().toISOString().slice(0, 10),
      type: initialValues?.type ?? 'expense',
      category: initialValues?.category ?? 'Food',
      notes: initialValues?.note ?? '',
    },
  })

  const submitHandler = (values) => {
    const normalized = {
      ...initialValues,
      amount: Number(values.amount),
      date: values.date,
      type: values.type,
      category: values.category,
      note: values.notes || '',
    }
    onSubmit?.(normalized)
  }

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="rounded-2xl shadow-md p-4 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="type" className="text-sm font-medium">Type</label>
          <select
            id="type"
            className="p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register('type', { required: 'Type is required' })}
          >
            {TYPE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          {errors.type && <p className="text-sm text-red-600">{errors.type.message}</p>}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="amount" className="text-sm font-medium">Amount</label>
          <input
            id="amount"
            type="number"
            step="0.01"
            className="p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register('amount', {
              required: 'Amount is required',
              valueAsNumber: true,
              validate: (v) => (Number(v) > 0) || 'Amount must be greater than 0',
            })}
          />
          {errors.amount && <p className="text-sm text-red-600">{errors.amount.message}</p>}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="date" className="text-sm font-medium">Date</label>
          <input
            id="date"
            type="date"
            className="p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register('date', { required: 'Date is required' })}
          />
          {errors.date && <p className="text-sm text-red-600">{errors.date.message}</p>}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="category" className="text-sm font-medium">Category</label>
          <select
            id="category"
            className="p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register('category', { required: 'Category is required' })}
          >
            {CATEGORY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          {errors.category && <p className="text-sm text-red-600">{errors.category.message}</p>}
        </div>

        <div className="flex flex-col gap-2 md:col-span-1">
          <label htmlFor="notes" className="text-sm font-medium">Notes</label>
          <input
            id="notes"
            type="text"
            placeholder="Optional"
            className="p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register('notes')}
          />
        </div>
      </div>

      <div className="mt-5 flex items-center gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-4 py-2 rounded-lg font-medium bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
        >
          {initialValues ? 'Save Changes' : 'Add Transaction'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-lg font-medium bg-gray-100 text-gray-900 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}


