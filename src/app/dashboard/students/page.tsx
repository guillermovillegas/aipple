"use client"

import { useState } from "react"
import Link from "next/link"
import { AppSidebar } from "@/components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  Users,
  UserPlus,
  BookOpen,
  Target,
  TrendingUp,
  Calendar,
  Award,
  Clock,
  Search,
  Filter,
  Plus,
  GraduationCap,
  Activity,
  Star,
  AlertTriangle,
  CheckCircle,
  BarChart3
} from "lucide-react"

interface Student {
  id: string
  name: string
  grade: string
  avatar?: string
  email?: string
  progress: number
  engagement: number
  lastActive: string
  currentLesson: string
  achievements: number
  status: 'active' | 'inactive' | 'needs_attention'
}

interface Class {
  id: string
  name: string
  subject: string
  grade: string
  teacher: string
  studentCount: number
  averageProgress: number
  averageEngagement: number
  nextLesson: string
  schedule: string
}

export default function StudentsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGrade, setSelectedGrade] = useState('all')
  const [selectedView, setSelectedView] = useState<'overview' | 'students' | 'classes'>('overview')

  const [students] = useState<Student[]>([
    {
      id: '1',
      name: 'Emma Johnson',
      grade: '3rd Grade',
      progress: 85,
      engagement: 92,
      lastActive: '2 hours ago',
      currentLesson: 'Fraction Basics',
      achievements: 12,
      status: 'active'
    },
    {
      id: '2',
      name: 'Marcus Chen',
      grade: '4th Grade',
      progress: 72,
      engagement: 78,
      lastActive: '1 day ago',
      currentLesson: 'Photosynthesis',
      achievements: 8,
      status: 'active'
    },
    {
      id: '3',
      name: 'Sophia Rodriguez',
      grade: '3rd Grade',
      progress: 45,
      engagement: 52,
      lastActive: '3 days ago',
      currentLesson: 'Multiplication',
      achievements: 3,
      status: 'needs_attention'
    },
    {
      id: '4',
      name: 'Liam Thompson',
      grade: '4th Grade',
      progress: 91,
      engagement: 95,
      lastActive: '30 minutes ago',
      currentLesson: 'Cell Structure',
      achievements: 15,
      status: 'active'
    },
    {
      id: '5',
      name: 'Ava Williams',
      grade: '2nd Grade',
      progress: 38,
      engagement: 45,
      lastActive: '5 days ago',
      currentLesson: 'Place Value',
      achievements: 2,
      status: 'inactive'
    }
  ])

  const [classes] = useState<Class[]>([
    {
      id: '1',
      name: 'Mathematics 3A',
      subject: 'Mathematics',
      grade: '3rd Grade',
      teacher: 'Sarah Johnson',
      studentCount: 28,
      averageProgress: 73,
      averageEngagement: 82,
      nextLesson: 'Fractions with Pizza',
      schedule: 'Mon, Wed, Fri 9:00 AM'
    },
    {
      id: '2',
      name: 'Science 4B',
      subject: 'Science',
      grade: '4th Grade',
      teacher: 'Dr. Michael Chen',
      studentCount: 24,
      averageProgress: 79,
      averageEngagement: 88,
      nextLesson: 'Photosynthesis Process',
      schedule: 'Tue, Thu 10:30 AM'
    },
    {
      id: '3',
      name: 'Language Arts 2C',
      subject: 'Language Arts',
      grade: '2nd Grade',
      teacher: 'Emily Davis',
      studentCount: 22,
      averageProgress: 68,
      averageEngagement: 75,
      nextLesson: 'Reading Comprehension',
      schedule: 'Mon, Tue, Wed 1:00 PM'
    }
  ])

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesGrade = selectedGrade === 'all' || student.grade === selectedGrade
    return matchesSearch && matchesGrade
  })

  const getStatusColor = (status: Student['status']) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'inactive': return 'bg-gray-100 text-gray-800'
      case 'needs_attention': return 'bg-red-100 text-red-800'
    }
  }

  const getStatusIcon = (status: Student['status']) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4" />
      case 'inactive': return <Clock className="w-4 h-4" />
      case 'needs_attention': return <AlertTriangle className="w-4 h-4" />
    }
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbPage>Students & Classes</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Students & Classes</h1>
              <p className="text-gray-600">Manage students, classes, and track educational progress</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <UserPlus className="w-4 h-4 mr-2" />
                Add Student
              </Button>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create Class
              </Button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid gap-4 md:grid-cols-3">
            <Link href="/dashboard/students/classes">
              <Card className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-blue-300">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <GraduationCap className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Class Management</h3>
                      <p className="text-sm text-gray-600">Organize and manage classes</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/dashboard/students/progress">
              <Card className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-green-300">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <Target className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Student Progress</h3>
                      <p className="text-sm text-gray-600">Track individual progress</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/dashboard/students/insights">
              <Card className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-purple-300">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <BarChart3 className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Learning Insights</h3>
                      <p className="text-sm text-gray-600">AI-powered analytics</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>

          {/* Overview Stats */}
          <div className="grid gap-6 md:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{students.length}</div>
                <p className="text-xs text-muted-foreground">
                  Across all grades
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Classes</CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{classes.length}</div>
                <p className="text-xs text-muted-foreground">
                  Currently running
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg. Progress</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {Math.round(students.reduce((acc, s) => acc + s.progress, 0) / students.length)}%
                </div>
                <Progress
                  value={students.reduce((acc, s) => acc + s.progress, 0) / students.length}
                  className="mt-2"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Students Needing Help</CardTitle>
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {students.filter(s => s.status === 'needs_attention').length}
                </div>
                <p className="text-xs text-muted-foreground">
                  Require attention
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <div className="space-y-6">
            <div className="flex gap-2 border-b">
              <Button
                variant={selectedView === 'overview' ? 'default' : 'ghost'}
                onClick={() => setSelectedView('overview')}
              >
                Overview
              </Button>
              <Button
                variant={selectedView === 'students' ? 'default' : 'ghost'}
                onClick={() => setSelectedView('students')}
              >
                Students
              </Button>
              <Button
                variant={selectedView === 'classes' ? 'default' : 'ghost'}
                onClick={() => setSelectedView('classes')}
              >
                Classes
              </Button>
            </div>

            {selectedView === 'overview' && (
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Grade Distribution</CardTitle>
                    <CardDescription>Students by grade level</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span>2nd Grade</span>
                        <div className="flex items-center gap-2">
                          <Progress value={20} className="w-20 h-2" />
                          <span className="text-sm font-medium">1</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>3rd Grade</span>
                        <div className="flex items-center gap-2">
                          <Progress value={40} className="w-20 h-2" />
                          <span className="text-sm font-medium">2</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>4th Grade</span>
                        <div className="flex items-center gap-2">
                          <Progress value={40} className="w-20 h-2" />
                          <span className="text-sm font-medium">2</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>Latest student interactions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <Award className="w-4 h-4 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">Emma completed Fraction Quiz</p>
                          <p className="text-xs text-gray-600">2 hours ago</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <Activity className="w-4 h-4 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">Marcus started Photosynthesis lesson</p>
                          <p className="text-xs text-gray-600">4 hours ago</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                          <Star className="w-4 h-4 text-purple-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">Sophia earned Math Master badge</p>
                          <p className="text-xs text-gray-600">1 day ago</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {selectedView === 'students' && (
              <>
                {/* Search and Filters */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Search students..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <select
                    value={selectedGrade}
                    onChange={(e) => setSelectedGrade(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md text-sm"
                  >
                    <option value="all">All Grades</option>
                    <option value="2nd Grade">2nd Grade</option>
                    <option value="3rd Grade">3rd Grade</option>
                    <option value="4th Grade">4th Grade</option>
                  </select>
                </div>

                {/* Students Grid */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {filteredStudents.map((student) => (
                    <Card key={student.id} className="hover:shadow-lg transition-all">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                              {student.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                              <CardTitle className="text-lg">{student.name}</CardTitle>
                              <CardDescription>{student.grade}</CardDescription>
                            </div>
                          </div>
                          <Badge className={getStatusColor(student.status)}>
                            {getStatusIcon(student.status)}
                            <span className="ml-1 capitalize">{student.status.replace('_', ' ')}</span>
                          </Badge>
                        </div>
                      </CardHeader>

                      <CardContent>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm text-gray-600">Progress</p>
                              <p className="text-lg font-bold">{student.progress}%</p>
                              <Progress value={student.progress} className="mt-1 h-2" />
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">Engagement</p>
                              <p className="text-lg font-bold">{student.engagement}%</p>
                              <Progress value={student.engagement} className="mt-1 h-2" />
                            </div>
                          </div>

                          <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-600">Current Lesson:</span>
                            <span className="font-medium">{student.currentLesson}</span>
                          </div>

                          <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-600">Achievements:</span>
                            <span className="font-medium">{student.achievements}</span>
                          </div>

                          <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-600">Last Active:</span>
                            <span className="font-medium">{student.lastActive}</span>
                          </div>

                          <Button className="w-full" size="sm">
                            View Profile
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </>
            )}

            {selectedView === 'classes' && (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {classes.map((classItem) => (
                  <Card key={classItem.id} className="hover:shadow-lg transition-all">
                    <CardHeader>
                      <CardTitle className="text-xl">{classItem.name}</CardTitle>
                      <CardDescription>
                        {classItem.subject} • {classItem.grade}
                      </CardDescription>
                    </CardHeader>

                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Teacher:</span>
                          <span className="font-medium">{classItem.teacher}</span>
                        </div>

                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Students:</span>
                          <span className="font-medium">{classItem.studentCount}</span>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-gray-600">Avg. Progress</p>
                            <p className="text-lg font-bold">{classItem.averageProgress}%</p>
                            <Progress value={classItem.averageProgress} className="mt-1 h-2" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Avg. Engagement</p>
                            <p className="text-lg font-bold">{classItem.averageEngagement}%</p>
                            <Progress value={classItem.averageEngagement} className="mt-1 h-2" />
                          </div>
                        </div>

                        <div className="pt-2 border-t">
                          <p className="text-sm text-gray-600 mb-1">Next Lesson:</p>
                          <p className="font-medium">{classItem.nextLesson}</p>
                        </div>

                        <div className="pt-2 border-t">
                          <p className="text-sm text-gray-600 mb-1">Schedule:</p>
                          <p className="font-medium">{classItem.schedule}</p>
                        </div>

                        <Button className="w-full" size="sm">
                          Manage Class
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* AI Insights */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                AI-Powered Insights
              </CardTitle>
              <CardDescription>
                Automated recommendations based on student performance data
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="p-4 border border-blue-200 rounded-lg bg-blue-50">
                  <h4 className="font-semibold text-blue-900 mb-2">Focus on Engagement</h4>
                  <p className="text-blue-800 text-sm mb-3">
                    3rd grade math class showing lower engagement. Consider interactive activities.
                  </p>
                  <Button size="sm" variant="outline">
                    View Details
                  </Button>
                </div>

                <div className="p-4 border border-green-200 rounded-lg bg-green-50">
                  <h4 className="font-semibold text-green-900 mb-2">Success Pattern</h4>
                  <p className="text-green-800 text-sm mb-3">
                    Visual learning methods working well for 4th grade science students.
                  </p>
                  <Button size="sm" variant="outline">
                    Apply to Others
                  </Button>
                </div>

                <div className="p-4 border border-orange-200 rounded-lg bg-orange-50">
                  <h4 className="font-semibold text-orange-900 mb-2">Personalized Support</h4>
                  <p className="text-orange-800 text-sm mb-3">
                    2 students need additional help with multiplication concepts.
                  </p>
                  <Button size="sm" variant="outline">
                    Create Intervention
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
