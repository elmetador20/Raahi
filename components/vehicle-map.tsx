"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { RefreshCw, Navigation, MapPin, Route } from "lucide-react"
import { neon } from "@neondatabase/serverless"
import "leaflet/dist/leaflet.css"

const sql = neon(process.env.NEXT_PUBLIC_DATABASE_URL!)

const delhiRoutePolylines = [
  {
    routeId: 1,
    routeName: "DTC-001: CP - ISBT",
    color: "#1e40af",
    coordinates: [
      [28.6315, 77.2167],
      [28.6329, 77.2194],
      [28.6356, 77.2239],
      [28.6389, 77.2294],
      [28.6421, 77.2331],
      [28.6456, 77.2289],
      [28.6667, 77.231],
    ],
  },
  {
    routeId: 2,
    routeName: "DTC-002: Red Fort - India Gate",
    color: "#f97316",
    coordinates: [
      [28.6562, 77.241],
      [28.6519, 77.2315],
      [28.6289, 77.2065],
      [28.6315, 77.2167],
      [28.6139, 77.209],
      [28.6129, 77.2295],
    ],
  },
  {
    routeId: 3,
    routeName: "DTC-003: Dwarka - Nehru Place",
    color: "#059669",
    coordinates: [
      [28.5521, 77.059],
      [28.5689, 77.1025],
      [28.5956, 77.1502],
      [28.6139, 77.209],
      [28.5494, 77.25],
    ],
  },
  {
    routeId: 4,
    routeName: "DTC-004: Rohini - Lajpat Nagar",
    color: "#dc2626",
    coordinates: [
      [28.7041, 77.1025],
      [28.6667, 77.231],
      [28.6315, 77.2167],
      [28.5678, 77.2431],
    ],
  },
  {
    routeId: 5,
    routeName: "DTC-005: Gurgaon - CP",
    color: "#7c3aed",
    coordinates: [
      [28.4595, 77.0266],
      [28.4817, 77.0873],
      [28.5245, 77.1855],
      [28.6315, 77.2167],
    ],
  },
]

