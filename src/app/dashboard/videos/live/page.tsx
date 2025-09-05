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
  Square,
  Zap,
  Brain,
  Users,
  AlertTriangle,
  CheckCircle,
  Activity,
  MessageSquare,
  Target,
  Clock,
  TrendingUp,
  Eye,
  Volume2
} from "lucide-react"

interface LiveMetrics {
  timestamp: number
  engagement: number
  confusion: number
  attention: number
  participation: number
}

interface RealTimeInsight {
  id: string
  timestamp: number
  type: 'engagement' | 'confusion' | 'participation' | 'understanding'
  severity: 'low' | 'medium' | 'high'
  message: string
  suggestion?: string
}

export default function LiveVideoAnalysisPage() {
  const [isLive, setIsLive] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(1800) // 30 minutes
  const [liveMetrics, setLiveMetrics] = useState<LiveMetrics>({
    timestamp: 0,
    engagement: 75,
    confusion: 25,
    attention: 80,
    participation: 60
  })
  const [insights, setInsights] = useState<RealTimeInsight[]>([])
  const [sessionStats, setSessionStats] = useState({
    totalStudents: 28,
    activeStudents: 24,
    questionsAsked: 12,
    interventions: 3
  })

  // Simulate live data updates
  useEffect(() => {
    if (!isLive) return

    const interval = setInterval(() => {
      setCurrentTime(prev => prev + 1)

      // Simulate changing metrics
      setLiveMetrics(prev => ({
        timestamp: Date.now(),
        engagement: Math.max(0, Math.min(100, prev.engagement + (Math.random() - 0.5) * 10)),
        confusion: Math.max(0, Math.min(100, prev.confusion + (Math.random() - 0.5) * 8)),
        attention: Math.max(0, Math.min(100, prev.attention + (Math.random() - 0.5) * 6)),
        participation: Math.max(0, Math.min(100, prev.participation + (Math.random() - 0.5) * 12))
      }))

      // Generate random insights
      if (Math.random() < 0.1) { // 10% chance per second
        const newInsight: RealTimeInsight = {
          id: Date.now().toString(),
          timestamp: Date.now(),
          type: ['engagement', 'confusion', 'participation', 'understanding'][Math.floor(Math.random() * 4)] as any,
          severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)] as any,
          message: generateInsightMessage(),
          suggestion: Math.random() > 0.5 ? generateSuggestion() : undefined
        }
        setInsights(prev => [newInsight, ...prev.slice(0, 9)]) // Keep last 10 insights
      }

      // Update session stats occasionally
      if (Math.random() < 0.05) {
        setSessionStats(prev => ({
          ...prev,
          questionsAsked: prev.questionsAsked + (Math.random() > 0.7 ? 1 : 0),
          interventions: prev.interventions + (Math.random() > 0.8 ? 1 : 0)
        }))
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [isLive])

  const generateInsightMessage = () => {
    const messages = [
      "Student engagement dropping in back row",
      "Multiple students showing confusion at current topic",
      "High participation detected - good momentum",
      "Several students have stopped taking notes",
      "Good understanding shown in recent responses",
      "Attention levels fluctuating - consider a break",
      "Strong engagement with visual demonstration",
      "Confusion spike detected - pause for clarification"
    ]
    return messages[Math.floor(Math.random() * messages.length)]
  }

  const generateSuggestion = () => {
    const suggestions = [
      "Pause and ask for questions",
      "Show a quick demonstration",
      "Break into smaller groups for discussion",
      "Provide additional examples",
      "Check understanding with a quick poll",
      "Review key concepts from earlier",
      "Use a different explanation method"
    ]
    return suggestions[Math.floor(Math.random() * suggestions.length)]
  }

  const startLiveAnalysis = () => {
    setIsLive(true)
    setCurrentTime(0)
    setInsights([])
  }

  const pauseLiveAnalysis = () => {
    setIsLive(false)
  }

  const stopLiveAnalysis = () => {
    setIsLive(false)
    setCurrentTime(0)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const getSeverityColor = (severity: RealTimeInsight['severity']) => {
    switch (severity) {
      case 'low': return 'bg-blue-100 text-blue-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'high': return 'bg-red-100 text-red-800'
    }
  }

  const getTypeIcon = (type: RealTimeInsight['type']) => {
    switch (type) {
      case 'engagement': return <Activity className="w-4 h-4" />
      case 'confusion': return <AlertTriangle className="w-4 h-4" />
      case 'participation': return <Users className="w-4 h-4" />
      case 'understanding': return <Brain className="w-4 h-4" />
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
                  <BreadcrumbPage>Live Video Analysis</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
          {/* Control Panel */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-blue-600" />
                    Live Session: Mathematics Fundamentals
                  </CardTitle>
                  <CardDescription>
                    Real-time AI analysis of student engagement and comprehension
                  </CardDescription>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Session Time</p>
                    <p className="text-2xl font-bold">{formatTime(currentTime)}</p>
                  </div>
                  <div className="flex gap-2">
                    {!isLive ? (
                      <Button onClick={startLiveAnalysis}>
                        <Play className="w-4 h-4 mr-2" />
                        Start Analysis
                      </Button>
                    ) : (
                      <>
                        <Button onClick={pauseLiveAnalysis} variant="outline">
                          <Pause className="w-4 h-4 mr-2" />
                          Pause
                        </Button>
                        <Button onClick={stopLiveAnalysis} variant="destructive">
                          <Square className="w-4 h-4 mr-2" />
                          Stop
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {isLive && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                  <div className="flex items-center gap-2 text-red-800">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="font-medium">LIVE ANALYSIS ACTIVE</span>
                  </div>
                  <p className="text-red-700 text-sm mt-1">
                    AI is monitoring student engagement and generating real-time insights
                  </p>
                </div>
              )}

              {/* Video Placeholder */}
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg h-64 flex items-center justify-center mb-4">
                <div className="text-center">
                  <Play className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                  <p className="text-lg font-semibold text-gray-900">Live Video Feed</p>
                  <p className="text-gray-600">AI analysis overlay active</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Real-time Metrics Dashboard */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Engagement</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{liveMetrics.engagement.toFixed(1)}%</div>
                <Progress value={liveMetrics.engagement} className="mt-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  <TrendingUp className="w-3 h-3 inline mr-1" />
                  Class average
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Confusion Level</CardTitle>
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{liveMetrics.confusion.toFixed(1)}%</div>
                <Progress value={liveMetrics.confusion} className="mt-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  Students needing help
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Attention</CardTitle>
                <Eye className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{liveMetrics.attention.toFixed(1)}%</div>
                <Progress value={liveMetrics.attention} className="mt-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  Focus maintained
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Participation</CardTitle>
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{liveMetrics.participation.toFixed(1)}%</div>
                <Progress value={liveMetrics.participation} className="mt-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  Active engagement
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Session Overview */}
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Class Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Total Students:</span>
                  <span className="font-semibold">{sessionStats.totalStudents}</span>
                </div>
                <div className="flex justify-between">
                  <span>Active Now:</span>
                  <span className="font-semibold text-green-600">{sessionStats.activeStudents}</span>
                </div>
                <div className="flex justify-between">
                  <span>Questions Asked:</span>
                  <span className="font-semibold">{sessionStats.questionsAsked}</span>
                </div>
                <div className="flex justify-between">
                  <span>AI Interventions:</span>
                  <span className="font-semibold">{sessionStats.interventions}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full" size="sm">
                  <Target className="w-4 h-4 mr-2" />
                  Send Quick Poll
                </Button>
                <Button variant="outline" className="w-full" size="sm">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Ask for Questions
                </Button>
                <Button variant="outline" className="w-full" size="sm">
                  <Users className="w-4 h-4 mr-2" />
                  Group Discussion
                </Button>
                <Button variant="outline" className="w-full" size="sm">
                  <Clock className="w-4 h-4 mr-2" />
                  Take Break
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">AI Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="font-medium text-blue-900">Engagement High</p>
                    <p className="text-blue-700">Consider increasing pace or adding challenge</p>
                  </div>
                  <div className="p-3 bg-yellow-50 rounded-lg">
                    <p className="font-medium text-yellow-900">Some Confusion</p>
                    <p className="text-yellow-700">Pause for clarification questions</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Real-time Insights Feed */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5" />
                Live AI Insights
              </CardTitle>
              <CardDescription>
                Real-time analysis and recommendations from AI monitoring
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {insights.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Brain className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Start the live analysis to see AI insights</p>
                  </div>
                ) : (
                  insights.map((insight) => (
                    <div key={insight.id} className="flex items-start gap-4 p-4 border rounded-lg">
                      <div className={`p-2 rounded-lg ${
                        insight.type === 'engagement' ? 'bg-blue-100' :
                        insight.type === 'confusion' ? 'bg-red-100' :
                        insight.type === 'participation' ? 'bg-green-100' : 'bg-purple-100'
                      }`}>
                        {getTypeIcon(insight.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge className={getSeverityColor(insight.severity)}>
                            {insight.severity}
                          </Badge>
                          <span className="text-xs text-gray-500">
                            {new Date(insight.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                        <p className="font-medium mb-1">{insight.message}</p>
                        {insight.suggestion && (
                          <p className="text-sm text-gray-600 mb-2">
                            💡 {insight.suggestion}
                          </p>
                        )}
                        <Button size="sm" variant="outline">
                          Take Action
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
