"use client"

import { useState, useEffect } from "react"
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  BookOpen,
  Target,
  Clock,
  Award,
  AlertTriangle,
  CheckCircle,
  Activity,
  PieChart,
  LineChart,
  Calendar,
  Download,
  Filter,
  Search
} from "lucide-react"

interface StudentData {
  id: string
  name: string
  grade: string
  subject: string
  progress: number
  engagement: number
  quizScore: number
  timeSpent: number
  lastActive: string
  status: 'excellent' | 'good' | 'needs_attention' | 'struggling'
}

interface AnalyticsMetrics {
  totalStudents: number
  averageProgress: number
  averageEngagement: number
  averageQuizScore: number
  totalTimeSpent: number
  studentsNeedingHelp: number
  topPerformers: number
  recentActivity: number
}

export default function StudentAnalyticsPage() {
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedTimeframe, setSelectedTimeframe] = useState('week')
  const [selectedSubject, setSelectedSubject] = useState('all')

  // Mock data - in real app, this would come from Supabase
  const [students] = useState<StudentData[]>([
    {
      id: '1',
      name: 'Emma Johnson',
      grade: '3rd Grade',
      subject: 'Mathematics',
      progress: 85,
      engagement: 92,
      quizScore: 88,
      timeSpent: 45,
      lastActive: '2 hours ago',
      status: 'excellent'
    },
    {
      id: '2',
      name: 'Marcus Chen',
      grade: '4th Grade',
      subject: 'Science',
      progress: 72,
      engagement: 78,
      quizScore: 75,
      timeSpent: 32,
      lastActive: '1 day ago',
      status: 'good'
    },
    {
      id: '3',
      name: 'Sophia Rodriguez',
      grade: '3rd Grade',
      subject: 'Mathematics',
      progress: 45,
      engagement: 52,
      quizScore: 48,
      timeSpent: 18,
      lastActive: '3 days ago',
      status: 'needs_attention'
    },
    {
      id: '4',
      name: 'Liam Thompson',
      grade: '4th Grade',
      subject: 'Science',
      progress: 91,
      engagement: 95,
      quizScore: 93,
      timeSpent: 52,
      lastActive: '30 minutes ago',
      status: 'excellent'
    },
    {
      id: '5',
      name: 'Ava Williams',
      grade: '3rd Grade',
      subject: 'Mathematics',
      progress: 38,
      engagement: 45,
      quizScore: 42,
      timeSpent: 15,
      lastActive: '5 days ago',
      status: 'struggling'
    }
  ])

  const [metrics] = useState<AnalyticsMetrics>({
    totalStudents: 1247,
    averageProgress: 73.2,
    averageEngagement: 78.5,
    averageQuizScore: 75.8,
    totalTimeSpent: 45230,
    studentsNeedingHelp: 89,
    topPerformers: 234,
    recentActivity: 45
  })

  const getStatusColor = (status: StudentData['status']) => {
    switch (status) {
      case 'excellent': return 'bg-green-100 text-green-800'
      case 'good': return 'bg-blue-100 text-blue-800'
      case 'needs_attention': return 'bg-yellow-100 text-yellow-800'
      case 'struggling': return 'bg-red-100 text-red-800'
    }
  }

  const getStatusIcon = (status: StudentData['status']) => {
    switch (status) {
      case 'excellent': return <Award className="w-4 h-4" />
      case 'good': return <CheckCircle className="w-4 h-4" />
      case 'needs_attention': return <AlertTriangle className="w-4 h-4" />
      case 'struggling': return <AlertTriangle className="w-4 h-4" />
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
                  <BreadcrumbPage>Student Analytics</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
          {/* Header with Filters */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Student Analytics</h1>
              <p className="text-gray-600">Comprehensive insights into student performance and engagement</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          {/* Key Metrics Cards */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metrics.totalStudents.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">
                  <TrendingUp className="w-3 h-3 inline mr-1" />
                  +12% from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Average Progress</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metrics.averageProgress}%</div>
                <Progress value={metrics.averageProgress} className="mt-2" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg. Engagement</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metrics.averageEngagement}%</div>
                <p className="text-xs text-muted-foreground">
                  <TrendingUp className="w-3 h-3 inline mr-1" />
                  +5.2% from last week
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Students Needing Help</CardTitle>
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metrics.studentsNeedingHelp}</div>
                <p className="text-xs text-muted-foreground">
                  <TrendingDown className="w-3 h-3 inline mr-1" />
                  -8% from last week
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Main Analytics Content */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="students">Students</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="insights">Insights</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5" />
                      Progress Distribution
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between text-sm">
                        <span>Excellent (90-100%)</span>
                        <span className="font-medium">234 students</span>
                      </div>
                      <Progress value={75} className="h-2" />

                      <div className="flex justify-between text-sm">
                        <span>Good (70-89%)</span>
                        <span className="font-medium">456 students</span>
                      </div>
                      <Progress value={60} className="h-2" />

                      <div className="flex justify-between text-sm">
                        <span>Needs Attention (50-69%)</span>
                        <span className="font-medium">312 students</span>
                      </div>
                      <Progress value={40} className="h-2" />

                      <div className="flex justify-between text-sm">
                        <span>Struggling (0-49%)</span>
                        <span className="font-medium">89 students</span>
                      </div>
                      <Progress value={15} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <PieChart className="w-5 h-5" />
                      Engagement Levels
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span className="text-sm">High Engagement</span>
                        </div>
                        <span className="font-medium">68%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                          <span className="text-sm">Medium Engagement</span>
                        </div>
                        <span className="font-medium">24%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                          <span className="text-sm">Low Engagement</span>
                        </div>
                        <span className="font-medium">8%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Weekly Trends
                  </CardTitle>
                  <CardDescription>Student performance and engagement over the past week</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <LineChart className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                      <p className="text-gray-600">Interactive Chart</p>
                      <p className="text-sm text-gray-500">Weekly performance trends visualization</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="students" className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Student Performance Details</h3>
                <Button variant="outline" size="sm">
                  <Search className="w-4 h-4 mr-2" />
                  Search Students
                </Button>
              </div>

              <div className="space-y-4">
                {students.map((student) => (
                  <Card key={student.id}>
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                            {student.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <h4 className="font-semibold">{student.name}</h4>
                            <p className="text-sm text-gray-600">{student.grade} • {student.subject}</p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(student.status)}>
                          {getStatusIcon(student.status)}
                          <span className="ml-1 capitalize">{student.status.replace('_', ' ')}</span>
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">Progress</p>
                          <p className="font-semibold">{student.progress}%</p>
                          <Progress value={student.progress} className="mt-1 h-2" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Engagement</p>
                          <p className="font-semibold">{student.engagement}%</p>
                          <Progress value={student.engagement} className="mt-1 h-2" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Quiz Score</p>
                          <p className="font-semibold">{student.quizScore}%</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Time Spent</p>
                          <p className="font-semibold">{student.timeSpent} min</p>
                        </div>
                      </div>

                      <div className="flex justify-between items-center mt-4 pt-4 border-t">
                        <p className="text-sm text-gray-600">Last active: {student.lastActive}</p>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="performance" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Subject Performance</CardTitle>
                    <CardDescription>Average scores by subject</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span>Mathematics</span>
                        <div className="flex items-center gap-2">
                          <Progress value={78} className="w-20 h-2" />
                          <span className="text-sm font-medium">78%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Science</span>
                        <div className="flex items-center gap-2">
                          <Progress value={82} className="w-20 h-2" />
                          <span className="text-sm font-medium">82%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Language Arts</span>
                        <div className="flex items-center gap-2">
                          <Progress value={75} className="w-20 h-2" />
                          <span className="text-sm font-medium">75%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Social Studies</span>
                        <div className="flex items-center gap-2">
                          <Progress value={79} className="w-20 h-2" />
                          <span className="text-sm font-medium">79%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Grade Level Performance</CardTitle>
                    <CardDescription>Performance by grade level</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span>3rd Grade</span>
                        <div className="flex items-center gap-2">
                          <Progress value={76} className="w-20 h-2" />
                          <span className="text-sm font-medium">76%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>4th Grade</span>
                        <div className="flex items-center gap-2">
                          <Progress value={81} className="w-20 h-2" />
                          <span className="text-sm font-medium">81%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>5th Grade</span>
                        <div className="flex items-center gap-2">
                          <Progress value={79} className="w-20 h-2" />
                          <span className="text-sm font-medium">79%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="insights" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-orange-600" />
                      Students Needing Attention
                    </CardTitle>
                    <CardDescription>Students who may benefit from additional support</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-3 border border-orange-200 rounded-lg bg-orange-50">
                        <p className="font-medium text-orange-900">Emma Johnson</p>
                        <p className="text-sm text-orange-700">Struggling with fraction concepts</p>
                        <Button size="sm" variant="outline" className="mt-2">
                          Provide Support
                        </Button>
                      </div>
                      <div className="p-3 border border-orange-200 rounded-lg bg-orange-50">
                        <p className="font-medium text-orange-900">Marcus Chen</p>
                        <p className="text-sm text-orange-700">Low engagement in science videos</p>
                        <Button size="sm" variant="outline" className="mt-2">
                          Send Reminder
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-green-600" />
                      Top Performers
                    </CardTitle>
                    <CardDescription>Students excelling in their studies</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-3 border border-green-200 rounded-lg bg-green-50">
                        <p className="font-medium text-green-900">Sophia Rodriguez</p>
                        <p className="text-sm text-green-700">100% quiz scores this week</p>
                        <Badge variant="secondary" className="mt-1">Star Student</Badge>
                      </div>
                      <div className="p-3 border border-green-200 rounded-lg bg-green-50">
                        <p className="font-medium text-green-900">Liam Thompson</p>
                        <p className="text-sm text-green-700">Completed advanced challenges</p>
                        <Badge variant="secondary" className="mt-1">Advanced Learner</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>AI Recommendations</CardTitle>
                  <CardDescription>Automated insights from the AI Learning Companion</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 border border-blue-200 rounded-lg bg-blue-50">
                      <div className="flex items-center gap-2 mb-2">
                        <Target className="w-5 h-5 text-blue-600" />
                        <h4 className="font-medium text-blue-900">Adaptive Learning Path</h4>
                      </div>
                      <p className="text-blue-800">Consider creating adaptive learning paths for students struggling with fractions. The AI detected 23 students who would benefit from additional visual aids.</p>
                      <Button size="sm" className="mt-2" variant="outline">
                        Create Learning Path
                      </Button>
                    </div>

                    <div className="p-4 border border-purple-200 rounded-lg bg-purple-50">
                      <div className="flex items-center gap-2 mb-2">
                        <BookOpen className="w-5 h-5 text-purple-600" />
                        <h4 className="font-medium text-purple-900">Content Optimization</h4>
                      </div>
                      <p className="text-purple-800">Science videos showing 15% lower engagement than math content. Consider adding more interactive elements to science lessons.</p>
                      <Button size="sm" className="mt-2" variant="outline">
                        Review Content
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
