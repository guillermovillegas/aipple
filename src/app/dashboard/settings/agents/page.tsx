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
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  Bot,
  Brain,
  Sparkles,
  Zap,
  Users,
  BookOpen,
  Target,
  Activity,
  Settings,
  Play,
  Pause,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  Clock,
  MessageSquare
} from "lucide-react"

interface AIAgent {
  id: string
  name: string
  type: 'content_analysis' | 'personalization' | 'live_insights' | 'adaptive_learning' | 'voice_clone'
  status: 'active' | 'training' | 'inactive' | 'error'
  model: string
  lastUsed: string
  performance: number
  description: string
  capabilities: string[]
  usage: {
    totalRequests: number
    successRate: number
    averageResponseTime: number
  }
}

export default function AIAgentsPage() {
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null)

  const [agents] = useState<AIAgent[]>([
    {
      id: '1',
      name: 'Content Analysis Agent',
      type: 'content_analysis',
      status: 'active',
      model: 'Gemini 2.5 Flash',
      lastUsed: '2 minutes ago',
      performance: 94,
      description: 'Analyzes educational video content to extract learning objectives, key concepts, and difficulty levels.',
      capabilities: [
        'Video transcript analysis',
        'Learning objective extraction',
        'Difficulty assessment',
        'Confusion point detection',
        'Content optimization suggestions'
      ],
      usage: {
        totalRequests: 1247,
        successRate: 96.8,
        averageResponseTime: 1.2
      }
    },
    {
      id: '2',
      name: 'Personalization Agent',
      type: 'personalization',
      status: 'active',
      model: 'Gemini 2.5 Flash',
      lastUsed: '5 minutes ago',
      performance: 91,
      description: 'Creates personalized learning experiences based on individual student profiles and learning styles.',
      capabilities: [
        'Student profile analysis',
        'Learning style assessment',
        'Personalized content generation',
        'Adaptive recommendations',
        'Progress tracking'
      ],
      usage: {
        totalRequests: 892,
        successRate: 94.2,
        averageResponseTime: 1.8
      }
    },
    {
      id: '3',
      name: 'Live Insights Agent',
      type: 'live_insights',
      status: 'active',
      model: 'Gemini Live API',
      lastUsed: '1 minute ago',
      performance: 88,
      description: 'Provides real-time analysis of student engagement and comprehension during video playback.',
      capabilities: [
        'Real-time engagement monitoring',
        'Confusion detection',
        'Instant feedback generation',
        'Intervention recommendations',
        'Performance analytics'
      ],
      usage: {
        totalRequests: 2156,
        successRate: 92.1,
        averageResponseTime: 0.8
      }
    },
    {
      id: '4',
      name: 'Adaptive Learning Agent',
      type: 'adaptive_learning',
      status: 'active',
      model: 'Gemini 1.5 Pro',
      lastUsed: '8 minutes ago',
      performance: 89,
      description: 'Dynamically adjusts learning paths based on student performance and engagement patterns.',
      capabilities: [
        'Learning path optimization',
        'Difficulty adjustment',
        'Content sequencing',
        'Performance prediction',
        'Adaptive testing'
      ],
      usage: {
        totalRequests: 654,
        successRate: 93.7,
        averageResponseTime: 2.1
      }
    },
    {
      id: '5',
      name: 'Voice Cloning Agent',
      type: 'voice_clone',
      status: 'training',
      model: 'ElevenLabs API',
      lastUsed: '1 hour ago',
      performance: 76,
      description: 'Creates personalized voice clones for Virtual Avatar Educators.',
      capabilities: [
        'Voice sample analysis',
        'Voice cloning generation',
        'Audio quality optimization',
        'Multi-language support',
        'Voice customization'
      ],
      usage: {
        totalRequests: 89,
        successRate: 87.6,
        averageResponseTime: 45.0
      }
    }
  ])

  const getAgentIcon = (type: AIAgent['type']) => {
    switch (type) {
      case 'content_analysis': return <BookOpen className="w-6 h-6" />
      case 'personalization': return <Users className="w-6 h-6" />
      case 'live_insights': return <Activity className="w-6 h-6" />
      case 'adaptive_learning': return <Target className="w-6 h-6" />
      case 'voice_clone': return <MessageSquare className="w-6 h-6" />
      default: return <Bot className="w-6 h-6" />
    }
  }

  const getStatusColor = (status: AIAgent['status']) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'training': return 'bg-blue-100 text-blue-800'
      case 'inactive': return 'bg-gray-100 text-gray-800'
      case 'error': return 'bg-red-100 text-red-800'
    }
  }

  const getStatusIcon = (status: AIAgent['status']) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4" />
      case 'training': return <RefreshCw className="w-4 h-4 animate-spin" />
      case 'inactive': return <Pause className="w-4 h-4" />
      case 'error': return <AlertTriangle className="w-4 h-4" />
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
                  <BreadcrumbPage>AI Agents</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">AI Agents</h1>
              <p className="text-gray-600">Manage and monitor your AI-powered educational assistants</p>
            </div>
            <Button>
              <Bot className="w-4 h-4 mr-2" />
              Add New Agent
            </Button>
          </div>

          {/* Overview Stats */}
          <div className="grid gap-6 md:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Agents</CardTitle>
                <Bot className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{agents.length}</div>
                <p className="text-xs text-muted-foreground">
                  All systems operational
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Agents</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {agents.filter(a => a.status === 'active').length}
                </div>
                <p className="text-xs text-muted-foreground">
                  Currently processing requests
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg. Performance</CardTitle>
                <Zap className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {Math.round(agents.reduce((acc, a) => acc + a.performance, 0) / agents.length)}%
                </div>
                <Progress
                  value={agents.reduce((acc, a) => acc + a.performance, 0) / agents.length}
                  className="mt-2"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {agents.reduce((acc, a) => acc + a.usage.totalRequests, 0).toLocaleString()}
                </div>
                <p className="text-xs text-muted-foreground">
                  Processed this month
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Agents Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {agents.map((agent) => (
              <Card
                key={agent.id}
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  selectedAgent === agent.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setSelectedAgent(selectedAgent === agent.id ? null : agent.id)}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${
                        agent.status === 'active' ? 'bg-green-100' :
                        agent.status === 'training' ? 'bg-blue-100' :
                        agent.status === 'inactive' ? 'bg-gray-100' : 'bg-red-100'
                      }`}>
                        {getAgentIcon(agent.type)}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{agent.name}</CardTitle>
                        <CardDescription>{agent.model}</CardDescription>
                      </div>
                    </div>
                    <Badge className={getStatusColor(agent.status)}>
                      {getStatusIcon(agent.status)}
                      <span className="ml-1 capitalize">{agent.status}</span>
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">{agent.description}</p>

                  {/* Performance */}
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span>Performance</span>
                      <span className="font-medium">{agent.performance}%</span>
                    </div>
                    <Progress value={agent.performance} className="h-2" />
                  </div>

                  {/* Usage Stats */}
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-2xl font-bold text-blue-600">
                        {agent.usage.totalRequests}
                      </p>
                      <p className="text-xs text-gray-600">Requests</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-green-600">
                        {agent.usage.successRate}%
                      </p>
                      <p className="text-xs text-gray-600">Success</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-purple-600">
                        {agent.usage.averageResponseTime}s
                      </p>
                      <p className="text-xs text-gray-600">Response</p>
                    </div>
                  </div>

                  {/* Capabilities */}
                  <div className="mt-4">
                    <p className="text-sm font-medium mb-2">Capabilities:</p>
                    <div className="flex flex-wrap gap-1">
                      {agent.capabilities.slice(0, 3).map((capability, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {capability}
                        </Badge>
                      ))}
                      {agent.capabilities.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{agent.capabilities.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-4 pt-4 border-t">
                    <p className="text-sm text-gray-600">
                      <Clock className="w-4 h-4 inline mr-1" />
                      Last used: {agent.lastUsed}
                    </p>
                    <Button variant="outline" size="sm">
                      Configure
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Detailed Agent View */}
          {selectedAgent && (
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {getAgentIcon(agents.find(a => a.id === selectedAgent)?.type || 'content_analysis')}
                  {agents.find(a => a.id === selectedAgent)?.name}
                </CardTitle>
                <CardDescription>
                  Detailed configuration and performance metrics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <h4 className="font-semibold mb-3">Configuration</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Model:</span>
                        <span>{agents.find(a => a.id === selectedAgent)?.model}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <Badge className={getStatusColor(agents.find(a => a.id === selectedAgent)?.status || 'active')}>
                          {agents.find(a => a.id === selectedAgent)?.status}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Last Used:</span>
                        <span>{agents.find(a => a.id === selectedAgent)?.lastUsed}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Performance Metrics</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Success Rate:</span>
                        <span className="font-medium">
                          {agents.find(a => a.id === selectedAgent)?.usage.successRate}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Avg Response Time:</span>
                        <span className="font-medium">
                          {agents.find(a => a.id === selectedAgent)?.usage.averageResponseTime}s
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Requests:</span>
                        <span className="font-medium">
                          {agents.find(a => a.id === selectedAgent)?.usage.totalRequests.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="font-semibold mb-3">Capabilities</h4>
                  <div className="grid gap-2 md:grid-cols-2">
                    {agents.find(a => a.id === selectedAgent)?.capabilities.map((capability, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        {capability}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 mt-6">
                  <Button>
                    <Settings className="w-4 h-4 mr-2" />
                    Configure Agent
                  </Button>
                  <Button variant="outline">
                    <Activity className="w-4 h-4 mr-2" />
                    View Logs
                  </Button>
                  <Button variant="outline">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Retrain Model
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* System Health */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                System Health
              </CardTitle>
              <CardDescription>Real-time status of all AI agents and systems</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h4 className="font-semibold">All Systems</h4>
                  <p className="text-sm text-gray-600">Operational</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Zap className="w-8 h-8 text-blue-600" />
                  </div>
                  <h4 className="font-semibold">API Response</h4>
                  <p className="text-sm text-gray-600">&lt; 2s average</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Brain className="w-8 h-8 text-purple-600" />
                  </div>
                  <h4 className="font-semibold">AI Performance</h4>
                  <p className="text-sm text-gray-600">91% accuracy</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
