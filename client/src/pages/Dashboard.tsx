import { useState } from "react";
import { DashboardHeader } from "@/components/DashboardHeader";
import { TabNavigation } from "@/components/TabNavigation";
import { MetricCard } from "@/components/MetricCard";
import { TunnelCard } from "@/components/TunnelCard";
import { TrafficChart } from "@/components/TrafficChart";
import { DeviceTable } from "@/components/DeviceTable";
import { DiagnosticTerminal } from "@/components/DiagnosticTerminal";
import { IPLookup } from "@/components/IPLookup";
import { NetworkManager } from "@/components/NetworkManager";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, AlertTriangle, Activity } from "lucide-react";
import { useVPNMetrics } from "@/hooks/useVPNMetrics";
import { useTunnelManager } from "@/hooks/useTunnelManager";

const mockDevices = [
  { name: "Laptop-001", ip: "192.168.1.101", mac: "00:1B:44:11:3A:B7", status: "active" as const, lastSeen: "2 min ago" },
  { name: "Phone-Android", ip: "192.168.1.102", mac: "A4:5E:60:E8:2F:C1", status: "active" as const, lastSeen: "5 min ago" },
  { name: "Desktop-Main", ip: "192.168.1.103", mac: "F0:18:98:1A:BC:45", status: "inactive" as const, lastSeen: "2 hours ago" },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const { tunnels, connect, disconnect, reconnect } = useTunnelManager();
  const metrics = useVPNMetrics(tunnels);

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="mx-auto max-w-7xl p-6">
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                title="Active Tunnels"
                value={metrics.activeTunnels.toString()}
                unit={`of ${metrics.totalTunnels}`}
                trend={{ value: 20, direction: "up" }}
                status="active"
              />
              <MetricCard
                title="Total Bandwidth"
                value={metrics.bandwidth.toFixed(1)}
                unit="MB/s"
                trend={{ value: 12, direction: "up" }}
                status="active"
              />
              <MetricCard
                title="Average Latency"
                value={metrics.latency.toString()}
                unit="ms"
                status="active"
              />
              <MetricCard
                title="Connected Devices"
                value={metrics.connectedDevices.toString()}
                status="active"
              />
            </div>

            <TrafficChart />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {tunnels.slice(0, 2).map((tunnel) => (
                <TunnelCard
                  key={tunnel.id}
                  {...tunnel}
                  onConnect={connect}
                  onDisconnect={disconnect}
                  onReconnect={reconnect}
                />
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Connected Devices</CardTitle>
              </CardHeader>
              <CardContent>
                <DeviceTable devices={mockDevices} />
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "tunnels" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {tunnels.map((tunnel) => (
                <TunnelCard
                  key={tunnel.id}
                  {...tunnel}
                  onConnect={connect}
                  onDisconnect={disconnect}
                  onReconnect={reconnect}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === "security" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <MetricCard
                title="Threats Blocked"
                value="147"
                trend={{ value: 8, direction: "down" }}
                status="active"
              />
              <MetricCard
                title="Failed Auth"
                value="3"
                status="active"
              />
              <MetricCard
                title="Security Score"
                value="98"
                unit="%"
                trend={{ value: 2, direction: "up" }}
                status="active"
              />
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Security Events</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { icon: Shield, type: "info", message: "Firewall rule updated", time: "5 min ago" },
                    { icon: AlertTriangle, type: "warning", message: "Unusual traffic pattern detected", time: "12 min ago" },
                    { icon: Activity, type: "info", message: "VPN tunnel reconnected", time: "1 hour ago" },
                  ].map((event, i) => {
                    const Icon = event.icon;
                    return (
                      <div key={i} className="flex items-start gap-3 rounded-md border p-3 hover-elevate" data-testid={`event-${i}`}>
                        <div className={cn(
                          "h-8 w-8 rounded-md flex items-center justify-center",
                          event.type === "warning" ? "bg-chart-4/10" : "bg-primary/10"
                        )}>
                          <Icon className={cn(
                            "h-4 w-4",
                            event.type === "warning" ? "text-chart-4" : "text-primary"
                          )} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium" data-testid={`event-message-${i}`}>{event.message}</p>
                          <p className="text-xs text-muted-foreground" data-testid={`event-time-${i}`}>{event.time}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "diagnostics" && (
          <div className="space-y-6">
            <DiagnosticTerminal />
          </div>
        )}

        {activeTab === "network" && (
          <div className="space-y-6">
            <IPLookup />
            <NetworkManager />
          </div>
        )}

        {activeTab === "settings" && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Settings configuration panel</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
