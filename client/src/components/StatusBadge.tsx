import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Status = "active" | "inactive" | "connecting" | "error";

interface StatusBadgeProps {
  status: Status;
  label?: string;
}

const statusConfig = {
  active: {
    color: "border-chart-2 text-chart-2",
    dotColor: "bg-chart-2",
    label: "Active",
  },
  inactive: {
    color: "border-muted-foreground text-muted-foreground",
    dotColor: "bg-muted-foreground",
    label: "Inactive",
  },
  connecting: {
    color: "border-chart-4 text-chart-4",
    dotColor: "bg-chart-4 animate-pulse",
    label: "Connecting",
  },
  error: {
    color: "border-destructive text-destructive",
    dotColor: "bg-destructive",
    label: "Error",
  },
};

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const config = statusConfig[status];
  const displayLabel = label || config.label;

  return (
    <Badge variant="outline" className={cn("gap-1.5", config.color)} data-testid={`status-${status}`}>
      <span className={cn("h-2 w-2 rounded-full", config.dotColor)} />
      {displayLabel}
    </Badge>
  );
}
