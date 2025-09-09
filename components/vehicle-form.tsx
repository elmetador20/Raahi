"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Vehicle } from "@/app/vehicles/page"

interface VehicleFormProps {
  initialData?: Vehicle
  onSubmit: (data: Omit<Vehicle, "id" | "lastUpdated">) => void
}

export function VehicleForm({ initialData, onSubmit }: VehicleFormProps) {
  const [formData, setFormData] = useState({
    type: initialData?.type || ("Bus" as "Bus" | "Auto"),
    route: initialData?.route || "",
    status: initialData?.status || ("Active" as "Active" | "Inactive" | "Maintenance"),
    capacity: initialData?.capacity || 0,
    licensePlate: initialData?.licensePlate || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="type">Vehicle Type</Label>
        <Select
          value={formData.type}
          onValueChange={(value: "Bus" | "Auto") => setFormData({ ...formData, type: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select vehicle type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Bus">Bus</SelectItem>
            <SelectItem value="Auto">Auto</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="route">Route</Label>
        <Input
          id="route"
          placeholder="e.g., Route 15"
          value={formData.route}
          onChange={(e) => setFormData({ ...formData, route: e.target.value })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="licensePlate">License Plate</Label>
        <Input
          id="licensePlate"
          placeholder="e.g., TRN-001"
          value={formData.licensePlate}
          onChange={(e) => setFormData({ ...formData, licensePlate: e.target.value })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="capacity">Capacity</Label>
        <Input
          id="capacity"
          type="number"
          placeholder="e.g., 45"
          value={formData.capacity}
          onChange={(e) => setFormData({ ...formData, capacity: Number.parseInt(e.target.value) || 0 })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="status">Status</Label>
        <Select
          value={formData.status}
          onValueChange={(value: "Active" | "Inactive" | "Maintenance") => setFormData({ ...formData, status: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="Inactive">Inactive</SelectItem>
            <SelectItem value="Maintenance">Maintenance</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button type="submit" className="w-full">
        {initialData ? "Update Vehicle" : "Add Vehicle"}
      </Button>
    </form>
  )
}
