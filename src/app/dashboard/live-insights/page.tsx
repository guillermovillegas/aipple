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
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  Play,
  Pause,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  TrendingDown,
  Users,
  Brain,
  Eye,
  MessageSquare,
  Zap,
  Target
} from "lucide-react"

interface StudentInsight {
  id: string
  studentName: string
  engagement: number
  confusionLevel: number
  timestamp: number
  status: 'engaged' | 'neutral' | 'confused' | 'disengaged'
  insights: string[]
}

interface LiveMetrics {
  totalStudents: number
  averageEngagement: number
  confusionPoints: number
  activeDiscussions: number
}

export default function LiveInsightsPage() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [studentInsights, setStudentInsights] = useState<StudentInsight[]>([
    {
      id: "1",
      studentName: "Emma Johnson",
      engagement: 85,
      confusionLevel: 15,
      timestamp: 120,
      status: 'engaged',
      insights: ["Actively taking notes", "Participating in discussion"]
    },
    {
      id: "2",
      studentName: "Marcus Chen",
      engagement: 45,
      confusionLevel: 70,
      timestamp: 118,
      status: 'confused',
      insights: ["Frequent pausing", "Rewinding sections", "Low quiz scores"]
    },
    {
      id: "3",
      studentName: "Sophia Rodriguez",
      engagement: 92,
      confusionLevel: 8,
      timestamp: 122,
      status: 'engaged',
      insights: ["High participation", "Quick quiz responses", "Additional questions asked"]
    }
  ])

  const [liveMetrics, setLiveMetrics] = useState<LiveMetrics>({
    totalStudents: 28,
    averageEngagement: 73,
    confusionPoints: 5,
    activeDiscussions: 3
  })

  // Simulate real-time updates
  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      setCurrentTime(prev => prev + 1)

      // Simulate AI insights generation
      setStudentInsights(prev => prev.map(student => ({
        ...student,
        engagement: Math.max(0, Math.min(100, student.engagement + (Math.random() - 0.5) * 10)),
        confusionLevel: Math.max(0, Math.min(100, student.confusionLevel + (Math.random() - 0.5) * 8)),
        timestamp: currentTime
      })))

      setLiveMetrics(prev => ({
        ...prev,
        averageEngagement: Math.max(0, Math.min(100, prev.averageEngagement + (Math.random() - 0.5) * 5)),
        confusionPoints: Math.max(0, prev.confusionPoints + Math.floor(Math.random() * 3) - 1),
        activeDiscussions: Math.max(0, prev.activeDiscussions + Math.floor(Math.random() * 2) - 1)
      }))
    }, 2000)

    return () => clearInterval(interval)
  }, [isPlaying, currentTime])

  const getStatusColor = (status: StudentInsight['status']) => {
    switch (status) {
      case 'engaged': return 'bg-green-100 text-green-800'
      case 'neutral': return 'bg-yellow-100 text-yellow-800'
      case 'confused': return 'bg-orange-100 text-orange-800'
      case 'disengaged': return 'bg-red-100 text-red-800'
    }
  }

  const getEngagementIcon = (engagement: number) => {
    if (engagement >= 80) return <TrendingUp className="h-4 w-4 text-green-600" />
    if (engagement >= 60) return <TrendingUp className="h-4 w-4 text-yellow-600" />
    return <TrendingDown className="h-4 w-4 text-red-600" />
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
                  <BreadcrumbPage>Live AI Insights Dashboard</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
          {/* Video Control Panel */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Play className="h-5 w-5" />
                    Live Video Session: Algebra Fundamentals
                  </CardTitle>
                  <CardDescription>
                    Real-time AI analysis powered by Gemini Live API
                  </CardDescription>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Elapsed Time</p>
                    <p className="text-2xl font-bold">{Math.floor(currentTime / 60)}:{(currentTime % 60).toString().padStart(2, '0')}</p>
                  </div>
                  <Button
                    onClick={() => setIsPlaying(!isPlaying)}
                    size="lg"
                    variant={isPlaying ? "destructive" : "default"}
                  >
                    {isPlaying ? <Pause className="h-5 w-5 mr-2" /> : <Play className="h-5 w-5 mr-2" />}
                    {isPlaying ? "Pause Session" : "Start Live Analysis"}
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="bg-black rounded-lg h-64 flex items-center justify-center mb-4">
                <div className="text-white text-center">
                  <Play className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">Live Video Feed</p>
                  <p className="text-sm opacity-75">AI processing active</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Live Metrics Dashboard */}
          <div className="grid gap-6 md:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{liveMetrics.totalStudents}</div>
                <p className="text-xs text-muted-foreground">
                  All connected and active
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg. Engagement</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{liveMetrics.averageEngagement.toFixed(1)}%</div>
                <Progress value={liveMetrics.averageEngagement} className="mt-2" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Confusion Points</CardTitle>
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{liveMetrics.confusionPoints}</div>
                <p className="text-xs text-muted-foreground">
                  Detected this session
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Discussions</CardTitle>
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{liveMetrics.activeDiscussions}</div>
                <p className="text-xs text-muted-foreground">
                  Real-time interactions
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Student Insights Grid */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Real-Time Student Insights
              </CardTitle>
              <CardDescription>
                AI-powered analysis of individual student engagement and comprehension
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {studentInsights.map((student) => (
                  <Card key={student.id} className="border-2 hover:border-blue-300 transition-colors">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{student.studentName}</CardTitle>
                        <Badge className={getStatusColor(student.status)}>
                          {student.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Engagement</span>
                          {getEngagementIcon(student.engagement)}
                        </div>
                        <Progress value={student.engagement} className="h-2" />
                        <p className="text-xs text-muted-foreground">{student.engagement.toFixed(1)}%</p>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Confusion Level</span>
                          <span className="text-xs text-muted-foreground">{student.confusionLevel.toFixed(1)}%</span>
                        </div>
                        <Progress value={student.confusionLevel} className="h-2" />
                      </div>

                      <div className="space-y-2">
                        <p className="text-sm font-medium">AI Insights:</p>
                        <ul className="text-xs text-muted-foreground space-y-1">
                          {student.insights.map((insight, index) => (
                            <li key={index} className="flex items-center gap-1">
                              <CheckCircle className="h-3 w-3 text-green-600" />
                              {insight}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {student.confusionLevel > 50 && (
                        <Button size="sm" variant="outline" className="w-full border-orange-200 text-orange-700 hover:bg-orange-50">
                          <AlertTriangle className="h-4 w-4 mr-2" />
                          Provide Help
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* AI Recommendations Panel */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                AI Recommendations
              </CardTitle>
              <CardDescription>
                Real-time suggestions to improve student engagement and learning outcomes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border rounded-lg bg-blue-50 border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="h-5 w-5 text-blue-600" />
                    <p className="font-medium text-blue-900">Pause for Discussion</p>
                  </div>
                  <p className="text-sm text-blue-800">
                    5 students showing confusion around quadratic equations. Consider pausing to address this concept with a group discussion.
                  </p>
                  <Button size="sm" className="mt-2 bg-blue-600 hover:bg-blue-700">
                    Implement Suggestion
                  </Button>
                </div>

                <div className="p-4 border rounded-lg bg-green-50 border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <p className="font-medium text-green-900">High Engagement Detected</p>
                  </div>
                  <p className="text-sm text-green-800">
                    Students are highly engaged with the visual demonstrations. Consider adding more interactive elements in future lessons.
                  </p>
                </div>

                <div className="p-4 border rounded-lg bg-purple-50 border-purple-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Brain className="h-5 w-5 text-purple-600" />
                    <p className="font-medium text-purple-900">Adaptive Content Suggestion</p>
                  </div>
                  <p className="text-sm text-purple-800">
                    Based on current performance, suggest additional practice problems for students scoring below 70% on recent assessments.
                  </p>
                  <Button size="sm" className="mt-2 bg-purple-600 hover:bg-purple-700">
                    Generate Practice Problems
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
