"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RouteForm } from "@/components/route-form"
import { RouteSuggestions } from "@/components/route-suggestions"
import { Plus, Search, Edit, Trash2, Route, MapPin, Clock } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export interface RouteData {
  id: string
  name: string
  start: string
  end: string
  distance: number
  estimatedTime: number
  numberOfVehicles: number
  status: "Active" | "Inactive" | "Under Maintenance"
  lastUpdated: string
}

const initialRoutes: RouteData[] = [
  {
    id: "R001",
    name: "Connaught Place - ISBT",
    start: "Connaught Place",
    end: "Inter State Bus Terminal",
    distance: 8.5,
    estimatedTime: 25,
    numberOfVehicles: 12,
    status: "Active",
    lastUpdated: "2024-01-15 14:30",
  },
  {
    id: "R002",
    name: "Red Fort - India Gate",
    start: "Red Fort",
    end: "India Gate",
    distance: 6.2,
    estimatedTime: 20,
    numberOfVehicles: 8,
    status: "Active",
    lastUpdated: "2024-01-15 13:45",
  },
  {
    id: "R003",
    name: "Karol Bagh - Lajpat Nagar",
    start: "Karol Bagh Metro",
    end: "Lajpat Nagar Market",
    distance: 12.8,
    estimatedTime: 35,
    numberOfVehicles: 10,
    status: "Under Maintenance",
    lastUpdated: "2024-01-14 16:20",
  },
  {
    id: "R004",
    name: "Chandni Chowk - Lotus Temple",
    start: "Chandni Chowk",
    end: "Lotus Temple",
    distance: 18.1,
    estimatedTime: 45,
    numberOfVehicles: 6,
    status: "Active",
    lastUpdated: "2024-01-13 09:15",
  },
  {
    id: "R005",
    name: "Rajouri Garden - Saket",
    start: "Rajouri Garden Metro",
    end: "Saket District Centre",
    distance: 15.6,
    estimatedTime: 40,
    numberOfVehicles: 9,
    status: "Active",
    lastUpdated: "2024-01-15 15:10",
  },
]

export default function RoutesPage() {
  const [routes, setRoutes] = useState<RouteData[]>(initialRoutes)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingRoute, setEditingRoute] = useState<RouteData | null>(null)

  const filteredRoutes = routes.filter(
    (route) =>
      route.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      route.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      route.start.toLowerCase().includes(searchTerm.toLowerCase()) ||
      route.end.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddRoute = (routeData: Omit<RouteData, "id" | "lastUpdated">) => {
    const newRoute: RouteData = {
      ...routeData,
      id: `R${String(routes.length + 1).padStart(3, "0")}`,
      lastUpdated: new Date().toLocaleString(),
    }
    setRoutes([...routes, newRoute])
    setIsAddDialogOpen(false)
  }

  const handleEditRoute = (routeData: Omit<RouteData, "id" | "lastUpdated">) => {
    if (!editingRoute) return

    const updatedRoute: RouteData = {
      ...routeData,
      id: editingRoute.id,
      lastUpdated: new Date().toLocaleString(),
    }

    setRoutes(routes.map((r) => (r.id === editingRoute.id ? updatedRoute : r)))
    setEditingRoute(null)
  }

  const handleDeleteRoute = (routeId: string) => {
    setRoutes(routes.filter((r) => r.id !== routeId))
  }

  const getStatusBadge = (status: RouteData["status"]) => {
    const variants = {
      Active: "default",
      Inactive: "secondary",
      "Under Maintenance": "destructive",
    } as const

    return <Badge variant={variants[status]}>{status}</Badge>
  }

  const totalVehicles = routes.reduce((sum, route) => sum + route.numberOfVehicles, 0)
  const activeRoutes = routes.filter((r) => r.status === "Active").length
  const totalDistance = routes.reduce((sum, route) => sum + route.distance, 0)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-balance">Routes Management</h1>
            <p className="text-muted-foreground text-pretty">Manage and monitor all Delhi transit routes</p>
          </div>
          <div className="flex gap-2">
            <RouteSuggestions />
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Route
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Add New Route</DialogTitle>
                  <DialogDescription>Create a new transit route</DialogDescription>
                </DialogHeader>
                <RouteForm onSubmit={handleAddRoute} />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Routes</CardTitle>
              <Route className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{routes.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Routes</CardTitle>
              <div className="h-2 w-2 bg-green-500 rounded-full" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeRoutes}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Vehicles</CardTitle>
              <MapPin className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalVehicles}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Distance</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalDistance.toFixed(1)} km</div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Delhi Route Network</CardTitle>
            <CardDescription>Manage all Delhi transit routes and their configurations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2 mb-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search routes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>

            {/* Routes Table */}
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Route ID</TableHead>
                    <TableHead>Route Name</TableHead>
                    <TableHead>Start Location</TableHead>
                    <TableHead>End Location</TableHead>
                    <TableHead>Distance</TableHead>
                    <TableHead>Vehicles</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Updated</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRoutes.map((route) => (
                    <TableRow key={route.id}>
                      <TableCell className="font-medium">{route.id}</TableCell>
                      <TableCell className="font-medium">{route.name}</TableCell>
                      <TableCell>{route.start}</TableCell>
                      <TableCell>{route.end}</TableCell>
                      <TableCell>{route.distance} km</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <span className="font-medium">{route.numberOfVehicles}</span>
                          <span className="text-muted-foreground text-sm">vehicles</span>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(route.status)}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{route.lastUpdated}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <RouteSuggestions routeId={route.id} routeName={route.name} />

                          <Dialog
                            open={editingRoute?.id === route.id}
                            onOpenChange={(open) => {
                              if (!open) setEditingRoute(null)
                            }}
                          >
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm" onClick={() => setEditingRoute(route)}>
                                <Edit className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-md">
                              <DialogHeader>
                                <DialogTitle>Edit Route</DialogTitle>
                                <DialogDescription>Update route information</DialogDescription>
                              </DialogHeader>
                              <RouteForm initialData={editingRoute || undefined} onSubmit={handleEditRoute} />
                            </DialogContent>
                          </Dialog>

                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="outline" size="sm">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Route</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete route {route.name} ({route.id})? This action cannot be
                                  undone and will affect {route.numberOfVehicles} vehicles.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDeleteRoute(route.id)}
                                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {filteredRoutes.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">No routes found matching your search.</div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
