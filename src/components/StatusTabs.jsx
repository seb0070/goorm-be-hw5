const STATUS_TABS = [
  { value: 'all', label: '전체' },
  { value: 'want', label: '🌱 읽고 싶은 책' },
  { value: 'reading', label: '🌿 독서 중' },
  { value: 'done', label: '🌳 완독' },
]

function StatusTabs({ value, onChange }) {
  return (
    <div className="status-tabs" role="tablist" aria-label="독서 상태 필터">
      {STATUS_TABS.map((tab) => (
        <button
          key={tab.value}
          type="button"
          role="tab"
          aria-selected={value === tab.value}
          className={`status-tab${value === tab.value ? ' status-tab-active' : ''}`}
          onClick={() => onChange(tab.value)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

export default StatusTabs
