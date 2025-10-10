import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "./StatusBadge";
import { Wifi, Plus, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface NetworkConfig {
  id: string;
  name: string;
  ip: string;
  gateway: string;
  dns: string;
  status: "active" | "inactive";
}

const defaultNetworks: NetworkConfig[] = [
  {
    id: "1",
    name: "Primary VPN",
    ip: "10.0.1.100",
    gateway: "10.0.1.1",
    dns: "8.8.8.8",
    status: "active",
  },
  {
    id: "2",
    name: "Backup VPN",
    ip: "10.0.2.100",
    gateway: "10.0.2.1",
    dns: "1.1.1.1",
    status: "inactive",
  },
];

const STORAGE_KEY = "vpn-network-configs";

export function NetworkManager() {
  const [networks, setNetworks] = useState<NetworkConfig[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : defaultNetworks;
    } catch {
      return defaultNetworks;
    }
  });
  const [open, setOpen] = useState(false);
  const [newNetwork, setNewNetwork] = useState({
    name: "",
    ip: "",
    gateway: "",
    dns: "",
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(networks));
    } catch (error) {
      console.error("Failed to save network configurations:", error);
    }
  }, [networks]);

  const handleConnect = (id: string) => {
    setNetworks(networks.map(net => ({
      ...net,
      status: net.id === id ? "active" : "inactive" as const
    })));
  };

  const handleRemove = (id: string) => {
    setNetworks(networks.filter(net => net.id !== id));
  };

  const handleAdd = () => {
    if (newNetwork.name && newNetwork.ip) {
      setNetworks([
        ...networks,
        {
          ...newNetwork,
          id: Date.now().toString(),
          status: "inactive" as const,
        },
      ]);
      setNewNetwork({ name: "", ip: "", gateway: "", dns: "" });
      setOpen(false);
    }
  };

  return (
    <Card data-testid="card-network-manager">
      <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold">Network Configurations</CardTitle>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" data-testid="button-add-network">
              <Plus className="h-4 w-4 mr-2" />
              Add Network
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Network Configuration</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Network Name</Label>
                <Input
                  id="name"
                  value={newNetwork.name}
                  onChange={(e) => setNewNetwork({ ...newNetwork, name: e.target.value })}
                  placeholder="e.g., Office VPN"
                  data-testid="input-network-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ip">IP Address</Label>
                <Input
                  id="ip"
                  value={newNetwork.ip}
                  onChange={(e) => setNewNetwork({ ...newNetwork, ip: e.target.value })}
                  placeholder="e.g., 10.0.1.100"
                  className="font-mono"
                  data-testid="input-network-ip"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gateway">Gateway</Label>
                <Input
                  id="gateway"
                  value={newNetwork.gateway}
                  onChange={(e) => setNewNetwork({ ...newNetwork, gateway: e.target.value })}
                  placeholder="e.g., 10.0.1.1"
                  className="font-mono"
                  data-testid="input-network-gateway"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dns">DNS Server</Label>
                <Input
                  id="dns"
                  value={newNetwork.dns}
                  onChange={(e) => setNewNetwork({ ...newNetwork, dns: e.target.value })}
                  placeholder="e.g., 8.8.8.8"
                  className="font-mono"
                  data-testid="input-network-dns"
                />
              </div>
              <Button onClick={handleAdd} className="w-full" data-testid="button-save-network">
                Add Configuration
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent className="space-y-3">
        {networks.map((network) => (
          <div
            key={network.id}
            className="rounded-md border p-4 space-y-3 hover-elevate"
            data-testid={`card-network-${network.id}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-md bg-primary/10 flex items-center justify-center">
                  <Wifi className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium" data-testid={`text-network-name-${network.id}`}>{network.name}</h4>
                  <p className="text-sm font-mono text-muted-foreground" data-testid={`text-network-ip-${network.id}`}>
                    {network.ip}
                  </p>
                </div>
              </div>
              <StatusBadge status={network.status} />
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Gateway</p>
                <p className="font-mono" data-testid={`text-network-gateway-${network.id}`}>{network.gateway}</p>
              </div>
              <div>
                <p className="text-muted-foreground">DNS</p>
                <p className="font-mono" data-testid={`text-network-dns-${network.id}`}>{network.dns}</p>
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              {network.status === "inactive" ? (
                <Button
                  variant="default"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleConnect(network.id)}
                  data-testid={`button-connect-${network.id}`}
                >
                  Connect
                </Button>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleConnect("")}
                  data-testid={`button-disconnect-${network.id}`}
                >
                  Disconnect
                </Button>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleRemove(network.id)}
                data-testid={`button-remove-${network.id}`}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
