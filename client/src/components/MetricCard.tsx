import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string;
  unit?: string;
  trend?: {
    value: number;
    direction: "up" | "down";
  };
  status?: "active" | "inactive" | "error";
}

export function MetricCard({ title, value, unit, trend, status = "active" }: MetricCardProps) {
  const statusDotColor = {
    active: "bg-chart-2",
    inactive: "bg-muted-foreground",
    error: "bg-destructive",
  };

  return (
    <Card className="relative" data-testid={`card-metric-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      {status && (
        <span
          className={cn(
            "absolute right-4 top-4 h-2 w-2 rounded-full",
            statusDotColor[status]
          )}
        />
      )}
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-2">
          <p className="text-3xl font-bold font-mono" data-testid={`value-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            {value}
          </p>
          {unit && (
            <span className="text-sm text-muted-foreground">{unit}</span>
          )}
        </div>
        {trend && (
          <div className="mt-2 flex items-center gap-1 text-sm">
            {trend.direction === "up" ? (
              <TrendingUp className="h-4 w-4 text-chart-2" />
            ) : (
              <TrendingDown className="h-4 w-4 text-destructive" />
            )}
            <span
              className={cn(
                trend.direction === "up" ? "text-chart-2" : "text-destructive"
              )}
            >
              {Math.abs(trend.value)}%
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
