"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const hiringTrendsData = [
  { month: "Jan", applications: 120, interviews: 45, offers: 12, hires: 8 },
  { month: "Feb", applications: 145, interviews: 52, offers: 14, hires: 10 },
  { month: "Mar", applications: 130, interviews: 48, offers: 11, hires: 7 },
  { month: "Apr", applications: 165, interviews: 58, offers: 16, hires: 12 },
  { month: "May", applications: 180, interviews: 62, offers: 18, hires: 14 },
  { month: "Jun", applications: 155, interviews: 55, offers: 15, hires: 11 },
  { month: "Jul", applications: 190, interviews: 68, offers: 20, hires: 15 },
  { month: "Aug", applications: 210, interviews: 72, offers: 22, hires: 17 },
  { month: "Sep", applications: 195, interviews: 65, offers: 19, hires: 14 },
  { month: "Oct", applications: 220, interviews: 78, offers: 24, hires: 18 },
  { month: "Nov", applications: 205, interviews: 70, offers: 21, hires: 16 },
  { month: "Dec", applications: 230, interviews: 82, offers: 26, hires: 20 },
];

const legendItems = [
  { label: "Applications", color: "hsl(var(--chart-1))" },
  { label: "Interviews", color: "hsl(var(--chart-2))" },
  { label: "Offers", color: "hsl(var(--chart-3))" },
  { label: "Hires", color: "hsl(var(--chart-4))" },
];

interface HiringTrendsProps {
  title?: string;
}

export function HiringTrends({
  title = "Hiring Trends",
}: HiringTrendsProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="text-xs font-medium sm:text-sm">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-55 sm:h-70 md:h-75">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={hiringTrendsData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="month"
                className="text-xs"
                tick={{ fill: "hsl(var(--muted-foreground))" }}
              />
              <YAxis
                className="text-xs"
                tick={{ fill: "hsl(var(--muted-foreground))" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Line
                type="monotone"
                dataKey="applications"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                dot={{ fill: "hsl(var(--chart-1))" }}
                name="Applications"
              />
              <Line
                type="monotone"
                dataKey="interviews"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                dot={{ fill: "hsl(var(--chart-2))" }}
                name="Interviews"
              />
              <Line
                type="monotone"
                dataKey="offers"
                stroke="hsl(var(--chart-3))"
                strokeWidth={2}
                dot={{ fill: "hsl(var(--chart-3))" }}
                name="Offers"
              />
              <Line
                type="monotone"
                dataKey="hires"
                stroke="hsl(var(--chart-4))"
                strokeWidth={2}
                dot={{ fill: "hsl(var(--chart-4))" }}
                name="Hires"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-3 flex flex-wrap justify-center gap-3 sm:mt-4 sm:gap-6">
          {legendItems.map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <div
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-xs text-muted-foreground">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
