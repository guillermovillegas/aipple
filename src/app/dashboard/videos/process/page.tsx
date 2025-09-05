"use client"

import { useState, useRef } from "react"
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
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  Upload,
  Play,
  Settings,
  CheckCircle,
  AlertTriangle,
  Zap,
  Brain,
  FileText,
  Users,
  Target,
  BarChart3,
  Clock,
  Loader2
} from "lucide-react"

interface ProcessingOption {
  id: string
  label: string
  description: string
  icon: React.ReactNode
  enabled: boolean
  estimatedTime: string
}

interface ProcessingResult {
  stage: string
  status: 'pending' | 'processing' | 'completed' | 'error'
  progress: number
  details: string
}

export default function ProcessVideosPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [processingResults, setProcessingResults] = useState<ProcessingResult[]>([])
  const [customPrompt, setCustomPrompt] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [processingOptions] = useState<ProcessingOption[]>([
    {
      id: 'transcript',
      label: 'Generate Transcript',
      description: 'Create accurate transcript from video audio',
      icon: <FileText className="w-5 h-5" />,
      enabled: true,
      estimatedTime: '2-3 minutes'
    },
    {
      id: 'chapters',
      label: 'Auto-Generate Chapters',
      description: 'Automatically identify and create video chapters',
      icon: <BarChart3 className="w-5 h-5" />,
      enabled: true,
      estimatedTime: '1-2 minutes'
    },
    {
      id: 'quiz',
      label: 'Generate Interactive Quiz',
      description: 'Create assessment questions based on content',
      icon: <Target className="w-5 h-5" />,
      enabled: true,
      estimatedTime: '3-4 minutes'
    },
    {
      id: 'insights',
      label: 'AI Learning Insights',
      description: 'Identify key concepts and learning objectives',
      icon: <Brain className="w-5 h-5" />,
      enabled: true,
      estimatedTime: '2-3 minutes'
    },
    {
      id: 'accessibility',
      label: 'Accessibility Features',
      description: 'Add captions, audio descriptions, and accessibility metadata',
      icon: <Users className="w-5 h-5" />,
      enabled: true,
      estimatedTime: '4-5 minutes'
    },
    {
      id: 'optimization',
      label: 'Video Optimization',
      description: 'Optimize video for different devices and bandwidth',
      icon: <Zap className="w-5 h-5" />,
      enabled: false,
      estimatedTime: '5-7 minutes'
    }
  ])

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setSelectedFile(file)
    }
  }

  const startProcessing = async () => {
    if (!selectedFile) return

    setIsProcessing(true)
    setProcessingResults([])

    // Simulate processing pipeline
    const stages = [
      { stage: 'Upload Validation', details: 'Checking video format and quality' },
      { stage: 'Audio Extraction', details: 'Extracting audio for transcription' },
      { stage: 'Transcript Generation', details: 'Converting speech to text' },
      { stage: 'Content Analysis', details: 'Analyzing learning objectives' },
      { stage: 'Quiz Generation', details: 'Creating assessment questions' },
      { stage: 'Chapter Detection', details: 'Identifying topic transitions' },
      { stage: 'Accessibility Processing', details: 'Adding captions and descriptions' },
      { stage: 'Final Optimization', details: 'Preparing for student use' }
    ]

    for (let i = 0; i < stages.length; i++) {
      const stage = stages[i]
      setProcessingResults(prev => [...prev, {
        stage: stage.stage,
        status: 'processing',
        progress: 0,
        details: stage.details
      }])

      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000))

      // Update progress
      setProcessingResults(prev =>
        prev.map((result, index) =>
          index === i
            ? { ...result, status: 'completed', progress: 100 }
            : result
        )
      )
    }

    setIsProcessing(false)
  }

  const getStatusColor = (status: ProcessingResult['status']) => {
    switch (status) {
      case 'pending': return 'bg-gray-100 text-gray-800'
      case 'processing': return 'bg-blue-100 text-blue-800'
      case 'completed': return 'bg-green-100 text-green-800'
      case 'error': return 'bg-red-100 text-red-800'
    }
  }

  const getStatusIcon = (status: ProcessingResult['status']) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />
      case 'processing': return <Loader2 className="w-4 h-4 animate-spin" />
      case 'completed': return <CheckCircle className="w-4 h-4" />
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
                  <BreadcrumbPage>Process Videos</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Process Screencastify Videos</h1>
              <p className="text-gray-600">Transform your educational videos with AI-powered analysis and enhancement</p>
            </div>
            <Button variant="outline">
              <Settings className="w-4 h-4 mr-2" />
              Processing Settings
            </Button>
          </div>

          {/* File Upload Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="w-5 h-5" />
                Upload Video for Processing
              </CardTitle>
              <CardDescription>
                Select a Screencastify video to enhance with AI processing
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                {selectedFile ? (
                  <div className="space-y-4">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{selectedFile.name}</h3>
                      <p className="text-sm text-gray-600">
                        {(selectedFile.size / (1024 * 1024)).toFixed(1)} MB •
                        {selectedFile.type}
                      </p>
                    </div>
                    <div className="flex gap-2 justify-center">
                      <Button
                        variant="outline"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        Choose Different File
                      </Button>
                      <Button onClick={startProcessing} disabled={isProcessing}>
                        {isProcessing ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Processing...
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4 mr-2" />
                            Start Processing
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                      <Upload className="w-8 h-8 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Drop your video here</h3>
                      <p className="text-gray-600">or click to browse files</p>
                      <p className="text-sm text-gray-500 mt-2">
                        Supports MP4, MOV, AVI (max 2GB)
                      </p>
                    </div>
                    <Button onClick={() => fileInputRef.current?.click()}>
                      Choose Video File
                    </Button>
                  </div>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                className="hidden"
                onChange={handleFileSelect}
              />
            </CardContent>
          </Card>

          {/* Processing Options */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                AI Processing Options
              </CardTitle>
              <CardDescription>
                Choose which AI enhancements to apply to your video
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {processingOptions.map((option) => (
                  <div
                    key={option.id}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      option.enabled
                        ? 'border-blue-300 bg-blue-50'
                        : 'border-gray-200 bg-gray-50 opacity-60'
                    }`}
                    onClick={() => {
                      // In a real app, this would toggle the option
                      console.log(`Toggling ${option.id}`)
                    }}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`p-2 rounded-lg ${
                        option.enabled ? 'bg-blue-100' : 'bg-gray-100'
                      }`}>
                        {option.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold">{option.label}</h4>
                        <p className="text-sm text-gray-600">{option.description}</p>
                      </div>
                      <Checkbox checked={option.enabled} disabled />
                    </div>
                    <div className="text-xs text-gray-500">
                      Est. time: {option.estimatedTime}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Custom Instructions */}
          <Card>
            <CardHeader>
              <CardTitle>Custom Processing Instructions</CardTitle>
              <CardDescription>
                Provide specific instructions for the AI processing (optional)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="e.g., Focus on algebra concepts, create questions for 8th grade level, emphasize visual learning..."
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                rows={4}
              />
            </CardContent>
          </Card>

          {/* Processing Results */}
          {processingResults.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Processing Progress
                </CardTitle>
                <CardDescription>
                  Real-time status of AI video processing
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {processingResults.map((result, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 border rounded-lg">
                      <div className={`p-2 rounded-lg ${
                        result.status === 'processing' ? 'bg-blue-100' :
                        result.status === 'completed' ? 'bg-green-100' : 'bg-gray-100'
                      }`}>
                        {getStatusIcon(result.status)}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold">{result.stage}</h4>
                        <p className="text-sm text-gray-600">{result.details}</p>
                      </div>
                      <div className="text-right">
                        <Badge className={getStatusColor(result.status)}>
                          {result.status}
                        </Badge>
                        {result.status === 'processing' && (
                          <Progress value={result.progress} className="w-20 mt-2" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {!isProcessing && processingResults.length > 0 && (
                  <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-2 text-green-800 mb-2">
                      <CheckCircle className="w-5 h-5" />
                      <span className="font-semibold">Processing Complete!</span>
                    </div>
                    <p className="text-green-700 text-sm mb-4">
                      Your video has been successfully enhanced with AI-powered features.
                    </p>
                    <div className="flex gap-2">
                      <Button size="sm">
                        <Play className="w-4 h-4 mr-2" />
                        Preview Enhanced Video
                      </Button>
                      <Button variant="outline" size="sm">
                        <Users className="w-4 h-4 mr-2" />
                        Assign to Students
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Processing Tips */}
          <Card>
            <CardHeader>
              <CardTitle>Processing Tips</CardTitle>
              <CardDescription>
                Best practices for optimal AI video processing results
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-3">
                  <h4 className="font-semibold text-green-700">✅ Do's</h4>
                  <ul className="text-sm space-y-1 text-gray-600">
                    <li>• Use clear audio with minimal background noise</li>
                    <li>• Include visual aids and demonstrations</li>
                    <li>• Speak at a moderate pace</li>
                    <li>• Use descriptive titles and descriptions</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold text-red-700">❌ Don'ts</h4>
                  <ul className="text-sm space-y-1 text-gray-600">
                    <li>• Avoid very long videos (over 2 hours)</li>
                    <li>• Don't use heavy accents or technical jargon</li>
                    <li>• Avoid background music that interferes with speech</li>
                    <li>• Don't include copyrighted materials</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
