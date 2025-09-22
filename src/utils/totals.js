export function getTotalsForMonth(transactions, year, month) {
  if (!Array.isArray(transactions)) return { income: 0, expense: 0, net: 0 }
  const result = transactions.reduce(
    (acc, t) => {
      const d = new Date(t.date)
      if (d.getFullYear() !== year || d.getMonth() !== month) return acc
      const amt = Number(t.amount) || 0
      if (String(t.type).toLowerCase() === 'income') acc.income += amt
      else acc.expense += amt
      return acc
    },
    { income: 0, expense: 0 }
  )
  return { ...result, net: result.income - result.expense }
}


