import { useState, useMemo } from 'react'
import { getUniquReasons } from '../utils/dataParser'
import ReasonBadge from './ReasonBadge'
import '../styles/components/dataTable.css'

const PAGE_SIZE = 20

function DataTable({ data, reasons: initialReasons }) {
  const [searchText, setSearchText] = useState('')
  const [filterReason, setFilterReason] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  const reasons = useMemo(() => initialReasons || getUniquReasons(data), [data, initialReasons])

  // Filter data
  const filteredData = useMemo(() => {
    const q = searchText.toLowerCase()
    return data.filter((r) => {
      const matchQ =
        !q ||
        r.do.toLowerCase().includes(q) ||
        r.customer.toLowerCase().includes(q) ||
        r.sku.toLowerCase().includes(q)
      const matchR = !filterReason || r.reason === filterReason
      return matchQ && matchR
    })
  }, [data, searchText, filterReason])

  // Pagination
  const total = filteredData.length
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const start = (currentPage - 1) * PAGE_SIZE
  const rows = filteredData.slice(start, start + PAGE_SIZE)

  const handleReset = () => {
    setSearchText('')
    setFilterReason('')
    setCurrentPage(1)
  }

  const handlePageChange = (dir) => {
    setCurrentPage(Math.max(1, Math.min(pages, currentPage + dir)))
  }

  return (
    <div className="card card-full">
      <div className="card-header">
        <span className="card-title">Detail Cancel DO</span>
        <span className="table-count">{total} rows</span>
      </div>
      <div className="card-body">
        <div className="search-row">
          <input
            className="search-input"
            type="text"
            placeholder="Cari DO, Customer, SKU..."
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value)
              setCurrentPage(1)
            }}
          />
          <select
            className="search-input"
            value={filterReason}
            onChange={(e) => {
              setFilterReason(e.target.value)
              setCurrentPage(1)
            }}
            style={{ maxWidth: '220px' }}
          >
            <option value="">Semua Alasan</option>
            {reasons.map((reason) => (
              <option key={reason} value={reason}>
                {reason}
              </option>
            ))}
          </select>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>DO Number</th>
                <th>Customer</th>
                <th>SKU</th>
                <th>Alasan Cancel</th>
              </tr>
            </thead>
            <tbody>
              {rows.length > 0 ? (
                rows.map((r, i) => (
                  <tr key={i}>
                    <td className="date-cell">{r.dateStr}</td>
                    <td className="do-cell">{r.do}</td>
                    <td className="customer-cell">{r.customer}</td>
                    <td className="sku-cell">{r.sku}</td>
                    <td>
                      <ReasonBadge reason={r.reason} />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">
                    <div className="empty">
                      <div className="empty-icon">🔍</div>
                      Tidak ada data
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="pagination">
          <span className="page-info">
            {total > 0
              ? `${start + 1}–${Math.min(start + PAGE_SIZE, total)} / ${total}`
              : '0 / 0'}
          </span>
          <button
            className="page-btn"
            onClick={() => handlePageChange(-1)}
            disabled={currentPage <= 1}
          >
            ‹ Prev
          </button>
          <button
            className="page-btn"
            onClick={() => handlePageChange(1)}
            disabled={currentPage >= pages}
          >
            Next ›
          </button>
        </div>
      </div>
    </div>
  )
}

export default DataTable
