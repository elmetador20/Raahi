"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TripHistoryTable } from "@/components/trip-history-table"
import { VehicleMap } from "@/components/vehicle-map"
import { ReportsChart } from "@/components/reports-chart"
import { Download, Search, FileText, Map, BarChart3, Calendar } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DatePickerWithRange } from "@/components/date-range-picker"
import type { DateRange } from "react-day-picker"

export interface TripRecord {
  id: string
  vehicleId: string
  routeId: string
  routeName: string
  startTime: string
  endTime: string
  duration: number
  distance: number
  passengers: number
  status: "Completed" | "In Progress" | "Cancelled" | "Delayed"
  driverId: string
  driverName: string
}

const mockTripHistory: TripRecord[] = [
  {
    id: "T001",
    vehicleId: "DL1PC-8901",
    routeId: "R543",
    routeName: "Route 543 (Connaught Place - ISBT)",
    startTime: "2024-01-15 08:00",
    endTime: "2024-01-15 08:45",
    duration: 45,
    distance: 12.5,
    passengers: 45,
    status: "Completed",
    driverId: "D001",
    driverName: "Rajesh Kumar",
  },
  {
    id: "T002",
    vehicleId: "DL1PA-7234",
    routeId: "R764",
    routeName: "Route 764 (Red Fort - India Gate)",
    startTime: "2024-01-15 08:15",
    endTime: "2024-01-15 08:50",
    duration: 35,
    distance: 8.2,
    passengers: 32,
    status: "Completed",
    driverId: "D002",
    driverName: "Suresh Singh",
  },
  {
    id: "T003",
    vehicleId: "DL8CAF-5678",
    routeId: "AUTO-KB",
    routeName: "Auto - Karol Bagh Area",
    startTime: "2024-01-15 09:00",
    endTime: "2024-01-15 09:15",
    duration: 15,
    distance: 3.5,
    passengers: 3,
    status: "Completed",
    driverId: "D003",
    driverName: "Amit Sharma",
  },
  {
    id: "T004",
    vehicleId: "DL1PC-9012",
    routeId: "R615",
    routeName: "Route 615 (Chandni Chowk - Lajpat Nagar)",
    startTime: "2024-01-15 09:30",
    endTime: "",
    duration: 0,
    distance: 0,
    passengers: 0,
    status: "Cancelled",
    driverId: "D004",
    driverName: "Vikram Yadav",
  },
  {
    id: "T005",
    vehicleId: "DL9CAB-3456",
    routeId: "AUTO-CP",
    routeName: "Auto - CP to Paharganj",
    startTime: "2024-01-15 10:00",
    endTime: "",
    duration: 0,
    distance: 2.1,
    passengers: 2,
    status: "In Progress",
    driverId: "D005",
    driverName: "Ravi Gupta",
  },
  {
    id: "T006",
    vehicleId: "DL1PC-4567",
    routeId: "R423",
    routeName: "Route 423 (Dwarka - Gurgaon)",
    startTime: "2024-01-15 10:30",
    endTime: "2024-01-15 11:45",
    duration: 75,
    distance: 28.5,
    passengers: 38,
    status: "Delayed",
    driverId: "D006",
    driverName: "Manoj Tiwari",
  },
  {
    id: "T007",
    vehicleId: "DL1PC-2345",
    routeId: "R234",
    routeName: "Route 234 (Karol Bagh - Nehru Place)",
    startTime: "2024-01-15 11:00",
    endTime: "2024-01-15 11:40",
    duration: 40,
    distance: 15.2,
    passengers: 42,
    status: "Completed",
    driverId: "D007",
    driverName: "Deepak Verma",
  },
  {
    id: "T008",
    vehicleId: "DL7CAD-8901",
    routeId: "AUTO-LN",
    routeName: "Auto - Lajpat Nagar to Saket",
    startTime: "2024-01-15 11:15",
    endTime: "2024-01-15 11:35",
    duration: 20,
    distance: 6.8,
    passengers: 3,
    status: "Completed",
    driverId: "D008",
    driverName: "Sanjay Gupta",
  },
]

