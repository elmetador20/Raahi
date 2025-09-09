"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { MessageSquare, Send, Clock, User, MapPin } from "lucide-react"

interface Suggestion {
  id: string
  routeId: string
  routeName: string
  userName: string
  userEmail: string
  message: string
  category: "improvement" | "complaint" | "new-route" | "timing"
  timestamp: Date
  status: "pending" | "reviewed" | "resolved"
}

const mockSuggestions: Suggestion[] = [
  {
    id: "1",
    routeId: "R001",
    routeName: "Connaught Place - ISBT",
    userName: "Rajesh Kumar",
    userEmail: "rajesh@email.com",
    message: "Please add more buses during morning rush hours. The wait time is too long.",
    category: "improvement",
    timestamp: new Date("2024-01-15T08:30:00"),
    status: "pending",
  },
  {
    id: "2",
    routeId: "R002",
    routeName: "Red Fort - India Gate",
    userName: "Priya Sharma",
    userEmail: "priya@email.com",
    message: "The bus stop near Red Fort needs better lighting and seating arrangements.",
    category: "improvement",
    timestamp: new Date("2024-01-14T16:45:00"),
    status: "reviewed",
  },
  {
    id: "3",
    routeId: "R003",
    routeName: "Karol Bagh - Lajpat Nagar",
    userName: "Amit Singh",
    userEmail: "amit@email.com",
    message: "Buses are frequently late on this route. Please improve punctuality.",
    category: "complaint",
    timestamp: new Date("2024-01-13T12:20:00"),
    status: "resolved",
  },
]

interface RouteSuggestionsProps {
  routeId?: string
  routeName?: string
}

export function RouteSuggestions({ routeId, routeName }: RouteSuggestionsProps) {
  const [suggestions, setSuggestions] = useState<Suggestion[]>(mockSuggestions)
  const [newSuggestion, setNewSuggestion] = useState({
    userName: "",
    userEmail: "",
    message: "",
    category: "improvement" as const,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const filteredSuggestions = routeId ? suggestions.filter((s) => s.routeId === routeId) : suggestions

  const handleSubmitSuggestion = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Mock submission
    const suggestion: Suggestion = {
      id: Date.now().toString(),
      routeId: routeId || "R001",
      routeName: routeName || "Selected Route",
      userName: newSuggestion.userName,
      userEmail: newSuggestion.userEmail,
      message: newSuggestion.message,
      category: newSuggestion.category,
      timestamp: new Date(),
      status: "pending",
    }

    setSuggestions((prev) => [suggestion, ...prev])
    setNewSuggestion({ userName: "", userEmail: "", message: "", category: "improvement" })
    setIsSubmitting(false)
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "improvement":
        return "bg-blue-100 text-blue-800"
      case "complaint":
        return "bg-red-100 text-red-800"
      case "new-route":
        return "bg-green-100 text-green-800"
      case "timing":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "reviewed":
        return "bg-blue-100 text-blue-800"
      case "resolved":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <MessageSquare className="h-4 w-4 mr-2" />
          Suggestions ({filteredSuggestions.length})
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Route Suggestions & Feedback</DialogTitle>
          <DialogDescription>
            {routeName ? `Suggestions for ${routeName}` : "All route suggestions and feedback"}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Submit New Suggestion */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Submit New Suggestion</CardTitle>
              <CardDescription>Help us improve our transit services</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmitSuggestion} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="userName">Your Name</Label>
                    <Input
                      id="userName"
                      value={newSuggestion.userName}
                      onChange={(e) => setNewSuggestion((prev) => ({ ...prev, userName: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="userEmail">Email</Label>
                    <Input
                      id="userEmail"
                      type="email"
                      value={newSuggestion.userEmail}
                      onChange={(e) => setNewSuggestion((prev) => ({ ...prev, userEmail: e.target.value }))}
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="category">Category</Label>
                  <select
                    id="category"
                    className="w-full p-2 border rounded-md"
                    value={newSuggestion.category}
                    onChange={(e) => setNewSuggestion((prev) => ({ ...prev, category: e.target.value as any }))}
                  >
                    <option value="improvement">Service Improvement</option>
                    <option value="complaint">Complaint</option>
                    <option value="new-route">New Route Request</option>
                    <option value="timing">Schedule/Timing</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="message">Your Suggestion</Label>
                  <Textarea
                    id="message"
                    placeholder="Please describe your suggestion or feedback..."
                    value={newSuggestion.message}
                    onChange={(e) => setNewSuggestion((prev) => ({ ...prev, message: e.target.value }))}
                    required
                    rows={3}
                  />
                </div>
                <Button type="submit" disabled={isSubmitting}>
                  <Send className="h-4 w-4 mr-2" />
                  {isSubmitting ? "Submitting..." : "Submit Suggestion"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Existing Suggestions */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Recent Suggestions</h3>
            {filteredSuggestions.length === 0 ? (
              <Card>
                <CardContent className="p-6 text-center text-muted-foreground">
                  No suggestions yet for this route.
                </CardContent>
              </Card>
            ) : (
              filteredSuggestions.map((suggestion) => (
                <Card key={suggestion.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">{suggestion.userName}</span>
                        <Badge variant="outline" className={getCategoryColor(suggestion.category)}>
                          {suggestion.category.replace("-", " ")}
                        </Badge>
                        <Badge variant="outline" className={getStatusColor(suggestion.status)}>
                          {suggestion.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {suggestion.timestamp.toLocaleDateString()}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mb-2 text-sm text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      <span>{suggestion.routeName}</span>
                    </div>
                    <p className="text-sm">{suggestion.message}</p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
