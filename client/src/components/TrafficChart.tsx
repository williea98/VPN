import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type TimeRange = "1H" | "6H" | "24H" | "7D";

const timeRanges: TimeRange[] = ["1H", "6H", "24H", "7D"];

const generateInitialData = (range: TimeRange) => {
  const points = range === "1H" ? 12 : range === "6H" ? 24 : range === "24H" ? 24 : 14;
  return Array.from({ length: points }, (_, i) => ({
    time: range === "7D" ? `Day ${i + 1}` : `${i * (range === "1H" ? 5 : range === "6H" ? 15 : 60)}m`,
    upload: Math.floor(Math.random() * 50) + 20,
    download: Math.floor(Math.random() * 80) + 40,
  }));
};

export function TrafficChart() {
  const [selectedRange, setSelectedRange] = useState<TimeRange>("24H");
  const [data, setData] = useState(() => generateInitialData("24H"));

  useEffect(() => {
    setData(generateInitialData(selectedRange));
  }, [selectedRange]);

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prevData) => {
        const newData = [...prevData];
        newData.shift();
        const lastTime = prevData[prevData.length - 1]?.time || "0m";
        const timeMatch = lastTime.match(/(\d+)/);
        const nextTime = timeMatch 
          ? `${parseInt(timeMatch[1]) + (selectedRange === "1H" ? 5 : selectedRange === "6H" ? 15 : 60)}m`
          : lastTime;
        
        newData.push({
          time: selectedRange === "7D" ? `Day ${newData.length + 1}` : nextTime,
          upload: Math.floor(Math.random() * 50) + 20,
          download: Math.floor(Math.random() * 80) + 40,
        });
        return newData;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [selectedRange]);

  return (
    <Card data-testid="card-traffic-chart">
      <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold">Network Traffic</CardTitle>
        <div className="flex gap-1">
          {timeRanges.map((range) => (
            <Button
              key={range}
              variant={selectedRange === range ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedRange(range)}
              className="h-8 px-3"
              data-testid={`button-range-${range}`}
            >
              {range}
            </Button>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="upload" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="download" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis
              dataKey="time"
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
            />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickFormatter={(value) => `${value} MB/s`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--popover))",
                border: "1px solid hsl(var(--popover-border))",
                borderRadius: "6px",
                color: "hsl(var(--popover-foreground))",
              }}
            />
            <Area
              type="monotone"
              dataKey="upload"
              stroke="hsl(var(--chart-1))"
              fill="url(#upload)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="download"
              stroke="hsl(var(--chart-2))"
              fill="url(#download)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
        <div className="mt-4 flex justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-chart-1" />
            <span className="text-muted-foreground">Upload</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-chart-2" />
            <span className="text-muted-foreground">Download</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
