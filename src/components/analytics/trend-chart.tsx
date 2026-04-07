import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { BotTrendPoint } from "@/lib/types";
import { formatDuration } from "@/lib/utils";

function buildPath(values: number[], width: number, height: number, padding: number) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = Math.max(max - min, 1);

  return values
    .map((value, index) => {
      const x =
        padding + (index * (width - padding * 2)) / Math.max(values.length - 1, 1);
      const y =
        height - padding - ((value - min) / range) * (height - padding * 2);

      return `${index === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");
}

export function TrendChart({
  color = "#6d4aff",
  formatter,
  label,
  metric,
  points,
}: {
  color?: string;
  formatter?: (value: number) => string;
  label: string;
  metric: "conversations" | "resolutionRate" | "responseTime";
  points: BotTrendPoint[];
}) {
  const width = 520;
  const height = 220;
  const padding = 24;
  const values = points.map((point) => point[metric]);
  const path = buildPath(values, width, height, padding);
  const latest = values[values.length - 1] ?? 0;
  const defaultFormatter =
    metric === "responseTime"
      ? (value: number) => formatDuration(value * 10)
      : (value: number) => `${value}${metric === "resolutionRate" ? "%" : ""}`;

  return (
    <Card className="rounded-[30px]">
      <CardHeader>
        <CardDescription>{label}</CardDescription>
        <CardTitle className="text-3xl">
          {(formatter ?? defaultFormatter)(latest)}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <svg viewBox={`0 0 ${width} ${height}`} className="h-56 w-full">
          {points.map((point, index) => {
            const x =
              padding + (index * (width - padding * 2)) / Math.max(points.length - 1, 1);

            return (
              <g key={point.label}>
                <line
                  x1={x}
                  x2={x}
                  y1={padding}
                  y2={height - padding}
                  stroke="rgba(145, 122, 243, 0.08)"
                />
                <text
                  x={x}
                  y={height - 6}
                  textAnchor="middle"
                  className="fill-current text-[11px] text-muted-foreground"
                >
                  {point.label}
                </text>
              </g>
            );
          })}
          <path
            d={path}
            fill="none"
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="4"
          />
          {values.map((value, index) => {
            const max = Math.max(...values);
            const min = Math.min(...values);
            const range = Math.max(max - min, 1);
            const x =
              padding + (index * (width - padding * 2)) / Math.max(points.length - 1, 1);
            const y =
              height - padding - ((value - min) / range) * (height - padding * 2);

            return <circle key={`${points[index]?.label ?? index}-${value}`} cx={x} cy={y} fill={color} r="5" />;
          })}
        </svg>
      </CardContent>
    </Card>
  );
}
