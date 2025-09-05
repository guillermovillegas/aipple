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
import { Input } from "@/components/ui/input"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  Video,
  Play,
  Search,
  Filter,
  Grid,
  List,
  Download,
  Share,
  Users,
  Star,
  Clock,
  BookOpen,
  Target,
  CheckCircle,
  Eye,
  ThumbsUp
} from "lucide-react"

interface ProcessedVideo {
  id: string
  title: string
  subject: string
  grade: string
  duration: string
  thumbnail: string
  processedDate: string
  views: number
  likes: number
  aiFeatures: string[]
  description: string
  tags: string[]
  difficulty: 'easy' | 'medium' | 'hard'
  rating: number
}

export default function VideoLibraryPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSubject, setSelectedSubject] = useState('all')
  const [selectedGrade, setSelectedGrade] = useState('all')

  const [videos] = useState<ProcessedVideo[]>([
    {
      id: '1',
      title: 'Introduction to Fractions with Pizza',
      subject: 'Mathematics',
      grade: '3rd Grade',
      duration: '12:34',
      thumbnail: '/api/placeholder/320/180',
      processedDate: '2024-12-08',
      views: 1247,
      likes: 89,
      aiFeatures: ['Interactive Quiz', 'Auto Chapters', 'Voice Narration', 'Accessibility'],
      description: 'Learn about fractions using pizza as a fun, real-world example. Interactive exercises included.',
      tags: ['fractions', 'pizza', 'real-world', 'interactive'],
      difficulty: 'easy',
      rating: 4.8
    },
    {
      id: '2',
      title: 'Photosynthesis: How Plants Make Food',
      subject: 'Science',
      grade: '4th Grade',
      duration: '18:45',
      thumbnail: '/api/placeholder/320/180',
      processedDate: '2024-12-09',
      views: 892,
      likes: 76,
      aiFeatures: ['Transcript', 'Quiz Generation', 'Visual Aids', 'Multi-language'],
      description: 'Explore the amazing process of photosynthesis with interactive diagrams and experiments.',
      tags: ['photosynthesis', 'plants', 'biology', 'experiments'],
      difficulty: 'medium',
      rating: 4.6
    },
    {
      id: '3',
      title: 'Multiplication Strategies Made Easy',
      subject: 'Mathematics',
      grade: '3rd Grade',
      duration: '15:22',
      thumbnail: '/api/placeholder/320/180',
      processedDate: '2024-12-07',
      views: 2156,
      likes: 134,
      aiFeatures: ['Step-by-step Guide', 'Practice Problems', 'Progress Tracking'],
      description: 'Master multiplication with multiple strategies including arrays, groups, and number lines.',
      tags: ['multiplication', 'strategies', 'practice', 'arrays'],
      difficulty: 'medium',
      rating: 4.9
    },
    {
      id: '4',
      title: 'The Water Cycle Adventure',
      subject: 'Science',
      grade: '2nd Grade',
      duration: '11:08',
      thumbnail: '/api/placeholder/320/180',
      processedDate: '2024-12-06',
      views: 743,
      likes: 52,
      aiFeatures: ['Interactive Animations', 'Simple Quiz', 'Song & Rhyme'],
      description: 'Join the water droplets on their journey through the water cycle with fun animations.',
      tags: ['water cycle', 'evaporation', 'condensation', 'precipitation'],
      difficulty: 'easy',
      rating: 4.7
    },
    {
      id: '5',
      title: 'Understanding Place Value',
      subject: 'Mathematics',
      grade: '2nd Grade',
      duration: '14:17',
      thumbnail: '/api/placeholder/320/180',
      processedDate: '2024-12-05',
      views: 934,
      likes: 67,
      aiFeatures: ['Visual Manipulatives', 'Practice Games', 'Assessment'],
      description: 'Learn about hundreds, tens, and ones with interactive base-10 blocks and games.',
      tags: ['place value', 'base-10', 'hundreds', 'tens', 'ones'],
      difficulty: 'easy',
      rating: 4.5
    },
    {
      id: '6',
      title: 'Animal Habitats Around the World',
      subject: 'Science',
      grade: '3rd Grade',
      duration: '20:33',
      thumbnail: '/api/placeholder/320/180',
      processedDate: '2024-12-04',
      views: 1567,
      likes: 98,
      aiFeatures: ['Virtual Tours', 'Interactive Map', 'Fact Cards', 'Quiz'],
      description: 'Explore different animal habitats from deserts to rainforests with virtual field trips.',
      tags: ['habitats', 'animals', 'environments', 'geography'],
      difficulty: 'medium',
      rating: 4.8
    }
  ])

  const filteredVideos = videos.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         video.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         video.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesSubject = selectedSubject === 'all' || video.subject === selectedSubject
    const matchesGrade = selectedGrade === 'all' || video.grade === selectedGrade

    return matchesSearch && matchesSubject && matchesGrade
  })

  const subjects = [...new Set(videos.map(v => v.subject))]
  const grades = [...new Set(videos.map(v => v.grade))]

  const getDifficultyColor = (difficulty: ProcessedVideo['difficulty']) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'hard': return 'bg-red-100 text-red-800'
    }
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ))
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
                  <BreadcrumbPage>Video Library</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">AI-Enhanced Video Library</h1>
              <p className="text-gray-600">Discover and share AI-processed educational videos</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Advanced Filters
              </Button>
              <Button>
                <Video className="w-4 h-4 mr-2" />
                Upload Video
              </Button>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search videos, topics, or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm"
            >
              <option value="all">All Subjects</option>
              {subjects.map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm"
            >
              <option value="all">All Grades</option>
              {grades.map(grade => (
                <option key={grade} value={grade}>{grade}</option>
              ))}
            </select>
            <div className="flex border border-gray-300 rounded-md">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="rounded-r-none"
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="rounded-l-none"
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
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
                  AI-enhanced content
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Views</CardTitle>
                <Eye className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {videos.reduce((acc, v) => acc + v.views, 0).toLocaleString()}
                </div>
                <p className="text-xs text-muted-foreground">
                  Across all videos
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg. Rating</CardTitle>
                <Star className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {(videos.reduce((acc, v) => acc + v.rating, 0) / videos.length).toFixed(1)}
                </div>
                <p className="text-xs text-muted-foreground">
                  Student satisfaction
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">AI Features</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {[...new Set(videos.flatMap(v => v.aiFeatures))].length}
                </div>
                <p className="text-xs text-muted-foreground">
                  Active enhancements
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Videos Display */}
          {viewMode === 'grid' ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredVideos.map((video) => (
                <Card key={video.id} className="group cursor-pointer hover:shadow-lg transition-all">
                  <div className="relative">
                    <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 rounded-t-lg flex items-center justify-center">
                      <div className="text-center">
                        <Play className="w-12 h-12 text-blue-600 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">AI-Enhanced Video</p>
                      </div>
                    </div>
                    <div className="absolute top-2 right-2">
                      <Badge className={getDifficultyColor(video.difficulty)}>
                        {video.difficulty}
                      </Badge>
                    </div>
                  </div>

                  <CardContent className="pt-4">
                    <h3 className="font-semibold text-lg mb-2 group-hover:text-blue-600 transition-colors">
                      {video.title}
                    </h3>

                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {video.duration}
                      </span>
                      <span>{video.grade}</span>
                      <span>{video.subject}</span>
                    </div>

                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {video.description}
                    </p>

                    <div className="flex items-center gap-2 mb-3">
                      {renderStars(video.rating)}
                      <span className="text-sm text-gray-600 ml-1">({video.rating})</span>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {video.views}
                      </span>
                      <span className="flex items-center gap-1">
                        <ThumbsUp className="w-4 h-4" />
                        {video.likes}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {video.aiFeatures.slice(0, 3).map((feature, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                      {video.aiFeatures.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{video.aiFeatures.length - 3}
                        </Badge>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">
                        <Play className="w-4 h-4 mr-2" />
                        Watch
                      </Button>
                      <Button variant="outline" size="sm">
                        <Share className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredVideos.map((video) => (
                <Card key={video.id}>
                  <CardContent className="pt-6">
                    <div className="flex gap-4">
                      <div className="w-32 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Play className="w-6 h-6 text-blue-600" />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold text-lg">{video.title}</h3>
                          <Badge className={getDifficultyColor(video.difficulty)}>
                            {video.difficulty}
                          </Badge>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                          <span>{video.subject}</span>
                          <span>{video.grade}</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {video.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            {video.views}
                          </span>
                        </div>

                        <p className="text-sm text-gray-600 mb-3">{video.description}</p>

                        <div className="flex items-center gap-4 mb-3">
                          <div className="flex items-center gap-1">
                            {renderStars(video.rating)}
                            <span className="text-sm text-gray-600 ml-1">({video.rating})</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <ThumbsUp className="w-4 h-4" />
                            <span className="text-sm">{video.likes}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1 mb-4">
                          {video.aiFeatures.map((feature, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {feature}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm">
                            <Play className="w-4 h-4 mr-2" />
                            Watch Video
                          </Button>
                          <Button variant="outline" size="sm">
                            <Users className="w-4 h-4 mr-2" />
                            Assign to Class
                          </Button>
                          <Button variant="outline" size="sm">
                            <Share className="w-4 h-4 mr-2" />
                            Share
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {filteredVideos.length === 0 && (
            <Card>
              <CardContent className="pt-12 pb-12 text-center">
                <Video className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No videos found</h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your search terms or filters to find more videos.
                </p>
                <Button>
                  <Video className="w-4 h-4 mr-2" />
                  Browse All Videos
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
