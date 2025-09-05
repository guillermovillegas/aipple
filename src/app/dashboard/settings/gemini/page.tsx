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
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  Zap,
  Brain,
  Activity,
  Cpu,
  BarChart3,
  CheckCircle,
  Clock,
  TrendingUp,
  Settings,
  Play,
  Pause,
  RefreshCw,
  AlertTriangle,
  Star,
  ArrowRight
} from "lucide-react"

interface GeminiModel {
  id: string
  name: string
  version: string
  status: 'active' | 'training' | 'maintenance'
  capabilities: string[]
  performance: {
    accuracy: number
    speed: number
    efficiency: number
  }
  usage: {
    totalRequests: number
    successRate: number
    averageLatency: number
  }
  features: string[]
}

interface LiveMetrics {
  activeSessions: number
  totalRequests: number
  averageLatency: number
  errorRate: number
}

export default function GeminiStackPage() {
  const [selectedModel, setSelectedModel] = useState<string | null>(null)

  const [models] = useState<GeminiModel[]>([
    {
      id: 'gemini-2.5-flash',
      name: 'Gemini 2.5 Flash',
      version: '2.5.0',
      status: 'active',
      capabilities: [
        'Content Generation',
        'Question Answering',
        'Text Analysis',
        'Code Generation',
        'Multimodal Processing'
      ],
      performance: {
        accuracy: 94.2,
        speed: 95.8,
        efficiency: 89.1
      },
      usage: {
        totalRequests: 125000,
        successRate: 98.7,
        averageLatency: 0.8
      },
      features: [
        'Ultra-fast responses',
        'High accuracy',
        'Multilingual support',
        'Code understanding',
        'Creative content generation'
      ]
    },
    {
      id: 'gemini-live-api',
      name: 'Gemini Live API',
      version: '1.0.0',
      status: 'active',
      capabilities: [
        'Real-time Analysis',
        'Live Video Processing',
        'Streaming Responses',
        'Interactive Conversations',
        'Emotion Detection'
      ],
      performance: {
        accuracy: 91.5,
        speed: 98.2,
        efficiency: 92.3
      },
      usage: {
        totalRequests: 89000,
        successRate: 97.4,
        averageLatency: 0.3
      },
      features: [
        'Real-time processing',
        'Low latency responses',
        'Video analysis',
        'Emotion recognition',
        'Interactive features'
      ]
    },
    {
      id: 'gemini-1.5-pro',
      name: 'Gemini 1.5 Pro',
      version: '1.5.2',
      status: 'active',
      capabilities: [
        'Complex Reasoning',
        'Long Context Understanding',
        'Advanced Analytics',
        'Research Assistance',
        'Educational Content'
      ],
      performance: {
        accuracy: 96.1,
        speed: 87.3,
        efficiency: 85.6
      },
      usage: {
        totalRequests: 67000,
        successRate: 99.1,
        averageLatency: 2.1
      },
      features: [
        'Complex reasoning',
        'Long context windows',
        'Advanced analytics',
        'Research capabilities',
        'Educational focus'
      ]
    },
    {
      id: 'gemini-nano',
      name: 'Gemini Nano',
      version: '1.0.1',
      status: 'active',
      capabilities: [
        'Edge Computing',
        'Offline Processing',
        'Lightweight Tasks',
        'Quick Responses',
        'Mobile Optimization'
      ],
      performance: {
        accuracy: 88.9,
        speed: 99.5,
        efficiency: 97.2
      },
      usage: {
        totalRequests: 45000,
        successRate: 96.8,
        averageLatency: 0.1
      },
      features: [
        'Edge deployment',
        'Offline capabilities',
        'Battery efficient',
        'Quick responses',
        'Mobile optimized'
      ]
    }
  ])

  const [liveMetrics] = useState<LiveMetrics>({
    activeSessions: 247,
    totalRequests: 1250000,
    averageLatency: 0.45,
    errorRate: 0.3
  })

  const getStatusColor = (status: GeminiModel['status']) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'training': return 'bg-blue-100 text-blue-800'
      case 'maintenance': return 'bg-yellow-100 text-yellow-800'
    }
  }

  const getStatusIcon = (status: GeminiModel['status']) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4" />
      case 'training': return <RefreshCw className="w-4 h-4 animate-spin" />
      case 'maintenance': return <Settings className="w-4 h-4" />
    }
  }

  const getModelIcon = (modelId: string) => {
    switch (modelId) {
      case 'gemini-2.5-flash': return <Zap className="w-6 h-6" />
      case 'gemini-live-api': return <Activity className="w-6 h-6" />
      case 'gemini-1.5-pro': return <Brain className="w-6 h-6" />
      case 'gemini-nano': return <Cpu className="w-6 h-6" />
      default: return <Brain className="w-6 h-6" />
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
                  <BreadcrumbPage>Gemini AI Stack</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Gemini AI Stack</h1>
              <p className="text-gray-600">Google's most advanced AI models powering your educational platform</p>
            </div>
            <Button>
              <Settings className="w-4 h-4 mr-2" />
              Configure Models
            </Button>
          </div>

          {/* Quick Actions */}
          <div className="grid gap-4 md:grid-cols-4">
            <Link href="/dashboard/gemini/flash">
              <Card className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-blue-300">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Zap className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Gemini 2.5 Flash</h3>
                      <p className="text-sm text-gray-600">Ultra-fast responses</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/dashboard/gemini/live">
              <Card className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-green-300">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <Activity className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Gemini Live API</h3>
                      <p className="text-sm text-gray-600">Real-time processing</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/dashboard/gemini/pro">
              <Card className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-purple-300">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Brain className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Gemini 1.5 Pro</h3>
                      <p className="text-sm text-gray-600">Complex reasoning</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/dashboard/gemini/nano">
              <Card className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-orange-300">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Cpu className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Gemini Nano</h3>
                      <p className="text-sm text-gray-600">Edge computing</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>

          {/* Live Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Live System Metrics
              </CardTitle>
              <CardDescription>
                Real-time performance across all Gemini models
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {liveMetrics.activeSessions}
                  </div>
                  <p className="text-sm text-gray-600">Active Sessions</p>
                  <div className="w-full bg-blue-100 rounded-full h-2 mt-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    {(liveMetrics.totalRequests / 1000).toFixed(0)}K
                  </div>
                  <p className="text-sm text-gray-600">Total Requests</p>
                  <div className="w-full bg-green-100 rounded-full h-2 mt-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '90%' }}></div>
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">
                    {liveMetrics.averageLatency}s
                  </div>
                  <p className="text-sm text-gray-600">Avg. Latency</p>
                  <div className="w-full bg-purple-100 rounded-full h-2 mt-2">
                    <div className="bg-purple-600 h-2 rounded-full" style={{ width: '95%' }}></div>
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600 mb-2">
                    {liveMetrics.errorRate}%
                  </div>
                  <p className="text-sm text-gray-600">Error Rate</p>
                  <div className="w-full bg-red-100 rounded-full h-2 mt-2">
                    <div className="bg-red-600 h-2 rounded-full" style={{ width: '3%' }}></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Model Details */}
          <div className="grid gap-6 md:grid-cols-2">
            {models.map((model) => (
              <Card
                key={model.id}
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  selectedModel === model.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setSelectedModel(selectedModel === model.id ? null : model.id)}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg">
                        {getModelIcon(model.id)}
                      </div>
                      <div>
                        <CardTitle className="text-xl">{model.name}</CardTitle>
                        <CardDescription>v{model.version}</CardDescription>
                      </div>
                    </div>
                    <Badge className={getStatusColor(model.status)}>
                      {getStatusIcon(model.status)}
                      <span className="ml-1 capitalize">{model.status}</span>
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="space-y-4">
                    {/* Performance Metrics */}
                    <div>
                      <h4 className="font-semibold mb-3">Performance Metrics</h4>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">Accuracy</p>
                          <p className="text-lg font-bold">{model.performance.accuracy}%</p>
                          <Progress value={model.performance.accuracy} className="mt-1 h-2" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Speed</p>
                          <p className="text-lg font-bold">{model.performance.speed}%</p>
                          <Progress value={model.performance.speed} className="mt-1 h-2" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Efficiency</p>
                          <p className="text-lg font-bold">{model.performance.efficiency}%</p>
                          <Progress value={model.performance.efficiency} className="mt-1 h-2" />
                        </div>
                      </div>
                    </div>

                    {/* Usage Stats */}
                    <div>
                      <h4 className="font-semibold mb-3">Usage Statistics</h4>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <p className="text-2xl font-bold text-blue-600">
                            {(model.usage.totalRequests / 1000).toFixed(0)}K
                          </p>
                          <p className="text-xs text-gray-600">Requests</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-green-600">
                            {model.usage.successRate}%
                          </p>
                          <p className="text-xs text-gray-600">Success</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-purple-600">
                            {model.usage.averageLatency}s
                          </p>
                          <p className="text-xs text-gray-600">Latency</p>
                        </div>
                      </div>
                    </div>

                    {/* Capabilities */}
                    <div>
                      <h4 className="font-semibold mb-3">Key Capabilities</h4>
                      <div className="flex flex-wrap gap-2">
                        {model.capabilities.slice(0, 4).map((capability, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {capability}
                          </Badge>
                        ))}
                        {model.capabilities.length > 4 && (
                          <Badge variant="outline" className="text-xs">
                            +{model.capabilities.length - 4} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    {selectedModel === model.id && (
                      <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                        <h4 className="font-semibold mb-2">Features</h4>
                        <ul className="text-sm space-y-1">
                          {model.features.map((feature, index) => (
                            <li key={index} className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* System Health */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                System Health & Optimization
              </CardTitle>
              <CardDescription>
                AI-powered system monitoring and automatic optimization
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h4 className="font-semibold">All Systems</h4>
                  <p className="text-sm text-gray-600">Operational</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <RefreshCw className="w-8 h-8 text-blue-600 animate-spin" />
                  </div>
                  <h4 className="font-semibold">Auto-Optimization</h4>
                  <p className="text-sm text-gray-600">Active</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Star className="w-8 h-8 text-purple-600" />
                  </div>
                  <h4 className="font-semibold">Performance</h4>
                  <p className="text-sm text-gray-600">Excellent</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
