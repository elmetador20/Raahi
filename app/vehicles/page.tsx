"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { VehicleForm } from "@/components/vehicle-form"
import { Plus, Search, Edit, Trash2, Bus, Car } from "lucide-react"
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

export interface Vehicle {
  id: string
  type: "Bus" | "Auto"
  route: string
  status: "Active" | "Inactive" | "Maintenance"
  lastUpdated: string
  capacity?: number
  licensePlate: string
}

// Mock vehicle data
const initialVehicles: Vehicle[] = [
  {
    id: "V001",
    type: "Bus",
    route: "Route 15",
    status: "Active",
    lastUpdated: "2024-01-15 14:30",
    capacity: 45,
    licensePlate: "TRN-001",
  },
  {
    id: "V002",
    type: "Bus",
    route: "Route 22",
    status: "Active",
    lastUpdated: "2024-01-15 13:45",
    capacity: 40,
    licensePlate: "TRN-002",
  },
  {
    id: "V003",
    type: "Auto",
    route: "Route 8",
    status: "Maintenance",
    lastUpdated: "2024-01-14 16:20",
    capacity: 3,
    licensePlate: "AUTO-003",
  },
  {
    id: "V004",
    type: "Bus",
    route: "Route 33",
    status: "Inactive",
    lastUpdated: "2024-01-13 09:15",
    capacity: 50,
    licensePlate: "TRN-004",
  },
  {
    id: "V005",
    type: "Auto",
    route: "Route 12",
    status: "Active",
    lastUpdated: "2024-01-15 15:10",
    capacity: 3,
    licensePlate: "AUTO-005",
  },
]

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>(initialVehicles)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null)

  const filteredVehicles = vehicles.filter(
    (vehicle) =>
      vehicle.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vehicle.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vehicle.route.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vehicle.licensePlate.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddVehicle = (vehicleData: Omit<Vehicle, "id" | "lastUpdated">) => {
    const newVehicle: Vehicle = {
      ...vehicleData,
      id: `V${String(vehicles.length + 1).padStart(3, "0")}`,
      lastUpdated: new Date().toLocaleString(),
    }
    setVehicles([...vehicles, newVehicle])
    setIsAddDialogOpen(false)
  }

  const handleEditVehicle = (vehicleData: Omit<Vehicle, "id" | "lastUpdated">) => {
    if (!editingVehicle) return

    const updatedVehicle: Vehicle = {
      ...vehicleData,
      id: editingVehicle.id,
      lastUpdated: new Date().toLocaleString(),
    }

    setVehicles(vehicles.map((v) => (v.id === editingVehicle.id ? updatedVehicle : v)))
    setEditingVehicle(null)
  }

  const handleDeleteVehicle = (vehicleId: string) => {
    setVehicles(vehicles.filter((v) => v.id !== vehicleId))
  }

  const getStatusBadge = (status: Vehicle["status"]) => {
    const variants = {
      Active: "default",
      Inactive: "secondary",
      Maintenance: "destructive",
    } as const

    return <Badge variant={variants[status]}>{status}</Badge>
  }

  const getVehicleIcon = (type: Vehicle["type"]) => {
    return type === "Bus" ? <Bus className="h-4 w-4" /> : <Car className="h-4 w-4" />
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-balance">Vehicle Management</h1>
            <p className="text-muted-foreground text-pretty">Manage your fleet of buses and autos</p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Vehicle
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Add New Vehicle</DialogTitle>
                <DialogDescription>Add a new vehicle to your fleet</DialogDescription>
              </DialogHeader>
              <VehicleForm onSubmit={handleAddVehicle} />
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Vehicles</CardTitle>
              <Bus className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{vehicles.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active</CardTitle>
              <div className="h-2 w-2 bg-green-500 rounded-full" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{vehicles.filter((v) => v.status === "Active").length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Maintenance</CardTitle>
              <div className="h-2 w-2 bg-red-500 rounded-full" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{vehicles.filter((v) => v.status === "Maintenance").length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Inactive</CardTitle>
              <div className="h-2 w-2 bg-gray-500 rounded-full" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{vehicles.filter((v) => v.status === "Inactive").length}</div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Vehicle Fleet</CardTitle>
            <CardDescription>Manage and monitor all vehicles in your fleet</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2 mb-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search vehicles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>

            {/* Vehicles Table */}
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vehicle ID</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Route</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>License Plate</TableHead>
                    <TableHead>Last Updated</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredVehicles.map((vehicle) => (
                    <TableRow key={vehicle.id}>
                      <TableCell className="font-medium">{vehicle.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getVehicleIcon(vehicle.type)}
                          {vehicle.type}
                        </div>
                      </TableCell>
                      <TableCell>{vehicle.route}</TableCell>
                      <TableCell>{getStatusBadge(vehicle.status)}</TableCell>
                      <TableCell>{vehicle.licensePlate}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{vehicle.lastUpdated}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Dialog
                            open={editingVehicle?.id === vehicle.id}
                            onOpenChange={(open) => {
                              if (!open) setEditingVehicle(null)
                            }}
                          >
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm" onClick={() => setEditingVehicle(vehicle)}>
                                <Edit className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-md">
                              <DialogHeader>
                                <DialogTitle>Edit Vehicle</DialogTitle>
                                <DialogDescription>Update vehicle information</DialogDescription>
                              </DialogHeader>
                              <VehicleForm initialData={editingVehicle || undefined} onSubmit={handleEditVehicle} />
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
                                <AlertDialogTitle>Delete Vehicle</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete vehicle {vehicle.id}? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDeleteVehicle(vehicle.id)}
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

            {filteredVehicles.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">No vehicles found matching your search.</div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
