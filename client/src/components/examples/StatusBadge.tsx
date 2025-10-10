import { StatusBadge } from '../StatusBadge'

export default function StatusBadgeExample() {
  return (
    <div className="p-8 space-y-4">
      <div className="flex gap-4 flex-wrap">
        <StatusBadge status="active" />
        <StatusBadge status="inactive" />
        <StatusBadge status="connecting" />
        <StatusBadge status="error" />
      </div>
    </div>
  )
}
