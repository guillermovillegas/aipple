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
  Target,
  Users,
  BookOpen,
  Brain,
  TrendingUp,
  Sparkles,
  CheckCircle,
  Clock,
  Award,
  Zap,
  Star,
  ArrowRight
} from "lucide-react"

interface LearningPath {
  id: string
  title: string
  description: string
  subject: string
  grade: string
  estimatedTime: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  progress: number
  completedLessons: number
  totalLessons: number
  aiPersonalized: boolean
  studentCount: number
}

interface StudentProfile {
  id: string
  name: string
  grade: string
  learningStyle: string
  strengths: string[]
  areasForImprovement: string[]
  currentPath: string
  engagement: number
}

export default function PersonalizedLearningPage() {
  const [selectedView, setSelectedView] = useState<'overview' | 'paths' | 'students'>('overview')

  const [learningPaths] = useState<LearningPath[]>([
    {
      id: '1',
      title: 'Fraction Fundamentals',
      description: 'Master fractions through interactive lessons and real-world applications',
      subject: 'Mathematics',
      grade: '3rd Grade',
      estimatedTime: '4 weeks',
      difficulty: 'beginner',
      progress: 65,
      completedLessons: 13,
      totalLessons: 20,
      aiPersonalized: true,
      studentCount: 28
    },
    {
      id: '2',
      title: 'Photosynthesis Explorer',
      description: 'Discover how plants make food with hands-on virtual experiments',
      subject: 'Science',
      grade: '4th Grade',
      estimatedTime: '3 weeks',
      difficulty: 'intermediate',
      progress: 80,
      completedLessons: 8,
      totalLessons: 10,
      aiPersonalized: true,
      studentCount: 22
    },
    {
      id: '3',
      title: 'Multiplication Mastery',
      description: 'Advanced multiplication strategies and problem-solving techniques',
      subject: 'Mathematics',
      grade: '3rd Grade',
      estimatedTime: '5 weeks',
      difficulty: 'intermediate',
      progress: 45,
      completedLessons: 9,
      totalLessons: 20,
      aiPersonalized: false,
      studentCount: 31
    }
  ])

  const [studentProfiles] = useState<StudentProfile[]>([
    {
      id: '1',
      name: 'Emma Johnson',
      grade: '3rd Grade',
      learningStyle: 'Visual',
      strengths: ['Problem Solving', 'Creativity'],
      areasForImprovement: ['Focus', 'Time Management'],
      currentPath: 'Fraction Fundamentals',
      engagement: 85
    },
    {
      id: '2',
      name: 'Marcus Chen',
      grade: '4th Grade',
      learningStyle: 'Kinesthetic',
      strengths: ['Hands-on Learning', 'Persistence'],
      areasForImprovement: ['Reading Comprehension'],
      currentPath: 'Photosynthesis Explorer',
      engagement: 92
    },
    {
      id: '3',
      name: 'Sophia Rodriguez',
      grade: '3rd Grade',
      learningStyle: 'Auditory',
      strengths: ['Listening', 'Memory'],
      areasForImprovement: ['Visual Processing'],
      currentPath: 'Multiplication Mastery',
      engagement: 78
    }
  ])

  const getDifficultyColor = (difficulty: LearningPath['difficulty']) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800'
      case 'intermediate': return 'bg-yellow-100 text-yellow-800'
      case 'advanced': return 'bg-red-100 text-red-800'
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
                  <BreadcrumbPage>Personalized Learning</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Personalized Learning</h1>
              <p className="text-gray-600">AI-driven learning paths tailored to each student's needs and learning style</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Users className="w-4 h-4 mr-2" />
                Student Profiles
              </Button>
              <Button>
                <Target className="w-4 h-4 mr-2" />
                Create Learning Path
              </Button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid gap-4 md:grid-cols-3">
            <Link href="/dashboard/learning/paths">
              <Card className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-blue-300">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Target className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Adaptive Learning Paths</h3>
                      <p className="text-sm text-gray-600">AI-optimized learning journeys</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/dashboard/learning/content">
              <Card className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-green-300">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">AI-Generated Content</h3>
                      <p className="text-sm text-gray-600">Personalized learning materials</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/dashboard/learning/profiles">
              <Card className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-purple-300">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Student Profiles</h3>
                      <p className="text-sm text-gray-600">Individual learning preferences</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>

          {/* Overview Stats */}
          <div className="grid gap-6 md:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Paths</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{learningPaths.length}</div>
                <p className="text-xs text-muted-foreground">
                  AI-personalized learning journeys
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Students Enrolled</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {learningPaths.reduce((acc, path) => acc + path.studentCount, 0)}
                </div>
                <p className="text-xs text-muted-foreground">
                  Across all learning paths
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg. Completion</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {Math.round(learningPaths.reduce((acc, path) => acc + path.progress, 0) / learningPaths.length)}%
                </div>
                <Progress
                  value={learningPaths.reduce((acc, path) => acc + path.progress, 0) / learningPaths.length}
                  className="mt-2"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">AI Personalizations</CardTitle>
                <Brain className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {learningPaths.filter(path => path.aiPersonalized).length}
                </div>
                <p className="text-xs text-muted-foreground">
                  Paths with AI adaptation
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <div className="space-y-6">
            <div className="flex gap-2 border-b">
              <Button
                variant={selectedView === 'overview' ? 'default' : 'ghost'}
                onClick={() => setSelectedView('overview')}
              >
                Overview
              </Button>
              <Button
                variant={selectedView === 'paths' ? 'default' : 'ghost'}
                onClick={() => setSelectedView('paths')}
              >
                Learning Paths
              </Button>
              <Button
                variant={selectedView === 'students' ? 'default' : 'ghost'}
                onClick={() => setSelectedView('students')}
              >
                Student Insights
              </Button>
            </div>

            {selectedView === 'overview' && (
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      Learning Progress Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {learningPaths.map((path) => (
                        <div key={path.id} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="font-medium">{path.title}</span>
                            <span>{path.progress}%</span>
                          </div>
                          <Progress value={path.progress} className="h-2" />
                          <div className="flex justify-between text-xs text-gray-600">
                            <span>{path.completedLessons}/{path.totalLessons} lessons</span>
                            <span>{path.studentCount} students</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="w-5 h-5" />
                      AI Personalization Impact
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-600 mb-2">+32%</div>
                        <p className="text-sm text-gray-600">Improvement in student engagement</p>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-blue-600 mb-2">+45%</div>
                        <p className="text-sm text-gray-600">Faster learning progression</p>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-purple-600 mb-2">+28%</div>
                        <p className="text-sm text-gray-600">Higher quiz scores</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {selectedView === 'paths' && (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {learningPaths.map((path) => (
                  <Card key={path.id} className="hover:shadow-lg transition-all">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{path.title}</CardTitle>
                          <CardDescription>{path.description}</CardDescription>
                        </div>
                        {path.aiPersonalized && (
                          <Badge className="bg-purple-100 text-purple-800">
                            <Brain className="w-3 h-3 mr-1" />
                            AI
                          </Badge>
                        )}
                      </div>
                    </CardHeader>

                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between text-sm">
                          <span>Grade:</span>
                          <span className="font-medium">{path.grade}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Subject:</span>
                          <span className="font-medium">{path.subject}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Duration:</span>
                          <span className="font-medium">{path.estimatedTime}</span>
                        </div>
                        <Badge className={getDifficultyColor(path.difficulty)}>
                          {path.difficulty}
                        </Badge>

                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Progress</span>
                            <span>{path.progress}%</span>
                          </div>
                          <Progress value={path.progress} className="h-2" />
                          <div className="flex justify-between text-xs text-gray-600">
                            <span>{path.completedLessons}/{path.totalLessons} lessons</span>
                            <span>{path.studentCount} students</span>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm" className="flex-1">
                            View Path
                          </Button>
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {selectedView === 'students' && (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {studentProfiles.map((student) => (
                  <Card key={student.id} className="hover:shadow-lg transition-all">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg">{student.name}</CardTitle>
                          <CardDescription>{student.grade}</CardDescription>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-blue-600">{student.engagement}%</div>
                          <p className="text-xs text-gray-600">Engagement</p>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <p className="text-sm font-medium mb-2">Learning Style</p>
                          <Badge variant="outline">{student.learningStyle}</Badge>
                        </div>

                        <div>
                          <p className="text-sm font-medium mb-2">Strengths</p>
                          <div className="flex flex-wrap gap-1">
                            {student.strengths.map((strength, index) => (
                              <Badge key={index} className="bg-green-100 text-green-800">
                                {strength}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="text-sm font-medium mb-2">Areas for Improvement</p>
                          <div className="flex flex-wrap gap-1">
                            {student.areasForImprovement.map((area, index) => (
                              <Badge key={index} className="bg-yellow-100 text-yellow-800">
                                {area}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="pt-2 border-t">
                          <p className="text-sm text-gray-600 mb-1">Current Path</p>
                          <p className="font-medium">{student.currentPath}</p>
                        </div>

                        <Button size="sm" className="w-full">
                          View Full Profile
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* AI Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                AI Recommendations
              </CardTitle>
              <CardDescription>
                Personalized suggestions based on student performance and learning patterns
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="p-4 border border-blue-200 rounded-lg bg-blue-50">
                  <h4 className="font-semibold text-blue-900 mb-2">Create Advanced Path</h4>
                  <p className="text-blue-800 text-sm mb-3">
                    15 students ready for advanced multiplication concepts
                  </p>
                  <Button size="sm" variant="outline">
                    Create Path
                  </Button>
                </div>

                <div className="p-4 border border-green-200 rounded-lg bg-green-50">
                  <h4 className="font-semibold text-green-900 mb-2">Visual Learning Focus</h4>
                  <p className="text-green-800 text-sm mb-3">
                    Add more diagrams for visual learners in science class
                  </p>
                  <Button size="sm" variant="outline">
                    Generate Content
                  </Button>
                </div>

                <div className="p-4 border border-purple-200 rounded-lg bg-purple-50">
                  <h4 className="font-semibold text-purple-900 mb-2">Practice Reinforcement</h4>
                  <p className="text-purple-800 text-sm mb-3">
                    Students need more practice problems for fractions
                  </p>
                  <Button size="sm" variant="outline">
                    Create Exercises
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
