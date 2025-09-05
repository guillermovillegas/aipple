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
  FileText,
  Upload,
  Play,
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
  Edit,
  Image,
  Music
} from "lucide-react"

interface AssetFile {
  id: string
  title: string
  type: 'video' | 'document' | 'image' | 'audio'
  duration?: string
  size: string
  status: 'uploaded' | 'processing' | 'ready' | 'error'
  progress: number
  thumbnail?: string
  uploadDate: string
  processedDate?: string
  aiInsights: string[]
}

export default function AssetsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState('all')

  const [assets] = useState<AssetFile[]>([
    {
      id: '1',
      title: 'Introduction to Fractions - Part 1',
      type: 'video',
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
      title: 'Math Worksheet - Fractions Practice',
      type: 'document',
      size: '2.1 MB',
      status: 'ready',
      progress: 100,
      uploadDate: '2024-12-08',
      processedDate: '2024-12-08',
      aiInsights: [
        'Content extracted and analyzed',
        'Questions converted to interactive format',
        'Difficulty level assessed'
      ]
    },
    {
      id: '3',
      title: 'Photosynthesis Explained',
      type: 'video',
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
      id: '4',
      title: 'Science Lab Diagram',
      type: 'image',
      size: '4.2 MB',
      status: 'ready',
      progress: 100,
      uploadDate: '2024-12-09',
      processedDate: '2024-12-09',
      aiInsights: [
        'Image content analyzed',
        'Text extracted from diagram',
        'Interactive elements identified'
      ]
    },
    {
      id: '5',
      title: 'Audio Lesson - Pronunciation Guide',
      type: 'audio',
      duration: '8:23',
      size: '15.6 MB',
      status: 'ready',
      progress: 100,
      uploadDate: '2024-12-07',
      processedDate: '2024-12-07',
      aiInsights: [
        'Speech patterns analyzed',
        'Pronunciation guide generated',
        'Practice exercises created'
      ]
    }
  ])

  const getStatusColor = (status: AssetFile['status']) => {
    switch (status) {
      case 'uploaded': return 'bg-blue-100 text-blue-800'
      case 'processing': return 'bg-yellow-100 text-yellow-800'
      case 'ready': return 'bg-green-100 text-green-800'
      case 'error': return 'bg-red-100 text-red-800'
    }
  }

  const getStatusIcon = (status: AssetFile['status']) => {
    switch (status) {
      case 'uploaded': return <Upload className="w-4 h-4" />
      case 'processing': return <Settings className="w-4 h-4 animate-spin" />
      case 'ready': return <CheckCircle className="w-4 h-4" />
      case 'error': return <AlertTriangle className="w-4 h-4" />
    }
  }

  const getTypeIcon = (type: AssetFile['type']) => {
    switch (type) {
      case 'video': return <Video className="w-6 h-6 text-blue-600" />
      case 'document': return <FileText className="w-6 h-6 text-green-600" />
      case 'image': return <Image className="w-6 h-6 text-purple-600" />
      case 'audio': return <Music className="w-6 h-6 text-orange-600" />
    }
  }

  const filteredAssets = assets.filter(asset => {
    const matchesSearch = asset.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = selectedType === 'all' || asset.type === selectedType
    return matchesSearch && matchesType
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
                  <BreadcrumbPage>Asset Processing</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Asset Processing</h1>
              <p className="text-gray-600">Upload, process, and analyze educational videos, documents, images, and audio with AI</p>
            </div>
            <div className="flex gap-2">
              <Button>
                <Upload className="w-4 h-4 mr-2" />
                Upload Assets
              </Button>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Bulk Actions
              </Button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid gap-4 md:grid-cols-3">
            <Link href="/dashboard/assets/process">
              <Card className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-blue-300">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Settings className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Process Assets</h3>
                      <p className="text-sm text-gray-600">AI-powered analysis for all file types</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/dashboard/assets/live">
              <Card className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-green-300">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <Zap className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Live Analysis</h3>
                      <p className="text-sm text-gray-600">Real-time processing monitoring</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/dashboard/assets/library">
              <Card className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-purple-300">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <BarChart3 className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Asset Library</h3>
                      <p className="text-sm text-gray-600">Manage processed assets</p>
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
                <CardTitle className="text-sm font-medium">Total Assets</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{assets.length}</div>
                <p className="text-xs text-muted-foreground">
                  {assets.filter(a => a.status === 'ready').length} processed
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
                  {assets.filter(a => a.status === 'processing').length}
                </div>
                <p className="text-xs text-muted-foreground">
                  Assets being analyzed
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
                  {assets.filter(a => a.status === 'ready').length}
                </div>
                <p className="text-xs text-muted-foreground">
                  AI-enhanced assets
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Storage Used</CardTitle>
                <Upload className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2.8 GB</div>
                <Progress value={65} className="mt-2" />
              </CardContent>
            </Card>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search assets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={selectedType === 'all' ? 'default' : 'outline'}
                onClick={() => setSelectedType('all')}
                size="sm"
              >
                All
              </Button>
              <Button
                variant={selectedType === 'video' ? 'default' : 'outline'}
                onClick={() => setSelectedType('video')}
                size="sm"
              >
                Videos
              </Button>
              <Button
                variant={selectedType === 'document' ? 'default' : 'outline'}
                onClick={() => setSelectedType('document')}
                size="sm"
              >
                Documents
              </Button>
              <Button
                variant={selectedType === 'image' ? 'default' : 'outline'}
                onClick={() => setSelectedType('image')}
                size="sm"
              >
                Images
              </Button>
              <Button
                variant={selectedType === 'audio' ? 'default' : 'outline'}
                onClick={() => setSelectedType('audio')}
                size="sm"
              >
                Audio
              </Button>
            </div>
          </div>

          {/* Assets List */}
          <div className="space-y-4">
            {filteredAssets.map((asset) => (
              <Card key={asset.id}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                        {getTypeIcon(asset.type)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-gray-900">{asset.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          {asset.duration && (
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {asset.duration}
                            </span>
                          )}
                          <span>{asset.size}</span>
                          <span>Uploaded: {asset.uploadDate}</span>
                          <Badge variant="outline" className="capitalize">{asset.type}</Badge>
                        </div>
                      </div>
                    </div>
                    <Badge className={getStatusColor(asset.status)}>
                      {getStatusIcon(asset.status)}
                      <span className="ml-1 capitalize">{asset.status}</span>
                    </Badge>
                  </div>

                  {asset.status === 'processing' && (
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span>Processing Progress</span>
                        <span>{asset.progress}%</span>
                      </div>
                      <Progress value={asset.progress} className="h-2" />
                    </div>
                  )}

                  {asset.aiInsights.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-medium mb-2 flex items-center gap-2">
                        <Zap className="w-4 h-4 text-purple-600" />
                        AI Insights
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {asset.aiInsights.map((insight, index) => (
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
                      {asset.status === 'ready' && (
                        <Button size="sm">
                          <Users className="w-4 h-4 mr-2" />
                          Assign to Class
                        </Button>
                      )}
                      {asset.status === 'error' && (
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

          {filteredAssets.length === 0 && (
            <Card>
              <CardContent className="pt-12 pb-12 text-center">
                <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No assets found</h3>
                <p className="text-gray-600 mb-4">
                  {searchQuery || selectedType !== 'all'
                    ? 'Try adjusting your search or filters'
                    : 'Upload your first educational asset to get started'
                  }
                </p>
                <Button>
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Assets
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}