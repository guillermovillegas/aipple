"use client"

import { useState } from "react"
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
import { Input } from "@/components/ui/input"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  Users,
  TrendingUp,
  TrendingDown,
  Target,
  Clock,
  Award,
  AlertTriangle,
  CheckCircle,
  Activity,
  Brain,
  BookOpen,
  Search,
  Filter,
  Eye,
  MessageSquare,
  Zap,
  BarChart3
} from "lucide-react"

interface StudentProgress {
  id: string
  name: string
  grade: string
  avatar?: string
  overallProgress: number
  engagement: number
  timeSpent: number
  lessonsCompleted: number
  totalLessons: number
  quizScores: number[]
  averageQuizScore: number
  lastActive: string
  currentLesson: string
  strengths: string[]
  weaknesses: string[]
  aiInsights: string[]
  weeklyProgress: { week: string; progress: number; engagement: number }[]
  status: 'excellent' | 'good' | 'needs_attention' | 'struggling'
}

export default function StudentProgressPage() {
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedView, setSelectedView] = useState<'overview' | 'individual'>('overview')

  const [students] = useState<StudentProgress[]>([
    {
      id: '1',
      name: 'Emma Johnson',
      grade: '3rd Grade',
      overallProgress: 85,
      engagement: 92,
      timeSpent: 1240, // minutes
      lessonsCompleted: 17,
      totalLessons: 20,
      quizScores: [88, 92, 85, 90, 87],
      averageQuizScore: 88.4,
      lastActive: '2 hours ago',
      currentLesson: 'Fraction Basics - Advanced',
      strengths: ['Visual Learning', 'Problem Solving', 'Persistence'],
      weaknesses: ['Time Management', 'Written Explanations'],
      aiInsights: [
        'Shows excellent understanding of visual concepts',
        'Benefits from step-by-step guidance',
        'Responds well to encouragement'
      ],
      weeklyProgress: [
        { week: 'Week 1', progress: 20, engagement: 75 },
        { week: 'Week 2', progress: 45, engagement: 82 },
        { week: 'Week 3', progress: 65, engagement: 88 },
        { week: 'Week 4', progress: 85, engagement: 92 }
      ],
      status: 'excellent'
    },
    {
      id: '2',
      name: 'Marcus Chen',
      grade: '4th Grade',
      overallProgress: 72,
      engagement: 78,
      timeSpent: 980,
      lessonsCompleted: 14,
      totalLessons: 20,
      quizScores: [75, 78, 72, 80, 74],
      averageQuizScore: 75.8,
      lastActive: '1 day ago',
      currentLesson: 'Photosynthesis Process',
      strengths: ['Logical Thinking', 'Science Concepts'],
      weaknesses: ['Reading Comprehension', 'Attention Span'],
      aiInsights: [
        'Excels in hands-on activities',
        'Needs frequent breaks for optimal focus',
        'Benefits from real-world examples'
      ],
      weeklyProgress: [
        { week: 'Week 1', progress: 15, engagement: 70 },
        { week: 'Week 2', progress: 35, engagement: 75 },
        { week: 'Week 3', progress: 55, engagement: 76 },
        { week: 'Week 4', progress: 72, engagement: 78 }
      ],
      status: 'good'
    },
    {
      id: '3',
      name: 'Sophia Rodriguez',
      grade: '3rd Grade',
      overallProgress: 45,
      engagement: 52,
      timeSpent: 620,
      lessonsCompleted: 9,
      totalLessons: 20,
      quizScores: [48, 52, 45, 50, 44],
      averageQuizScore: 47.8,
      lastActive: '3 days ago',
      currentLesson: 'Basic Multiplication',
      strengths: ['Creativity', 'Artistic Skills'],
      weaknesses: ['Math Concepts', 'Focus', 'Confidence'],
      aiInsights: [
        'Responds well to visual and artistic approaches',
        'Needs confidence building and encouragement',
        'Benefits from smaller learning chunks'
      ],
      weeklyProgress: [
        { week: 'Week 1', progress: 10, engagement: 45 },
        { week: 'Week 2', progress: 25, engagement: 48 },
        { week: 'Week 3', progress: 35, engagement: 50 },
        { week: 'Week 4', progress: 45, engagement: 52 }
      ],
      status: 'needs_attention'
    }
  ])

  const getStatusColor = (status: StudentProgress['status']) => {
    switch (status) {
      case 'excellent': return 'bg-green-100 text-green-800'
      case 'good': return 'bg-blue-100 text-blue-800'
      case 'needs_attention': return 'bg-yellow-100 text-yellow-800'
      case 'struggling': return 'bg-red-100 text-red-800'
    }
  }

  const getStatusIcon = (status: StudentProgress['status']) => {
    switch (status) {
      case 'excellent': return <Award className="w-4 h-4" />
      case 'good': return <CheckCircle className="w-4 h-4" />
      case 'needs_attention': return <AlertTriangle className="w-4 h-4" />
      case 'struggling': return <AlertTriangle className="w-4 h-4" />
    }
  }

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const selectedStudentData = selectedStudent 
    ? students.find(s => s.id === selectedStudent)
    : null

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
                  <BreadcrumbPage>Student Progress</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Student Progress Dashboard</h1>
              <p className="text-gray-600">Track individual student engagement, learning outcomes, and AI-powered insights</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Filter Students
              </Button>
              <Button>
                <BarChart3 className="w-4 h-4 mr-2" />
                Generate Report
              </Button>
            </div>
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
                  Active learners
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg. Progress</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {Math.round(students.reduce((acc, s) => acc + s.overallProgress, 0) / students.length)}%
                </div>
                <Progress
                  value={students.reduce((acc, s) => acc + s.overallProgress, 0) / students.length}
                  className="mt-2"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg. Engagement</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {Math.round(students.reduce((acc, s) => acc + s.engagement, 0) / students.length)}%
                </div>
                <p className="text-xs text-muted-foreground">
                  <TrendingUp className="w-3 h-3 inline mr-1" />
                  +5% from last week
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Need Attention</CardTitle>
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {students.filter(s => s.status === 'needs_attention' || s.status === 'struggling').length}
                </div>
                <p className="text-xs text-muted-foreground">
                  Students requiring support
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <Tabs value={selectedView} onValueChange={(value) => setSelectedView(value as any)} className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="overview">Class Overview</TabsTrigger>
              <TabsTrigger value="individual">Individual Progress</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Search */}
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search students..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Students Grid */}
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredStudents.map((student) => (
                  <Card 
                    key={student.id} 
                    className="cursor-pointer hover:shadow-lg transition-all"
                    onClick={() => {
                      setSelectedStudent(student.id)
                      setSelectedView('individual')
                    }}
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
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
                            <p className="text-2xl font-bold">{student.overallProgress}%</p>
                            <Progress value={student.overallProgress} className="mt-1 h-2" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Engagement</p>
                            <p className="text-2xl font-bold">{student.engagement}%</p>
                            <Progress value={student.engagement} className="mt-1 h-2" />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Lessons:</span>
                            <span className="font-medium">{student.lessonsCompleted}/{student.totalLessons}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Avg. Quiz Score:</span>
                            <span className="font-medium">{student.averageQuizScore.toFixed(1)}%</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Time Spent:</span>
                            <span className="font-medium">{Math.round(student.timeSpent / 60)}h</span>
                          </div>
                        </div>

                        <div className="pt-2 border-t">
                          <p className="text-sm text-gray-600 mb-1">Current Lesson:</p>
                          <p className="font-medium text-sm">{student.currentLesson}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="individual" className="space-y-6">
              {!selectedStudentData ? (
                <Card>
                  <CardContent className="pt-12 pb-12 text-center">
                    <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a Student</h3>
                    <p className="text-gray-600 mb-4">
                      Choose a student from the overview to see detailed progress information
                    </p>
                    <Button onClick={() => setSelectedView('overview')}>
                      View Class Overview
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <>
                  {/* Student Header */}
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                            {selectedStudentData.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <h2 className="text-2xl font-bold">{selectedStudentData.name}</h2>
                            <p className="text-gray-600">{selectedStudentData.grade} • Last active: {selectedStudentData.lastActive}</p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(selectedStudentData.status)} size="lg">
                          {getStatusIcon(selectedStudentData.status)}
                          <span className="ml-1 capitalize">{selectedStudentData.status.replace('_', ' ')}</span>
                        </Badge>
                      </div>
                    </CardHeader>
                  </Card>

                  {/* Detailed Metrics */}
                  <div className="grid gap-6 md:grid-cols-3">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Target className="w-5 h-5" />
                          Overall Progress
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold mb-2">{selectedStudentData.overallProgress}%</div>
                        <Progress value={selectedStudentData.overallProgress} className="mb-2" />
                        <p className="text-sm text-gray-600">
                          {selectedStudentData.lessonsCompleted} of {selectedStudentData.totalLessons} lessons completed
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Activity className="w-5 h-5" />
                          Engagement Level
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold mb-2">{selectedStudentData.engagement}%</div>
                        <Progress value={selectedStudentData.engagement} className="mb-2" />
                        <p className="text-sm text-gray-600">
                          {Math.round(selectedStudentData.timeSpent / 60)} hours total time spent
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Award className="w-5 h-5" />
                          Quiz Performance
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold mb-2">{selectedStudentData.averageQuizScore.toFixed(1)}%</div>
                        <div className="flex gap-1 mb-2">
                          {selectedStudentData.quizScores.map((score, index) => (
                            <div key={index} className="flex-1 bg-gray-200 rounded">
                              <div 
                                className="bg-blue-500 rounded h-2"
                                style={{ width: `${score}%` }}
                              />
                            </div>
                          ))}
                        </div>
                        <p className="text-sm text-gray-600">Last 5 quiz scores</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Weekly Progress Chart */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Weekly Progress Trend</CardTitle>
                      <CardDescription>Progress and engagement over the past 4 weeks</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {selectedStudentData.weeklyProgress.map((week, index) => (
                          <div key={index} className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="font-medium">{week.week}</span>
                              <span>Progress: {week.progress}% | Engagement: {week.engagement}%</span>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <Progress value={week.progress} className="h-2" />
                              </div>
                              <div>
                                <Progress value={week.engagement} className="h-2" />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* AI Insights & Recommendations */}
                  <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Brain className="w-5 h-5" />
                          AI Learning Insights
                        </CardTitle>
                        <CardDescription>AI-powered analysis of learning patterns</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {selectedStudentData.aiInsights.map((insight, index) => (
                            <div key={index} className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                              <div className="flex items-start gap-2">
                                <Zap className="w-4 h-4 text-blue-600 mt-0.5" />
                                <p className="text-sm text-blue-800">{insight}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Strengths & Areas for Growth</CardTitle>
                        <CardDescription>Identified learning characteristics</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-medium text-green-800 mb-2">Strengths</h4>
                            <div className="flex flex-wrap gap-2">
                              {selectedStudentData.strengths.map((strength, index) => (
                                <Badge key={index} className="bg-green-100 text-green-800">
                                  <CheckCircle className="w-3 h-3 mr-1" />
                                  {strength}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-medium text-orange-800 mb-2">Areas for Growth</h4>
                            <div className="flex flex-wrap gap-2">
                              {selectedStudentData.weaknesses.map((weakness, index) => (
                                <Badge key={index} className="bg-orange-100 text-orange-800">
                                  <AlertTriangle className="w-3 h-3 mr-1" />
                                  {weakness}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <Button>
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Contact Student
                    </Button>
                    <Button variant="outline">
                      <BookOpen className="w-4 h-4 mr-2" />
                      Assign Additional Resources
                    </Button>
                    <Button variant="outline">
                      <Users className="w-4 h-4 mr-2" />
                      Schedule Parent Conference
                    </Button>
                    <Button variant="outline" onClick={() => setSelectedView('overview')}>
                      Back to Overview
                    </Button>
                  </div>
                </>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