export default function ReportsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [dateRange, setDateRange] = useState<DateRange | undefined>()
  const [activeTab, setActiveTab] = useState<"history" | "analytics" | "map">("history")

  const filteredTrips = mockTripHistory.filter((trip) => {
    const matchesSearch =
      trip.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trip.vehicleId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trip.routeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trip.driverName.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || trip.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const handleExportCSV = () => {
    const headers = [
      "Trip ID",
      "Vehicle ID",
      "Route",
      "Start Time",
      "End Time",
      "Duration (min)",
      "Distance (km)",
      "Passengers",
      "Status",
      "Driver",
    ]

    const csvContent = [
      headers.join(","),
      ...filteredTrips.map((trip) =>
        [
          trip.id,
          trip.vehicleId,
          trip.routeName,
          trip.startTime,
          trip.endTime || "N/A",
          trip.duration,
          trip.distance,
          trip.passengers,
          trip.status,
          trip.driverName,
        ].join(","),
      ),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `delhi-transit-report-${new Date().toISOString().split("T")[0]}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }

  const completedTrips = mockTripHistory.filter((t) => t.status === "Completed").length
  const inProgressTrips = mockTripHistory.filter((t) => t.status === "In Progress").length
  const totalPassengers = mockTripHistory.reduce((sum, trip) => sum + trip.passengers, 0)
  const avgDuration = Math.round(
    mockTripHistory.filter((t) => t.duration > 0).reduce((sum, trip) => sum + trip.duration, 0) /
      mockTripHistory.filter((t) => t.duration > 0).length,
  )

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-balance">Reports & Analytics</h1>
            <p className="text-muted-foreground text-pretty">
              Delhi Transit System - View trip history, analytics, and real-time vehicle tracking
            </p>
          </div>
          <Button onClick={handleExportCSV}>
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Trips</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockTripHistory.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <div className="h-2 w-2 bg-green-500 rounded-full" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completedTrips}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">In Progress</CardTitle>
              <div className="h-2 w-2 bg-blue-500 rounded-full" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{inProgressTrips}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Passengers</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalPassengers}</div>
            </CardContent>
          </Card>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-muted p-1 rounded-lg w-fit">
          <Button
            variant={activeTab === "history" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("history")}
          >
            <FileText className="h-4 w-4 mr-2" />
            Trip History
          </Button>
          <Button
            variant={activeTab === "analytics" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("analytics")}
          >
            <BarChart3 className="h-4 w-4 mr-2" />
            Analytics
          </Button>
          <Button variant={activeTab === "map" ? "default" : "ghost"} size="sm" onClick={() => setActiveTab("map")}>
            <Map className="h-4 w-4 mr-2" />
            Live Map
          </Button>
        </div>

        {/* Tab Content */}
        {activeTab === "history" && (
          <Card>
            <CardHeader>
              <CardTitle>Trip History</CardTitle>
              <CardDescription>Complete history of all transit trips</CardDescription>
            </CardHeader>
            <CardContent>
              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-4 mb-4">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search trips..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Cancelled">Cancelled</SelectItem>
                    <SelectItem value="Delayed">Delayed</SelectItem>
                  </SelectContent>
                </Select>
                <DatePickerWithRange date={dateRange} setDate={setDateRange} />
              </div>

              <TripHistoryTable trips={filteredTrips} />
            </CardContent>
          </Card>
        )}

        {activeTab === "analytics" && (
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Trip Performance</CardTitle>
                <CardDescription>Daily trip completion rates</CardDescription>
              </CardHeader>
              <CardContent>
                <ReportsChart />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Key Metrics</CardTitle>
                <CardDescription>Performance indicators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Average Trip Duration</span>
                  <Badge variant="outline">{avgDuration} minutes</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">On-Time Performance</span>
                  <Badge variant="outline">87%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Average Passengers per Trip</span>
                  <Badge variant="outline">{Math.round(totalPassengers / mockTripHistory.length)}</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Fleet Utilization</span>
                  <Badge variant="outline">84%</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "map" && (
          <Card>
            <CardHeader>
              <CardTitle>Live Vehicle Tracking - Delhi NCR</CardTitle>
              <CardDescription>Real-time location of all active buses and autos in Delhi</CardDescription>
            </CardHeader>
            <CardContent>
              <VehicleMap />
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
