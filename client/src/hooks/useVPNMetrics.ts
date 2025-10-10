import { useState, useEffect } from 'react';
import type { Tunnel } from './useTunnelManager';

interface VPNMetrics {
  activeTunnels: number;
  totalTunnels: number;
  bandwidth: number;
  latency: number;
  connectedDevices: number;
}

export function useVPNMetrics(tunnels?: Tunnel[]) {
  const activeTunnels = tunnels?.filter(t => t.status === 'active').length ?? 2;
  const totalTunnels = tunnels?.length ?? 4;
  
  const [metrics, setMetrics] = useState<VPNMetrics>({
    activeTunnels,
    totalTunnels,
    bandwidth: 127.5,
    latency: 24,
    connectedDevices: 8,
  });

  useEffect(() => {
    setMetrics(prev => ({
      ...prev,
      activeTunnels,
      totalTunnels,
    }));
  }, [activeTunnels, totalTunnels]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        bandwidth: +(prev.bandwidth + (Math.random() * 10 - 5)).toFixed(1),
        latency: Math.max(10, Math.min(50, prev.latency + Math.floor(Math.random() * 6 - 3))),
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return metrics;
}
