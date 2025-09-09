"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TripsChart } from "@/components/trips-chart"
import { Bus, Activity, Calendar, TrendingUp } from "lucide-react"

// Mock data for dashboard metrics
const dashboardStats = {
  totalVehicles: 45,
  activeVehicles: 38,
  todaysTrips: 127,
  avgTripsPerDay: 142,
}

const StatCard = ({
  title,
  value,
  description,
  icon: Icon,
  trend,
}: {
  title: string
  value: string | number
  description: string
  icon: any
  trend?: string
}) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      <p className="text-xs text-muted-foreground">{description}</p>
      {trend && (
        <div className="flex items-center pt-1">
          <TrendingUp className="h-3 w-3 text-primary mr-1" />
          <span className="text-xs text-primary">{trend}</span>
        </div>
      )}
    </CardContent>
  </Card>
)

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-balance">Dashboard Overview</h1>
          <p className="text-muted-foreground text-pretty">Monitor your transit system performance and key metrics</p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Total Vehicles" value={dashboardStats.totalVehicles} description="Fleet size" icon={Bus} />
          <StatCard
            title="Active Vehicles"
            value={dashboardStats.activeVehicles}
            description={`${Math.round((dashboardStats.activeVehicles / dashboardStats.totalVehicles) * 100)}% of fleet`}
            icon={Activity}
            trend="+2 from yesterday"
          />
          <StatCard
            title="Today's Trips"
            value={dashboardStats.todaysTrips}
            description="Completed trips today"
            icon={Calendar}
            trend="-10% from yesterday"
          />
          <StatCard
            title="Avg Daily Trips"
            value={dashboardStats.avgTripsPerDay}
            description="Last 30 days"
            icon={TrendingUp}
            trend="+5% from last month"
          />
        </div>

        {/* Charts Section */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Trips per Day</CardTitle>
              <CardDescription>Daily trip volume over the last 30 days</CardDescription>
            </CardHeader>
            <CardContent>
              <TripsChart />
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg">Vehicle Status</CardTitle>
              <CardDescription>7 vehicles need maintenance</CardDescription>
            </CardHeader>
          </Card>
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg">Route Alerts</CardTitle>
              <CardDescription>2 routes experiencing delays</CardDescription>
            </CardHeader>
          </Card>
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg">System Health</CardTitle>
              <CardDescription>All systems operational</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
