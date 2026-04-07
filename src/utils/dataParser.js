import XLSX from 'xlsx'

/**
 * Parse Excel file and extract cancel DO data.
 * Expected structure: Headers in row 5, data starts from row 5.
 * Columns: Date, Delivery ID, Customer, ItemName, DO Cancel Reason
 */
export function parseExcelFile(arrayBuffer) {
  const wb = XLSX.read(arrayBuffer, { type: 'binary', cellDates: true })
  const ws = wb.Sheets[wb.SheetNames[0]]

  // Parse to array of arrays
  const raw = XLSX.utils.sheet_to_json(ws, { header: 1 })

  // Headers are in row 5 (index 4)
  const headers = raw[4]
  if (!headers) {
    throw new Error('Format file tidak dikenali.')
  }

  // Build column index map
  const idx = {}
  headers.forEach((h, i) => {
    if (h !== undefined && h !== null) {
      idx[String(h).trim()] = i
    }
  })

  // Find columns (may have trailing spaces or slight variations)
  const cancelCol =
    Object.keys(idx).find((k) => k.replace(/\s+/g, '') === 'DOCancelReason') ||
    'DO Cancel Reason '
  const dateCol =
    Object.keys(idx).find((k) => k.trim() === 'Date') || 'Date'
  const doCol =
    Object.keys(idx).find((k) => k.trim() === 'Delivery ID') || 'Delivery ID'
  const custCol =
    Object.keys(idx).find((k) => k.trim() === 'Customer') || 'Customer'
  const skuCol =
    Object.keys(idx).find((k) => k.trim() === 'ItemName') || 'ItemName'

  const dateI = idx[dateCol] ?? idx['Date']
  const doI = idx[doCol] ?? idx['Delivery ID']
  const custI = idx[custCol] ?? idx['Customer']
  const skuI = idx[skuCol] ?? idx['ItemName']
  const cancelI =
    idx[cancelCol] !== undefined
      ? idx[cancelCol]
      : Object.keys(idx).findIndex((k) => k.includes('Cancel Reason'))

  if (cancelI < 0) {
    throw new Error('Kolom "DO Cancel Reason" tidak ditemukan.')
  }

  // Parse rows (starting from row 5, index 5)
  const rows = []
  for (let r = 5; r < raw.length; r++) {
    const row = raw[r]
    if (!row || !row[cancelI] || String(row[cancelI]).trim() === '') {
      continue
    }

    // Parse date
    let dateVal = row[dateI]
    let dateObj = null

    if (dateVal instanceof Date) {
      dateObj = dateVal
    } else if (typeof dateVal === 'number') {
      const parsed = XLSX.SSF.parse_date_code(dateVal)
      if (parsed) {
        dateObj = new Date(parsed.y, parsed.m - 1, parsed.d)
      }
    } else if (typeof dateVal === 'string') {
      const parts = dateVal.split('/')
      if (parts.length === 3) {
        dateObj = new Date(parts[2], parts[1] - 1, parts[0])
      } else {
        dateObj = new Date(dateVal)
      }
    }

    if (!dateObj || isNaN(dateObj.getTime())) {
      continue
    }

    rows.push({
      date: dateObj,
      dateStr: dateObj.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }),
      do: String(row[doI] ?? '').trim(),
      customer: String(row[custI] ?? '').trim(),
      sku: String(row[skuI] ?? '').trim(),
      reason: String(row[cancelI]).trim(),
    })
  }

  if (rows.length === 0) {
    throw new Error('Tidak ada data Cancel DO ditemukan dalam file ini.')
  }

  // Sort by date descending
  rows.sort((a, b) => b.date - a.date)
  return rows
}

/**
 * Filter data by number of days from latest date
 */
export function getPeriodData(data, days) {
  if (!data.length) return []

  const latestDate = new Date(Math.max(...data.map((r) => r.date)))
  const cutoff = new Date(latestDate)
  cutoff.setDate(cutoff.getDate() - days + 1)
  cutoff.setHours(0, 0, 0, 0)

  return data.filter((r) => r.date >= cutoff)
}

/**
 * Get unique reasons from data
 */
export function getUniquReasons(data) {
  return [...new Set(data.map((r) => r.reason))].sort()
}

/**
 * Calculate KPI metrics
 */
export function calculateKPIs(data) {
  const total = data.length
  const reasons = {}
  const customers = new Set()
  const skus = new Set()

  data.forEach((r) => {
    reasons[r.reason] = (reasons[r.reason] || 0) + 1
    customers.add(r.customer)
    skus.add(r.sku)
  })

  const topReason = Object.entries(reasons).sort((a, b) => b[1] - a[1])[0]
  const topPct = topReason ? Math.round((topReason[1] / total) * 100) : 0

  return {
    total,
    topReason: topReason ? topReason[0] : null,
    topReasonPct: topPct,
    uniqueCustomers: customers.size,
    uniqueSKUs: skus.size,
  }
}

/**
 * Get date range from data
 */
export function getDateRange(data) {
  if (!data.length) return { minDate: null, maxDate: null }

  const dates = data.map((r) => r.date)
  const minDate = new Date(Math.min(...dates))
  const maxDate = new Date(Math.max(...dates))

  return { minDate, maxDate }
}
