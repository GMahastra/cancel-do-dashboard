import { useRef } from 'react'
import { parseExcelFile } from '../utils/dataParser'
import '../styles/components/uploadZone.css'

function UploadZone({ onUpload, onError, onLoadingChange, loading, error }) {
  const fileInputRef = useRef(null)
  const dragCounter = useRef(0)

  const handleDragOver = (e) => {
    e.preventDefault()
    dragCounter.current++
    e.currentTarget.classList.add('drag-over')
  }

  const handleDragLeave = (e) => {
    dragCounter.current--
    if (dragCounter.current === 0) {
      e.currentTarget.classList.remove('drag-over')
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    dragCounter.current = 0
    e.currentTarget.classList.remove('drag-over')

    const file = e.dataTransfer.files[0]
    if (file) {
      processFile(file)
    }
  }

  const handleFileInput = (e) => {
    const file = e.target.files[0]
    if (file) {
      processFile(file)
    }
  }

  const processFile = (file) => {
    onLoadingChange(true)
    onError('')

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = parseExcelFile(e.target.result)
        onUpload(data, file.name)
      } catch (err) {
        console.error(err)
        onError('Gagal membaca file: ' + err.message)
      } finally {
        onLoadingChange(false)
      }
    }

    reader.onerror = () => {
      onError('Gagal membaca file.')
      onLoadingChange(false)
    }

    reader.readAsBinaryString(file)
  }

  return (
    <div
      className="upload-zone"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
    >
      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <div style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
            Memproses data...
          </div>
        </div>
      ) : (
        <>
          <div className="upload-icon">📊</div>
          <div className="upload-title">Upload File Order Fulfillment</div>
          <div className="upload-sub">
            Drag & drop atau klik untuk pilih file
          </div>
          <div className="upload-hint">Order_Fulfillment_SBY.xlsx</div>
          {error && <div className="upload-error">{error}</div>}
        </>
      )}
      <input
        ref={fileInputRef}
        type="file"
        accept=".xlsx,.xls"
        onChange={handleFileInput}
        style={{ display: 'none' }}
      />
    </div>
  )
}

export default UploadZone
