import { useEffect, useRef } from 'react'
import '../styles/components/reasonChart.css'

function ReasonChart({ data }) {
  const containerRef = useRef(null)

  useEffect(() => {
    // Group reasons by count
    const reasons = {}
    data.forEach((r) => {
      reasons[r.reason] = (reasons[r.reason] || 0) + 1
    })

    // Sort and limit to top 8
    const sorted = Object.entries(reasons)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)

    if (containerRef.current) {
      if (sorted.length === 0) {
        containerRef.current.innerHTML =
          '<div class="empty"><div class="empty-icon">📭</div>Tidak ada data</div>'
        return
      }

      const max = sorted[0]?.[1] || 1

      containerRef.current.innerHTML = sorted
        .map(([reason, count]) => {
          const pct = Math.round((count / data.length) * 100)
          const fill = Math.round((count / max) * 100)

          return `
            <div class="bar-item">
              <div class="bar-meta">
                <span class="bar-label">${reason}</span>
                <span class="bar-count">${count}</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill" data-fill="${fill}" style="width:0%"></div>
              </div>
              <div class="bar-pct">${pct}% dari total</div>
            </div>
          `
        })
        .join('')

      // Trigger animation
      requestAnimationFrame(() => {
        const fills = containerRef.current.querySelectorAll('.bar-fill')
        fills.forEach((el) => {
          el.style.width = el.dataset.fill + '%'
        })
      })
    }
  }, [data])

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">Top Cancel Reasons</span>
        <span className="reason-total">{data.length} total</span>
      </div>
      <div className="card-body" ref={containerRef}></div>
    </div>
  )
}

export default ReasonChart
