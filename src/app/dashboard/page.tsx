"use client"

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
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  Brain,
  Sparkles,
  Users,
  Video,
  Zap,
  TrendingUp,
  Play,
  BarChart3,
  BookOpen,
  Target,
  Lightbulb,
  Award
} from "lucide-react"

export default function DashboardPage() {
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
                  <BreadcrumbPage>AI Learning Companion Dashboard</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
          {/* Hero Section */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
            <div className="flex items-center gap-4 mb-4">
              <Brain className="h-12 w-12" />
              <div>
                <h1 className="text-3xl font-bold">AI Learning Companion</h1>
                <p className="text-blue-100">Revolutionary AI-Powered Education Platform</p>
              </div>
            </div>
            <p className="text-lg mb-6 max-w-2xl">
              Transform video-based learning with live AI insights, personalized content generation,
              and adaptive learning paths powered by Google Gemini 2.5 Flash and Supabase.
            </p>
            <div className="flex gap-4">
              <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-blue-50">
                <Play className="h-5 w-5 mr-2" />
                Start Live Demo
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                <Video className="h-5 w-5 mr-2" />
                Process Video
              </Button>
            </div>
          </div>

          {/* Key Features Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-2 border-blue-200 hover:border-blue-300 transition-colors">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Zap className="h-6 w-6 text-blue-600" />
                  <CardTitle>Live AI Insights</CardTitle>
                </div>
                <CardDescription>
                  Real-time analysis of student engagement and comprehension during video playback
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="secondary" className="bg-green-100 text-green-800">Active</Badge>
                  <span className="text-sm text-muted-foreground">Gemini Live API</span>
                </div>
                <Button className="w-full">View Live Insights</Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-purple-200 hover:border-purple-300 transition-colors">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-purple-600" />
                  <CardTitle>Personalized Content</CardTitle>
                </div>
                <CardDescription>
                  AI-generated study materials, quizzes, and learning paths tailored to each student
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="secondary" className="bg-purple-100 text-purple-800">AI-Powered</Badge>
                  <span className="text-sm text-muted-foreground">Gemini 2.5 Flash</span>
                </div>
                <Button className="w-full">Generate Content</Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-green-200 hover:border-green-300 transition-colors">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Target className="h-6 w-6 text-green-600" />
                  <CardTitle>Adaptive Learning</CardTitle>
                </div>
                <CardDescription>
                  Dynamic learning paths that adjust based on student performance and engagement
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="secondary" className="bg-green-100 text-green-800">Adaptive</Badge>
                  <span className="text-sm text-muted-foreground">Real-time Adjustment</span>
                </div>
                <Button className="w-full">Create Learning Path</Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-orange-200 hover:border-orange-300 transition-colors">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Users className="h-6 w-6 text-orange-600" />
                  <CardTitle>Student Analytics</CardTitle>
                </div>
                <CardDescription>
                  Comprehensive insights into student progress, engagement patterns, and learning outcomes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="secondary" className="bg-orange-100 text-orange-800">Analytics</Badge>
                  <span className="text-sm text-muted-foreground">Supabase Powered</span>
                </div>
                <Button className="w-full">View Analytics</Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-red-200 hover:border-red-300 transition-colors">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-6 w-6 text-red-600" />
                  <CardTitle>Multi-Language Support</CardTitle>
                </div>
                <CardDescription>
                  Automatic caption translation and content localization for diverse student populations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="secondary" className="bg-red-100 text-red-800">50+ Languages</Badge>
                  <span className="text-sm text-muted-foreground">Gemini AI</span>
                </div>
                <Button className="w-full">Translate Content</Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-indigo-200 hover:border-indigo-300 transition-colors">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Award className="h-6 w-6 text-indigo-600" />
                  <CardTitle>AI Teaching Assistant</CardTitle>
                </div>
                <CardDescription>
                  Intelligent agent that helps educators identify confusion points and optimize content
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="secondary" className="bg-indigo-100 text-indigo-800">Assistant</Badge>
                  <span className="text-sm text-muted-foreground">Always Learning</span>
                </div>
                <Button className="w-full">Get AI Help</Button>
              </CardContent>
            </Card>
          </div>

          {/* Stats Section */}
          <div className="grid gap-6 md:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Students</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,247</div>
                <p className="text-xs text-muted-foreground">
                  +12% from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Videos Processed</CardTitle>
                <Video className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3,429</div>
                <p className="text-xs text-muted-foreground">
                  +8% from last week
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">AI Insights Generated</CardTitle>
                <Lightbulb className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">15,632</div>
                <p className="text-xs text-muted-foreground">
                  +23% from yesterday
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg. Engagement</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">89.2%</div>
                <p className="text-xs text-muted-foreground">
                  +2.1% from last week
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Recent AI Activity
              </CardTitle>
              <CardDescription>
                Latest insights and content generated by the AI Learning Companion
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 border rounded-lg">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <Brain className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Generated personalized quiz for Algebra 101</p>
                    <p className="text-sm text-muted-foreground">Student: Emma Johnson • 2 minutes ago</p>
                  </div>
                  <Badge variant="secondary">Success</Badge>
                </div>

                <div className="flex items-center gap-4 p-4 border rounded-lg">
                  <div className="bg-green-100 p-2 rounded-full">
                    <Target className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Detected confusion point in Chemistry video</p>
                    <p className="text-sm text-muted-foreground">Video: Chemical Reactions • 5 minutes ago</p>
                  </div>
                  <Badge variant="secondary">Alert</Badge>
                </div>

                <div className="flex items-center gap-4 p-4 border rounded-lg">
                  <div className="bg-purple-100 p-2 rounded-full">
                    <Sparkles className="h-4 w-4 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Created adaptive learning path for struggling students</p>
                    <p className="text-sm text-muted-foreground">Class: 10th Grade Math • 8 minutes ago</p>
                  </div>
                  <Badge variant="secondary">Adaptive</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