export function VehicleMap() {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstance = useRef<any>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [vehicles, setVehicles] = useState<any[]>([])
  const [routes, setRoutes] = useState<any[]>([])
  const [showRoutes, setShowRoutes] = useState(true)

  // Fetch vehicles + routes (runs once)
  useEffect(() => {
    const fetchData = async () => {
      try {
        const vehicleData = await sql`
          SELECT v.*, r.route_name, r.route_number, r.start_location, r.end_location
          FROM vehicles v
          LEFT JOIN routes r ON v.route_id = r.id
          WHERE v.current_lat IS NOT NULL AND v.current_lng IS NOT NULL
          ORDER BY v.last_updated DESC
        `
        const routeData = await sql`
          SELECT * FROM routes 
          WHERE polyline_coordinates IS NOT NULL
          ORDER BY route_number
        `
        setVehicles(vehicleData)
        setRoutes(routeData)
      } catch (error) {
        console.error("Error fetching data:", error)
        setVehicles([
          {
            id: 1,
            vehicle_number: "DL-1PC-1234",
            vehicle_type: "bus",
            route_name: "Connaught Place - ISBT Kashmere Gate",
            driver_name: "Rajesh Kumar",
            current_lat: 28.6315,
            current_lng: 77.2167,
            status: "active",
            capacity: 45,
            last_updated: new Date(),
          },
        ])
      }
    }
    fetchData()
  }, [])

  // Initialize map ONCE
  useEffect(() => {
    if (typeof window === "undefined" || !mapRef.current) return

    import("leaflet").then((L) => {
      if (mapInstance.current) return // already initialized

      const map = L.map(mapRef.current as HTMLElement, {
        center: [28.6139, 77.209],
        zoom: 11,
        zoomControl: true,
        preferCanvas: true,
      })

      const streetLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
      })
      const satelliteLayer = L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        { attribution: "© Esri" },
      )

      streetLayer.addTo(map)
      L.control.layers({ Street: streetLayer, Satellite: satelliteLayer }).addTo(map)

      mapInstance.current = { map, L }
    })

    return () => {
      if (mapInstance.current?.map) {
        mapInstance.current.map.remove()
        mapInstance.current = null
      }
    }
  }, [])

  // Update markers + routes when data changes
  useEffect(() => {
    if (!mapInstance.current) return
    const { map, L } = mapInstance.current

    // Clear existing layers (except base tiles)
    map.eachLayer((layer: any) => {
      if (!layer._url) {
        map.removeLayer(layer)
      }
    })

    // Routes
    if (showRoutes) {
      delhiRoutePolylines.forEach((route) => {
        const polyline = L.polyline(route.coordinates, {
          color: route.color,
          weight: 4,
          opacity: 0.8,
          dashArray: "10, 5",
        }).addTo(map)

        polyline.bindPopup(`<strong>${route.routeName}</strong>`)
        L.marker(route.coordinates[0]).addTo(map).bindPopup("Start")
        L.marker(route.coordinates[route.coordinates.length - 1]).addTo(map).bindPopup("End")
      })
    }

    // Vehicles
    vehicles.forEach((vehicle) => {
      const icon = L.divIcon({
        html: `<div style="background:#1e40af;color:white;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;">🚌</div>`,
        className: "",
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      })
      L.marker([vehicle.current_lat, vehicle.current_lng], { icon }).addTo(map).bindPopup(vehicle.vehicle_number)
    })
  }, [vehicles, showRoutes])

  const handleRefresh = async () => {
    setIsLoading(true)
    try {
      const updatedVehicles = await sql`
        UPDATE vehicles 
        SET 
          current_lat = current_lat + (RANDOM() - 0.5) * 0.001,
          current_lng = current_lng + (RANDOM() - 0.5) * 0.001,
          last_updated = NOW()
        WHERE status = 'active' AND current_lat IS NOT NULL
        RETURNING *
      `
      setVehicles(updatedVehicles)
    } catch (error) {
      console.error("Error refreshing data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Navigation className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">Live Vehicle Tracking - Delhi NCR</span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="showRoutes"
              checked={showRoutes}
              onChange={(e) => setShowRoutes(e.target.checked)}
              className="rounded"
            />
            <label htmlFor="showRoutes" className="text-sm text-muted-foreground cursor-pointer">
              Show Routes
            </label>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isLoading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>
      </div>

      <div ref={mapRef} className="w-full h-[600px] rounded-xl border bg-muted shadow-lg" />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="p-4 border rounded-lg bg-card">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <span className="text-sm font-medium">Active Buses</span>
          </div>
          <p className="text-2xl font-bold text-primary mt-1">
            {vehicles.filter((v) => v.vehicle_type === "bus" && v.status === "active").length}
          </p>
        </div>
        <div className="p-4 border rounded-lg bg-card">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-secondary rounded-full"></div>
            <span className="text-sm font-medium">Active Autos</span>
          </div>
          <p className="text-2xl font-bold text-secondary mt-1">
            {vehicles.filter((v) => v.vehicle_type === "auto" && v.status === "active").length}
          </p>
        </div>
        <div className="p-4 border rounded-lg bg-card">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-destructive rounded-full"></div>
            <span className="text-sm font-medium">Maintenance</span>
          </div>
          <p className="text-2xl font-bold text-destructive mt-1">
            {vehicles.filter((v) => v.status === "maintenance").length}
          </p>
        </div>
        <div className="p-4 border rounded-lg bg-card">
          <div className="flex items-center gap-2">
            <Route className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Active Routes</span>
          </div>
          <p className="text-2xl font-bold text-foreground mt-1">{delhiRoutePolylines.length}</p>
        </div>
      </div>
    </div>
  )
}
