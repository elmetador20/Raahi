"use client"

import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { TripRecord } from "@/app/reports/page"

interface TripHistoryTableProps {
  trips: TripRecord[]
}

export function TripHistoryTable({ trips }: TripHistoryTableProps) {
  const getStatusBadge = (status: TripRecord["status"]) => {
    const variants = {
      Completed: "default",
      "In Progress": "secondary",
      Cancelled: "destructive",
      Delayed: "outline",
    } as const

    return <Badge variant={variants[status]}>{status}</Badge>
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Trip ID</TableHead>
            <TableHead>Vehicle</TableHead>
            <TableHead>Route</TableHead>
            <TableHead>Start Time</TableHead>
            <TableHead>Duration</TableHead>
            <TableHead>Distance</TableHead>
            <TableHead>Passengers</TableHead>
            <TableHead>Driver</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {trips.map((trip) => (
            <TableRow key={trip.id}>
              <TableCell className="font-medium">{trip.id}</TableCell>
              <TableCell>{trip.vehicleId}</TableCell>
              <TableCell>{trip.routeName}</TableCell>
              <TableCell className="text-sm">{trip.startTime}</TableCell>
              <TableCell>{trip.duration > 0 ? `${trip.duration} min` : "N/A"}</TableCell>
              <TableCell>{trip.distance > 0 ? `${trip.distance} km` : "N/A"}</TableCell>
              <TableCell>{trip.passengers}</TableCell>
              <TableCell>{trip.driverName}</TableCell>
              <TableCell>{getStatusBadge(trip.status)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {trips.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">No trips found matching your criteria.</div>
      )}
    </div>
  )
}
