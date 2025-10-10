import { useState, useCallback } from 'react';

export type TunnelStatus = "active" | "inactive" | "connecting" | "error";

export interface Tunnel {
  id: string;
  name: string;
  status: TunnelStatus;
  localIp: string;
  remoteIp: string;
  latency: string;
  uptime: string;
  bandwidth?: {
    upload: string;
    download: string;
  };
}

const defaultTunnels: Tunnel[] = [
  {
    id: "1",
    name: "Primary Tunnel",
    status: "active",
    localIp: "192.168.1.100",
    remoteIp: "10.0.1.1",
    latency: "12 ms",
    uptime: "14d 8h",
    bandwidth: { upload: "45 MB/s", download: "82 MB/s" },
  },
  {
    id: "2",
    name: "Backup Tunnel",
    status: "inactive",
    localIp: "192.168.1.101",
    remoteIp: "10.0.2.1",
    latency: "N/A",
    uptime: "0h",
  },
  {
    id: "3",
    name: "Failover Tunnel",
    status: "inactive",
    localIp: "192.168.1.102",
    remoteIp: "10.0.3.1",
    latency: "N/A",
    uptime: "0h",
  },
  {
    id: "4",
    name: "Remote Office",
    status: "active",
    localIp: "192.168.1.103",
    remoteIp: "10.0.4.1",
    latency: "28 ms",
    uptime: "7d 3h",
    bandwidth: { upload: "12 MB/s", download: "24 MB/s" },
  },
];

export function useTunnelManager() {
  const [tunnels, setTunnels] = useState<Tunnel[]>(defaultTunnels);

  const connect = useCallback((tunnelId: string) => {
    setTunnels(prev => prev.map(tunnel => 
      tunnel.id === tunnelId
        ? { ...tunnel, status: "connecting" as TunnelStatus }
        : tunnel
    ));

    setTimeout(() => {
      setTunnels(prev => prev.map(tunnel => 
        tunnel.id === tunnelId
          ? { 
              ...tunnel, 
              status: "active" as TunnelStatus,
              latency: `${Math.floor(Math.random() * 30 + 10)} ms`,
              uptime: "0h 0m",
              bandwidth: {
                upload: `${Math.floor(Math.random() * 50 + 10)} MB/s`,
                download: `${Math.floor(Math.random() * 80 + 20)} MB/s`,
              }
            }
          : tunnel
      ));
    }, 2000);
  }, []);

  const disconnect = useCallback((tunnelId: string) => {
    setTunnels(prev => prev.map(tunnel => 
      tunnel.id === tunnelId
        ? { 
            ...tunnel, 
            status: "inactive" as TunnelStatus,
            latency: "N/A",
            uptime: "0h",
            bandwidth: undefined
          }
        : tunnel
    ));
  }, []);

  const reconnect = useCallback((tunnelId: string) => {
    disconnect(tunnelId);
    setTimeout(() => connect(tunnelId), 500);
  }, [connect, disconnect]);

  return {
    tunnels,
    connect,
    disconnect,
    reconnect,
  };
}
