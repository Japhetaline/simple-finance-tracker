import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'

const STORAGE_KEY = 'sft_transactions'

const FinanceContext = createContext(null)

function financeReducer(state, action) {
  switch (action.type) {
    case 'INIT_FROM_STORAGE': {
      return Array.isArray(action.payload) ? action.payload : state
    }
    case 'ADD_TRANSACTION': {
      return [action.payload, ...state]
    }
    case 'EDIT_TRANSACTION': {
      return state.map((t) => (t.id === action.payload.id ? { ...t, ...action.payload } : t))
    }
    case 'DELETE_TRANSACTION': {
      return state.filter((t) => t.id !== action.payload)
    }
    default:
      return state
  }
}

const demoTransactions = [
  { id: 't1', type: 'income', amount: 2500, category: 'Salary', date: '2025-09-01', note: 'Monthly salary' },
  { id: 't2', type: 'expense', amount: 80, category: 'Groceries', date: '2025-09-03', note: 'Supermarket' },
  { id: 't3', type: 'expense', amount: 45, category: 'Transport', date: '2025-09-04', note: 'Gas' },
  { id: 't4', type: 'income', amount: 200, category: 'Freelance', date: '2025-09-05', note: 'Logo design' },
  { id: 't5', type: 'expense', amount: 30, category: 'Dining', date: '2025-09-06', note: 'Lunch out' },
  { id: 't6', type: 'expense', amount: 120, category: 'Utilities', date: '2025-09-07', note: 'Electricity bill' },
  { id: 't7', type: 'income', amount: 150, category: 'Gift', date: '2025-09-08', note: 'Birthday gift' },
  { id: 't8', type: 'expense', amount: 60, category: 'Entertainment', date: '2025-09-10', note: 'Movies & snacks' },
]

export function FinanceProvider({ children }) {
  const [transactions, dispatch] = useReducer(financeReducer, demoTransactions)

  // Initialize from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) {
          dispatch({ type: 'INIT_FROM_STORAGE', payload: parsed })
        }
      }
    } catch (_) {
      // ignore
    }
  }, [])

  // Persist to localStorage whenever transactions change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
    } catch (_) {
      // ignore
    }
  }, [transactions])

  const addTransaction = (tx) => {
    const withId = tx.id ? tx : { ...tx, id: `t_${Date.now()}` }
    dispatch({ type: 'ADD_TRANSACTION', payload: withId })
  }

  const editTransaction = (tx) => {
    dispatch({ type: 'EDIT_TRANSACTION', payload: tx })
  }

  const deleteTransaction = (id) => {
    dispatch({ type: 'DELETE_TRANSACTION', payload: id })
  }

  const value = useMemo(() => ({ transactions, addTransaction, editTransaction, deleteTransaction }), [transactions])

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
}

export function useFinance() {
  const ctx = useContext(FinanceContext)
  if (!ctx) throw new Error('useFinance must be used within FinanceProvider')
  return ctx
}


