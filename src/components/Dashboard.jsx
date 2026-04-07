import { useState, useMemo } from 'react'
import { getPeriodData, getDateRange, getUniquReasons } from '../utils/dataParser'
import KPICards from './KPICards'
import ReasonChart from './ReasonChart'
import DailyChart from './DailyChart'
import DataTable from './DataTable'
import '../styles/components/dashboard.css'

function Dashboard({ allData, fileName, onReset }) {
  const [period, setPeriod] = useState(7)

  // Get data for current period
  const periodData = useMemo(() => getPeriodData(allData, period), [allData, period])

  // Get date range
  const { minDate, maxDate } = useMemo(
    () => getDateRange(periodData),
    [periodData]
  )

  // Get unique reasons
  const reasons = useMemo(() => getUniquReasons(allData), [allData])

  const dateRangeStr = minDate && maxDate
    ? `${minDate.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' })} – ${maxDate.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}`
    : ''

  const handlePeriodChange = (days) => {
    setPeriod(days)
  }

  return (
    <div className="dashboard">
      {/* File Info Banner */}
      <div className="file-banner">
        <div className="file-banner-left">
          <span className="file-tag">FILE</span>
          <span className="file-name">{fileName}</span>
          <span className="date-range">{dateRangeStr}</span>
        </div>
        <button className="btn-reset" onClick={onReset}>
          ↺ Ganti File
        </button>
      </div>

      {/* KPI Cards */}
      <KPICards data={periodData} period={period} />

      {/* Charts Row */}
      <div className="section-grid">
        <ReasonChart data={periodData} />
        <DailyChart data={periodData} period={period} onPeriodChange={handlePeriodChange} />
      </div>

      {/* Data Table */}
      <DataTable data={periodData} reasons={reasons} />
    </div>
  )
}

export default Dashboard
