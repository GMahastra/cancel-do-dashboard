import { useEffect, useRef } from 'react'
import '../styles/components/dailyChart.css'

function DailyChart({ data, period, onPeriodChange }) {
  const svgRef = useRef(null)

  useEffect(() => {
    renderChart()
    window.addEventListener('resize', renderChart)
    return () => window.removeEventListener('resize', renderChart)
  }, [data, period])

  const renderChart = () => {
    if (!svgRef.current || !data.length) return

    const svg = svgRef.current
    const W = svg.clientWidth || 400
    const H = 160
    const PAD = { t: 10, r: 10, b: 30, l: 36 }

    // Group by date
    const byDate = {}
    data.forEach((r) => {
      const k = r.date.toISOString().slice(0, 10)
      byDate[k] = (byDate[k] || 0) + 1
    })

    const dates = Object.keys(byDate).sort()
    const startD = new Date(dates[0])
    const endD = new Date(dates[dates.length - 1])
    const days = []

    for (
      let d = new Date(startD);
      d <= endD;
      d.setDate(d.getDate() + 1)
    ) {
      const k = d.toISOString().slice(0, 10)
      days.push({
        k,
        v: byDate[k] || 0,
        label: d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' }),
      })
    }

    const maxV = Math.max(...days.map((d) => d.v), 1)
    const cW = W - PAD.l - PAD.r
    const cH = H - PAD.t - PAD.b
    const barW = Math.max(4, Math.min(30, cW / days.length - 4))

    // Build SVG content
    let bars = ''
    let labels = ''

    days.forEach((d, i) => {
      const x = PAD.l + (i * cW) / Math.max(days.length - 1, 1)
      const bh = (d.v / maxV) * cH
      const y = PAD.t + cH - bh

      bars += `<rect x="${x - barW / 2}" y="${y}" width="${barW}" height="${bh}" rx="3"
        fill="${d.v > 0 ? 'rgba(86,211,100,.7)' : 'rgba(48,54,61,.5)'}"/>`

      if (d.v > 0) {
        bars += `<text x="${x}" y="${y - 4}" text-anchor="middle" font-size="9" fill="var(--text-muted)">${d.v}</text>`
      }

      const step2 = Math.ceil(days.length / 8)
      if (i % step2 === 0 || i === days.length - 1) {
        labels += `<text x="${x}" y="${H - 8}" text-anchor="middle" font-size="9" fill="var(--text-muted)">${d.label}</text>`
      }
    })

    // Y axis
    let yAxis = ''
    for (let i = 0; i <= 3; i++) {
      const v = Math.round((maxV * i) / 3)
      const y = PAD.t + cH - (cH * i) / 3
      yAxis += `<text x="${PAD.l - 4}" y="${y + 3}" text-anchor="end" font-size="9" fill="var(--text-muted)">${v}</text>`
      yAxis += `<line x1="${PAD.l}" y1="${y}" x2="${W - PAD.r}" y2="${y}" stroke="var(--border)" stroke-dasharray="3,3"/>`
    }

    svg.setAttribute('width', W)
    svg.setAttribute('height', H)
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`)
    svg.innerHTML = yAxis + bars + labels
  }

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">Cancel per Hari</span>
        <div className="period-btns">
          <button
            className={`period-btn ${period === 7 ? 'active' : ''}`}
            onClick={() => onPeriodChange(7)}
          >
            7D
          </button>
          <button
            className={`period-btn ${period === 14 ? 'active' : ''}`}
            onClick={() => onPeriodChange(14)}
          >
            14D
          </button>
          <button
            className={`period-btn ${period === 30 ? 'active' : ''}`}
            onClick={() => onPeriodChange(30)}
          >
            30D
          </button>
        </div>
      </div>
      <div className="card-body">
        <svg ref={svgRef} id="daily-chart"></svg>
      </div>
    </div>
  )
}

export default DailyChart
