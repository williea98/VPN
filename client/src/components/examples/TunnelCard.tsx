import { TunnelCard } from '../TunnelCard'

export default function TunnelCardExample() {
  return (
    <div className="p-8 space-y-4">
      <TunnelCard
        name="Primary Tunnel"
        status="active"
        localIp="192.168.1.100"
        remoteIp="10.0.1.1"
        latency="12 ms"
        uptime="14d 8h"
        bandwidth={{ upload: "45 MB/s", download: "82 MB/s" }}
      />
      <TunnelCard
        name="Backup Tunnel"
        status="inactive"
        localIp="192.168.1.101"
        remoteIp="10.0.2.1"
        latency="N/A"
        uptime="0h"
      />
    </div>
  )
}
