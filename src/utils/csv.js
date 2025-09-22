function toCSVValue(value) {
  if (value == null) return ''
  const str = String(value)
  if (/[",\n]/.test(str)) {
    return '"' + str.replace(/"/g, '""') + '"'
  }
  return str
}

export function exportToCSV(transactions = [], filename = 'transactions.csv') {
  const headers = ['id','type','amount','category','date','note']
  const rows = transactions.map(t => [t.id, t.type, t.amount, t.category, t.date, t.note])
  const csv = [headers.join(','), ...rows.map(r => r.map(toCSVValue).join(','))].join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export function parseCSV(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(reader.error)
    reader.onload = () => {
      try {
        const text = String(reader.result || '')
        const lines = text.split(/\r?\n/).filter(l => l.trim().length > 0)
        if (lines.length === 0) return resolve([])
        const header = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''))
        const idx = (name) => header.findIndex(h => h.toLowerCase() === name)
        const idI = idx('id')
        const typeI = idx('type')
        const amountI = idx('amount')
        const categoryI = idx('category')
        const dateI = idx('date')
        const noteI = idx('note')

        const data = []
        for (let i = 1; i < lines.length; i++) {
          const raw = lines[i]
          // Simple CSV splitter handling quotes
          const cols = []
          let cur = ''
          let inQ = false
          for (let c = 0; c < raw.length; c++) {
            const ch = raw[c]
            if (ch === '"') {
              if (inQ && raw[c+1] === '"') { cur += '"'; c++ } else { inQ = !inQ }
            } else if (ch === ',' && !inQ) {
              cols.push(cur); cur = ''
            } else {
              cur += ch
            }
          }
          cols.push(cur)

          const get = (j) => (j >= 0 && j < cols.length ? cols[j].trim().replace(/^"|"$/g, '') : '')
          const type = (get(typeI) || 'expense').toLowerCase() === 'income' ? 'income' : 'expense'
          const amount = Number(get(amountI)) || 0
          const tx = {
            id: get(idI) || `t_${Date.now()}_${i}`,
            type,
            amount,
            category: get(categoryI) || 'Other',
            date: get(dateI) || new Date().toISOString().slice(0,10),
            note: get(noteI) || ''
          }
          if (amount > 0) data.push(tx)
        }
        resolve(data)
      } catch (e) {
        reject(e)
      }
    }
    reader.readAsText(file)
  })
}


