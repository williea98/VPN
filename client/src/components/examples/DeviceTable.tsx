import { DeviceTable } from '../DeviceTable'

const mockDevices = [
  { name: "Laptop-001", ip: "192.168.1.101", mac: "00:1B:44:11:3A:B7", status: "active" as const, lastSeen: "2 min ago" },
  { name: "Phone-Android", ip: "192.168.1.102", mac: "A4:5E:60:E8:2F:C1", status: "active" as const, lastSeen: "5 min ago" },
  { name: "Desktop-Main", ip: "192.168.1.103", mac: "F0:18:98:1A:BC:45", status: "inactive" as const, lastSeen: "2 hours ago" },
]

export default function DeviceTableExample() {
  return (
    <div className="p-8">
      <DeviceTable devices={mockDevices} />
    </div>
  )
}
