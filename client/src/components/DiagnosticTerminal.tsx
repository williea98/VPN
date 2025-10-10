import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Play, Download, Trash2 } from "lucide-react";

const simulateCommand = (cmd: string, args: string[]): string | null => {
  const fullCommand = [cmd, ...args].join(" ");
  
  switch (cmd) {
    case "ping":
      const host = args[0] || "8.8.8.8";
      const latency = (Math.random() * 20 + 10).toFixed(1);
      return `PING ${host}: 56 data bytes\n64 bytes from ${host}: icmp_seq=0 ttl=118 time=${latency} ms\n64 bytes from ${host}: icmp_seq=1 ttl=118 time=${(parseFloat(latency) + Math.random() * 2 - 1).toFixed(1)} ms\n64 bytes from ${host}: icmp_seq=2 ttl=118 time=${(parseFloat(latency) + Math.random() * 2 - 1).toFixed(1)} ms`;
    
    case "traceroute":
      const target = args[0] || "8.8.8.8";
      return `traceroute to ${target} (${target}), 30 hops max\n 1  192.168.1.1  ${(Math.random() * 3 + 1).toFixed(3)} ms\n 2  10.0.0.1  ${(Math.random() * 8 + 5).toFixed(3)} ms\n 3  ${target}  ${(Math.random() * 15 + 10).toFixed(3)} ms`;
    
    case "ifconfig":
      return `eth0: flags=4163<UP,BROADCAST,RUNNING>\n        inet 192.168.1.100  netmask 255.255.255.0  broadcast 192.168.1.255\n        ether 00:1b:44:11:3a:b7  txqueuelen 1000\n        RX packets ${Math.floor(Math.random() * 10000)}  bytes ${Math.floor(Math.random() * 1000000)}\n        TX packets ${Math.floor(Math.random() * 8000)}  bytes ${Math.floor(Math.random() * 800000)}`;
    
    case "netstat":
      return `Active Internet connections\nProto Recv-Q Send-Q Local Address           Foreign Address         State\ntcp        0      0 192.168.1.100:443      203.0.113.5:${Math.floor(Math.random() * 60000 + 1024)}     ESTABLISHED\ntcp        0      0 192.168.1.100:80       198.51.100.23:${Math.floor(Math.random() * 60000 + 1024)}   TIME_WAIT`;
    
    case "nslookup":
      const domain = args[0] || "example.com";
      return `Server:  8.8.8.8\nAddress: 8.8.8.8#53\n\nNon-authoritative answer:\nName:    ${domain}\nAddress: ${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}`;
    
    case "arp":
      return `Address                  HWtype  HWaddress           Flags Mask            Iface\n192.168.1.1              ether   ${Array.from({length: 6}, () => Math.floor(Math.random() * 256).toString(16).padStart(2, '0')).join(':')}   C                     eth0\n192.168.1.50             ether   ${Array.from({length: 6}, () => Math.floor(Math.random() * 256).toString(16).padStart(2, '0')).join(':')}   C                     eth0`;
    
    case "route":
      return `Kernel IP routing table\nDestination     Gateway         Genmask         Flags Metric Ref    Use Iface\ndefault         192.168.1.1     0.0.0.0         UG    100    0        0 eth0\n192.168.1.0     0.0.0.0         255.255.255.0   U     0      0        0 eth0`;
    
    case "clear":
      return "CLEAR_TERMINAL";
    
    case "help":
      return `Available commands:
  ping <host>       - Test connectivity to a host
  traceroute <host> - Trace route to a host
  ifconfig          - Show network interfaces
  netstat           - Show network statistics
  nslookup <domain> - DNS lookup for a domain
  arp               - Show ARP table
  route             - Show routing table
  clear             - Clear terminal
  history           - Show command history
  help              - Show this help`;
    
    case "history":
      return "Command history available (use up/down arrows)";
    
    default:
      return null;
  }
};

export function DiagnosticTerminal() {
  const [command, setCommand] = useState("");
  const [output, setOutput] = useState<Array<{ type: "command" | "output" | "error"; text: string }>>([
    { type: "output", text: "Diagnostic Terminal Ready. Type 'help' for available commands." },
  ]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [output]);

  const executeCommand = () => {
    if (!command.trim()) return;

    const newOutput = [...output, { type: "command" as const, text: `> ${command}` }];
    const parts = command.trim().split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);
    
    const result = simulateCommand(cmd, args);
    
    if (result === "CLEAR_TERMINAL") {
      setOutput([{ type: "output", text: "Diagnostic Terminal Ready. Type 'help' for available commands." }]);
    } else if (result) {
      newOutput.push({ type: "output" as const, text: result });
      setOutput(newOutput);
    } else {
      newOutput.push({ type: "error" as const, text: `Command not found: ${cmd}. Type 'help' for available commands.` });
      setOutput(newOutput);
    }

    setCommandHistory([...commandHistory, command]);
    setCommand("");
    setHistoryIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      executeCommand();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setCommand(commandHistory[newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setCommand("");
        } else {
          setHistoryIndex(newIndex);
          setCommand(commandHistory[newIndex]);
        }
      }
    }
  };

  const exportLogs = () => {
    const logs = output.map(line => line.text).join('\n');
    const blob = new Blob([logs], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `diagnostic-logs-${new Date().toISOString()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearTerminal = () => {
    setOutput([{ type: "output", text: "Diagnostic Terminal Ready. Type 'help' for available commands." }]);
  };

  return (
    <Card data-testid="card-terminal">
      <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold">Diagnostic Terminal</CardTitle>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={exportLogs} data-testid="button-export-logs">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" size="sm" onClick={clearTerminal} data-testid="button-clear-terminal">
            <Trash2 className="h-4 w-4 mr-2" />
            Clear
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <ScrollArea className="h-[400px] w-full rounded-md border bg-muted/30 p-4" ref={scrollRef}>
          <div className="space-y-2 font-mono text-sm">
            {output.map((line, i) => (
              <div
                key={i}
                className={
                  line.type === "command"
                    ? "text-primary"
                    : line.type === "error"
                    ? "text-destructive"
                    : "text-foreground"
                }
                data-testid={`terminal-line-${i}`}
              >
                {line.text.split('\n').map((text, j) => (
                  <div key={j}>{text}</div>
                ))}
              </div>
            ))}
          </div>
        </ScrollArea>
        <div className="flex gap-2">
          <div className="flex-1 flex items-center gap-2 rounded-md border px-3 bg-muted/30">
            <span className="text-primary font-mono">&gt;</span>
            <Input
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Enter command..."
              className="border-0 bg-transparent p-0 focus-visible:ring-0 font-mono"
              data-testid="input-command"
            />
          </div>
          <Button onClick={executeCommand} data-testid="button-execute">
            <Play className="h-4 w-4 mr-2" />
            Execute
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
