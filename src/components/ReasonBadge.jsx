import '../styles/components/reasonBadge.css'

const REASON_COLORS = {
  'Inventory tidak akurat': 'badge-red',
  'Kuning': 'badge-yellow',
  'Bonyok': 'badge-red',
  'Hijau': 'badge-green',
  'Busuk': 'badge-red',
  'Jamur': 'badge-red',
  'Cancel oleh Customer': 'badge-blue',
  'Revisi Item/Qty': 'badge-blue',
  'Timbangan Kurang': 'badge-yellow',
}

function ReasonBadge({ reason }) {
  const badgeClass =
    Object.entries(REASON_COLORS).find(([k]) => reason.includes(k))?.[1] ||
    'badge-gray'

  return <span className={`badge ${badgeClass}`}>{reason}</span>
}

export default ReasonBadge
