"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

// Mock data for trip performance
const data = [
  { day: "Mon", completed: 45, cancelled: 3, delayed: 7 },
  { day: "Tue", completed: 52, cancelled: 2, delayed: 5 },
  { day: "Wed", completed: 48, cancelled: 4, delayed: 8 },
  { day: "Thu", completed: 61, cancelled: 1, delayed: 4 },
  { day: "Fri", completed: 55, cancelled: 3, delayed: 6 },
  { day: "Sat", completed: 38, cancelled: 2, delayed: 3 },
  { day: "Sun", completed: 42, cancelled: 1, delayed: 4 },
]

export function ReportsChart() {
  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis dataKey="day" className="text-xs fill-muted-foreground" tick={{ fontSize: 12 }} />
          <YAxis className="text-xs fill-muted-foreground" tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
              color: "hsl(var(--card-foreground))",
            }}
          />
          <Bar dataKey="completed" fill="hsl(var(--primary))" name="Completed" />
          <Bar dataKey="delayed" fill="hsl(var(--chart-2))" name="Delayed" />
          <Bar dataKey="cancelled" fill="hsl(var(--destructive))" name="Cancelled" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
