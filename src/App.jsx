import { useState, useEffect } from 'react'
import UploadZone from './components/UploadZone'
import Dashboard from './components/Dashboard'
import './styles/app.css'

function App() {
  const [allData, setAllData] = useState([])
  const [fileName, setFileName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [timestamp, setTimestamp] = useState(new Date())

  // Update timestamp every minute
  useEffect(() => {
    const timer = setInterval(() => setTimestamp(new Date()), 60000)
    return () => clearInterval(timer)
  }, [])

  const handleFileUpload = (data, fname) => {
    setAllData(data)
    setFileName(fname)
    setError('')
  }

  const handleReset = () => {
    setAllData([])
    setFileName('')
    setError('')
  }

  const handleError = (msg) => {
    setError(msg)
    setLoading(false)
  }

  return (
    <div className="wrap">
      <header>
        <div className="logo">
          <div className="logo-dot">DO</div>
          <div>
            <div className="logo-text">Cancel DO Dashboard</div>
            <div className="logo-sub">SSN — Order Fulfillment Analytics</div>
          </div>
        </div>
        <div id="timestamp" className="timestamp">
          {timestamp.toLocaleDateString('id-ID', {
            weekday: 'short',
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })}{' '}
          {timestamp.toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </div>
      </header>

      {!allData.length ? (
        <UploadZone
          onUpload={handleFileUpload}
          onError={handleError}
          onLoadingChange={setLoading}
          loading={loading}
          error={error}
        />
      ) : (
        <Dashboard
          allData={allData}
          fileName={fileName}
          onReset={handleReset}
        />
      )}
    </div>
  )
}

export default App
