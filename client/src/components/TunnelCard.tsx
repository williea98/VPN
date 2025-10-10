import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { StatusBadge } from "./StatusBadge";
import { MoreVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

interface TunnelCardProps {
  id: string;
  name: string;
  status: "active" | "inactive" | "connecting" | "error";
  localIp: string;
  remoteIp: string;
  latency: string;
  uptime: string;
  bandwidth?: {
    upload: string;
    download: string;
  };
  onConnect?: (id: string) => void;
  onDisconnect?: (id: string) => void;
  onReconnect?: (id: string) => void;
}

export function TunnelCard({
  id,
  name,
  status,
  localIp,
  remoteIp,
  latency,
  uptime,
  bandwidth,
  onConnect,
  onDisconnect,
  onReconnect,
}: TunnelCardProps) {
  const handleConnect = () => status === "inactive" && onConnect?.(id);
  const handleDisconnect = () => status === "active" && onDisconnect?.(id);
  const handleReconnect = () => onReconnect?.(id);

  return (
    <Card className="hover-elevate" data-testid={`card-tunnel-${name.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
        <h3 className="text-lg font-semibold" data-testid={`text-tunnel-name-${name.toLowerCase().replace(/\s+/g, '-')}`}>{name}</h3>
        <div className="flex items-center gap-2">
          <StatusBadge status={status} />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8" data-testid={`button-tunnel-menu-${name.toLowerCase().replace(/\s+/g, '-')}`}>
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {status === "inactive" && (
                <DropdownMenuItem onClick={handleConnect} data-testid="button-connect">
                  Connect
                </DropdownMenuItem>
              )}
              <DropdownMenuItem onClick={handleReconnect} data-testid="button-reconnect">
                Reconnect
              </DropdownMenuItem>
              <DropdownMenuItem data-testid="button-diagnostics">Run Diagnostics</DropdownMenuItem>
              {status === "active" && (
                <DropdownMenuItem onClick={handleDisconnect} data-testid="button-disconnect" className="text-destructive">
                  Disconnect
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Local IP</p>
            <p className="font-mono text-sm" data-testid="text-local-ip">{localIp}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Remote IP</p>
            <p className="font-mono text-sm" data-testid="text-remote-ip">{remoteIp}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Latency</p>
            <p className="text-sm" data-testid="text-latency">{latency}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Uptime</p>
            <p className="text-sm" data-testid="text-uptime">{uptime}</p>
          </div>
        </div>
        {bandwidth && (
          <div className="border-t pt-4 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Upload</p>
              <p className="text-sm font-medium text-chart-1" data-testid="text-upload">{bandwidth.upload}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Download</p>
              <p className="text-sm font-medium text-chart-2" data-testid="text-download">{bandwidth.download}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
