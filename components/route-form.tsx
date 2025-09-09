"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { RouteData } from "@/app/routes/page"

interface RouteFormProps {
  initialData?: RouteData
  onSubmit: (data: Omit<RouteData, "id" | "lastUpdated">) => void
}

export function RouteForm({ initialData, onSubmit }: RouteFormProps) {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    start: initialData?.start || "",
    end: initialData?.end || "",
    distance: initialData?.distance || 0,
    estimatedTime: initialData?.estimatedTime || 0,
    numberOfVehicles: initialData?.numberOfVehicles || 0,
    status: initialData?.status || ("Active" as "Active" | "Inactive" | "Under Maintenance"),
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Route Name</Label>
        <Input
          id="name"
          placeholder="e.g., Route 15"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="start">Start Location</Label>
        <Input
          id="start"
          placeholder="e.g., Central Station"
          value={formData.start}
          onChange={(e) => setFormData({ ...formData, start: e.target.value })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="end">End Location</Label>
        <Input
          id="end"
          placeholder="e.g., Airport Terminal"
          value={formData.end}
          onChange={(e) => setFormData({ ...formData, end: e.target.value })}
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="distance">Distance (km)</Label>
          <Input
            id="distance"
            type="number"
            step="0.1"
            placeholder="25.5"
            value={formData.distance}
            onChange={(e) => setFormData({ ...formData, distance: Number.parseFloat(e.target.value) || 0 })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="estimatedTime">Est. Time (min)</Label>
          <Input
            id="estimatedTime"
            type="number"
            placeholder="45"
            value={formData.estimatedTime}
            onChange={(e) => setFormData({ ...formData, estimatedTime: Number.parseInt(e.target.value) || 0 })}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="numberOfVehicles">Number of Vehicles</Label>
        <Input
          id="numberOfVehicles"
          type="number"
          placeholder="8"
          value={formData.numberOfVehicles}
          onChange={(e) => setFormData({ ...formData, numberOfVehicles: Number.parseInt(e.target.value) || 0 })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="status">Status</Label>
        <Select
          value={formData.status}
          onValueChange={(value: "Active" | "Inactive" | "Under Maintenance") =>
            setFormData({ ...formData, status: value })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="Inactive">Inactive</SelectItem>
            <SelectItem value="Under Maintenance">Under Maintenance</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button type="submit" className="w-full">
        {initialData ? "Update Route" : "Add Route"}
      </Button>
    </form>
  )
}
