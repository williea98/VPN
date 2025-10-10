import { MetricCard } from '../MetricCard'

export default function MetricCardExample() {
  return (
    <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <MetricCard
        title="Active Tunnels"
        value="3"
        unit="of 5"
        trend={{ value: 20, direction: "up" }}
        status="active"
      />
      <MetricCard
        title="Total Bandwidth"
        value="127.5"
        unit="MB/s"
        trend={{ value: 12, direction: "down" }}
        status="active"
      />
      <MetricCard
        title="Average Latency"
        value="24"
        unit="ms"
        status="error"
      />
    </div>
  )
}
