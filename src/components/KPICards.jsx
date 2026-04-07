import { calculateKPIs } from '../utils/dataParser'
import '../styles/components/kpiCards.css'

function KPICards({ data, period }) {
  const kpis = calculateKPIs(data)

  const cards = [
    {
      label: 'Total Cancel DO',
      value: kpis.total,
      sub: `${period} hari terakhir`,
      color: '#f85149',
    },
    {
      label: 'Alasan Terbanyak',
      value: kpis.topReasonPct + '%',
      sub: kpis.topReason || '',
      color: '#e3b341',
    },
    {
      label: 'Customers Terdampak',
      value: kpis.uniqueCustomers,
      sub: 'unik',
      color: '#58a6ff',
    },
    {
      label: 'SKU Terdampak',
      value: kpis.uniqueSKUs,
      sub: 'item berbeda',
      color: '#56d364',
    },
  ]

  return (
    <div className="kpi-row">
      {cards.map((card, i) => (
        <div
          key={i}
          className="kpi"
          style={{ '--kpi-color': card.color, animationDelay: `${i * 0.07}s` }}
        >
          <div className="kpi-label">{card.label}</div>
          <div className="kpi-value">{card.value}</div>
          <div className="kpi-sub">{card.sub}</div>
        </div>
      ))}
    </div>
  )
}

export default KPICards
