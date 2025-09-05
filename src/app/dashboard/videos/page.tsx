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
  Video,
  Upload,
  Play,
  FileText,
  Settings,
  CheckCircle,
  AlertTriangle,
  Clock,
  Users,
  BarChart3,
  Zap,
  Search,
  Filter,
  Download,
  Share,
  Edit
} from "lucide-react"

interface VideoFile {
  id: string
  title: string
  duration: string
  size: string
  status: 'uploaded' | 'processing' | 'ready' | 'error'
  progress: number
  thumbnail?: string
  uploadDate: string
  processedDate?: string
  aiInsights: string[]
}

export default function VideosPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')

  const [videos] = useState<VideoFile[]>([
    {
      id: '1',
      title: 'Introduction to Fractions - Part 1',
      duration: '12:34',
      size: '245 MB',
      status: 'ready',
      progress: 100,
      uploadDate: '2024-12-08',
      processedDate: '2024-12-08',
      aiInsights: [
        'Learning objectives identified',
        'Interactive quiz generated',
        'Confusion points detected',
        'Accessibility captions added'
      ]
    },
    {
      id: '2',
      title: 'Photosynthesis Explained',
      duration: '18:45',
      size: '312 MB',
      status: 'processing',
      progress: 75,
      uploadDate: '2024-12-09',
      aiInsights: [
        'Content analysis in progress',
        'Transcript generation started'
      ]
    },
    {
      id: '3',
      title: 'Algebra Basics - Variables',
      duration: '15:22',
      size: '198 MB',
      status: 'ready',
      progress: 100,
      uploadDate: '2024-12-07',
      processedDate: '2024-12-07',
      aiInsights: [
        'Advanced content detected',
        'Study guide created',
        'Practice problems generated'
      ]
    },
    {
      id: '4',
      title: 'Cell Structure and Function',
      duration: '22:10',
      size: '456 MB',
      status: 'error',
      progress: 0,
      uploadDate: '2024-12-09',
      aiInsights: [
        'Processing failed - audio quality issue',
        'Please re-upload with better audio'
      ]
    }
  ])

  const getStatusColor = (status: VideoFile['status']) => {
    switch (status) {
      case 'uploaded': return 'bg-blue-100 text-blue-800'
      case 'processing': return 'bg-yellow-100 text-yellow-800'
      case 'ready': return 'bg-green-100 text-green-800'
      case 'error': return 'bg-red-100 text-red-800'
    }
  }

  const getStatusIcon = (status: VideoFile['status']) => {
    switch (status) {
      case 'uploaded': return <Upload className="w-4 h-4" />
      case 'processing': return <Settings className="w-4 h-4 animate-spin" />
      case 'ready': return <CheckCircle className="w-4 h-4" />
      case 'error': return <AlertTriangle className="w-4 h-4" />
    }
  }

  const filteredVideos = videos.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = selectedStatus === 'all' || video.status === selectedStatus
    return matchesSearch && matchesStatus
  })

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
                  <BreadcrumbPage>Video Processing</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Video Processing</h1>
              <p className="text-gray-600">Upload, process, and analyze your educational videos with AI</p>
            </div>
            <div className="flex gap-2">
              <Button>
                <Upload className="w-4 h-4 mr-2" />
                Upload Video
              </Button>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Bulk Actions
              </Button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid gap-4 md:grid-cols-3">
            <Link href="/dashboard/videos/process">
              <Card className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-blue-300">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Settings className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Process Videos</h3>
                      <p className="text-sm text-gray-600">AI-powered video analysis</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/dashboard/videos/live">
              <Card className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-green-300">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <Zap className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Live Analysis</h3>
                      <p className="text-sm text-gray-600">Real-time video processing</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/dashboard/videos/library">
              <Card className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-purple-300">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Video className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Video Library</h3>
                      <p className="text-sm text-gray-600">Manage processed videos</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>

          {/* Stats Overview */}
          <div className="grid gap-6 md:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Videos</CardTitle>
                <Video className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{videos.length}</div>
                <p className="text-xs text-muted-foreground">
                  {videos.filter(v => v.status === 'ready').length} processed
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Processing</CardTitle>
                <Settings className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {videos.filter(v => v.status === 'processing').length}
                </div>
                <p className="text-xs text-muted-foreground">
                  Videos being analyzed
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Ready to Use</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {videos.filter(v => v.status === 'ready').length}
                </div>
                <p className="text-xs text-muted-foreground">
                  AI-enhanced videos
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Storage Used</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1.2 GB</div>
                <Progress value={75} className="mt-2" />
              </CardContent>
            </Card>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search videos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={selectedStatus === 'all' ? 'default' : 'outline'}
                onClick={() => setSelectedStatus('all')}
                size="sm"
              >
                All
              </Button>
              <Button
                variant={selectedStatus === 'ready' ? 'default' : 'outline'}
                onClick={() => setSelectedStatus('ready')}
                size="sm"
              >
                Ready
              </Button>
              <Button
                variant={selectedStatus === 'processing' ? 'default' : 'outline'}
                onClick={() => setSelectedStatus('processing')}
                size="sm"
              >
                Processing
              </Button>
              <Button
                variant={selectedStatus === 'error' ? 'default' : 'outline'}
                onClick={() => setSelectedStatus('error')}
                size="sm"
              >
                Error
              </Button>
            </div>
          </div>

          {/* Videos List */}
          <div className="space-y-4">
            {filteredVideos.map((video) => (
              <Card key={video.id}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                        <Video className="w-8 h-8 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-gray-900">{video.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {video.duration}
                          </span>
                          <span>{video.size}</span>
                          <span>Uploaded: {video.uploadDate}</span>
                        </div>
                      </div>
                    </div>
                    <Badge className={getStatusColor(video.status)}>
                      {getStatusIcon(video.status)}
                      <span className="ml-1 capitalize">{video.status}</span>
                    </Badge>
                  </div>

                  {video.status === 'processing' && (
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span>Processing Progress</span>
                        <span>{video.progress}%</span>
                      </div>
                      <Progress value={video.progress} className="h-2" />
                    </div>
                  )}

                  {video.aiInsights.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-medium mb-2 flex items-center gap-2">
                        <Zap className="w-4 h-4 text-purple-600" />
                        AI Insights
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {video.aiInsights.map((insight, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {insight}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between items-center pt-4 border-t">
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Play className="w-4 h-4 mr-2" />
                        Preview
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm">
                        <Share className="w-4 h-4 mr-2" />
                        Share
                      </Button>
                    </div>
                    <div className="flex gap-2">
                      {video.status === 'ready' && (
                        <Button size="sm">
                          <Users className="w-4 h-4 mr-2" />
                          Assign to Class
                        </Button>
                      )}
                      {video.status === 'error' && (
                        <Button variant="outline" size="sm">
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Retry Processing
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredVideos.length === 0 && (
            <Card>
              <CardContent className="pt-12 pb-12 text-center">
                <Video className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No videos found</h3>
                <p className="text-gray-600 mb-4">
                  {searchQuery || selectedStatus !== 'all'
                    ? 'Try adjusting your search or filters'
                    : 'Upload your first educational video to get started'
                  }
                </p>
                <Button>
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Video
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
