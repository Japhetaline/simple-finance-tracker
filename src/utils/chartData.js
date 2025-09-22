function toKey(dateStr) {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return null
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function getCumulativeBalanceSeries(transactions) {
  const map = new Map()
  for (const t of transactions || []) {
    const key = toKey(t.date)
    if (!key) continue
    const amt = Number(t.amount) || 0
    const delta = String(t.type).toLowerCase() === 'income' ? amt : -amt
    map.set(key, (map.get(key) || 0) + delta)
  }
  const labels = Array.from(map.keys()).sort()
  let running = 0
  const data = labels.map((k) => {
    running += map.get(k)
    return running
  })
  return { labels, data }
}

export function getCategoryTotalsForMonth(transactions, year, month) {
  const totals = new Map()
  for (const t of transactions || []) {
    const d = new Date(t.date)
    if (d.getFullYear() !== year || d.getMonth() !== month) continue
    const amt = Number(t.amount) || 0
    const signed = String(t.type).toLowerCase() === 'income' ? amt : amt
    // For pie breakdown, use absolute amounts grouped by category
    const key = t.category || 'Other'
    totals.set(key, (totals.get(key) || 0) + signed)
  }
  const labels = Array.from(totals.keys())
  const data = labels.map((l) => totals.get(l))
  return { labels, data }
}


