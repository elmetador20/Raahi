"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { UserForm } from "@/components/user-form"
import { Plus, Search, Edit, Trash2, Users, Shield, UserCheck } from "lucide-react"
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

export interface UserData {
  id: string
  name: string
  email: string
  role: "Admin" | "Operator" | "Supervisor"
  status: "Active" | "Inactive" | "Suspended"
  department: string
  lastLogin: string
  createdAt: string
}

// Mock user data
const initialUsers: UserData[] = [
  {
    id: "U001",
    name: "John Smith",
    email: "john.smith@transit.com",
    role: "Admin",
    status: "Active",
    department: "Operations",
    lastLogin: "2024-01-15 14:30",
    createdAt: "2023-06-15",
  },
  {
    id: "U002",
    name: "Sarah Johnson",
    email: "sarah.johnson@transit.com",
    role: "Supervisor",
    status: "Active",
    department: "Fleet Management",
    lastLogin: "2024-01-15 13:45",
    createdAt: "2023-08-22",
  },
  {
    id: "U003",
    name: "Mike Davis",
    email: "mike.davis@transit.com",
    role: "Operator",
    status: "Active",
    department: "Route Operations",
    lastLogin: "2024-01-15 12:20",
    createdAt: "2023-09-10",
  },
  {
    id: "U004",
    name: "Emily Chen",
    email: "emily.chen@transit.com",
    role: "Admin",
    status: "Active",
    department: "IT Systems",
    lastLogin: "2024-01-15 15:10",
    createdAt: "2023-05-03",
  },
  {
    id: "U005",
    name: "Robert Wilson",
    email: "robert.wilson@transit.com",
    role: "Operator",
    status: "Inactive",
    department: "Route Operations",
    lastLogin: "2024-01-10 09:15",
    createdAt: "2023-11-18",
  },
  {
    id: "U006",
    name: "Lisa Martinez",
    email: "lisa.martinez@transit.com",
    role: "Supervisor",
    status: "Active",
    department: "Customer Service",
    lastLogin: "2024-01-15 11:30",
    createdAt: "2023-07-12",
  },
  {
    id: "U007",
    name: "David Brown",
    email: "david.brown@transit.com",
    role: "Operator",
    status: "Suspended",
    department: "Route Operations",
    lastLogin: "2024-01-08 16:45",
    createdAt: "2023-10-25",
  },
]

export default function UsersPage() {
  const [users, setUsers] = useState<UserData[]>(initialUsers)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<UserData | null>(null)

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.department.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddUser = (userData: Omit<UserData, "id" | "lastLogin" | "createdAt">) => {
    const newUser: UserData = {
      ...userData,
      id: `U${String(users.length + 1).padStart(3, "0")}`,
      lastLogin: "Never",
      createdAt: new Date().toISOString().split("T")[0],
    }
    setUsers([...users, newUser])
    setIsAddDialogOpen(false)
  }

  const handleEditUser = (userData: Omit<UserData, "id" | "lastLogin" | "createdAt">) => {
    if (!editingUser) return

    const updatedUser: UserData = {
      ...userData,
      id: editingUser.id,
      lastLogin: editingUser.lastLogin,
      createdAt: editingUser.createdAt,
    }

    setUsers(users.map((u) => (u.id === editingUser.id ? updatedUser : u)))
    setEditingUser(null)
  }

  const handleDeleteUser = (userId: string) => {
    setUsers(users.filter((u) => u.id !== userId))
  }

  const getStatusBadge = (status: UserData["status"]) => {
    const variants = {
      Active: "default",
      Inactive: "secondary",
      Suspended: "destructive",
    } as const

    return <Badge variant={variants[status]}>{status}</Badge>
  }

  const getRoleBadge = (role: UserData["role"]) => {
    const colors = {
      Admin: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
      Supervisor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      Operator: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    }

    return <Badge className={colors[role]}>{role}</Badge>
  }

  const getRoleIcon = (role: UserData["role"]) => {
    const icons = {
      Admin: Shield,
      Supervisor: UserCheck,
      Operator: Users,
    }
    const Icon = icons[role]
    return <Icon className="h-4 w-4" />
  }

  const adminCount = users.filter((u) => u.role === "Admin").length
  const supervisorCount = users.filter((u) => u.role === "Supervisor").length
  const operatorCount = users.filter((u) => u.role === "Operator").length
  const activeCount = users.filter((u) => u.status === "Active").length

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-balance">User Management</h1>
            <p className="text-muted-foreground text-pretty">Manage system users and their permissions</p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add User
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Add New User</DialogTitle>
                <DialogDescription>Create a new user account</DialogDescription>
              </DialogHeader>
              <UserForm onSubmit={handleAddUser} />
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{users.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Users</CardTitle>
              <div className="h-2 w-2 bg-green-500 rounded-full" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeCount}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Administrators</CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{adminCount}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Operators</CardTitle>
              <UserCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{operatorCount + supervisorCount}</div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle>System Users</CardTitle>
            <CardDescription>Manage user accounts and access permissions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2 mb-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>

            {/* Users Table */}
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Login</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-primary-foreground">{user.name.charAt(0)}</span>
                          </div>
                          <span className="font-medium">{user.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getRoleIcon(user.role)}
                          {getRoleBadge(user.role)}
                        </div>
                      </TableCell>
                      <TableCell>{user.department}</TableCell>
                      <TableCell>{getStatusBadge(user.status)}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{user.lastLogin}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Dialog
                            open={editingUser?.id === user.id}
                            onOpenChange={(open) => {
                              if (!open) setEditingUser(null)
                            }}
                          >
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm" onClick={() => setEditingUser(user)}>
                                <Edit className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-md">
                              <DialogHeader>
                                <DialogTitle>Edit User</DialogTitle>
                                <DialogDescription>Update user information</DialogDescription>
                              </DialogHeader>
                              <UserForm initialData={editingUser || undefined} onSubmit={handleEditUser} />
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
                                <AlertDialogTitle>Delete User</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete user {user.name} ({user.email})? This action cannot be
                                  undone and will revoke all access permissions.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDeleteUser(user.id)}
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

            {filteredUsers.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">No users found matching your search.</div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
