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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  Mic,
  Upload,
  Play,
  Pause,
  Square,
  Volume2,
  Settings,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Trash2,
  Download,
  User,
  VolumeX,
  Waveform
} from "lucide-react"

interface VoiceProfile {
  id: string
  name: string
  teacherName: string
  status: 'training' | 'ready' | 'failed' | 'pending'
  progress: number
  samplesCount: number
  requiredSamples: number
  createdAt: string
  lastUsed?: string
  quality: number
  language: string
}

export default function VoiceTrainingPage() {
  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [selectedVoice, setSelectedVoice] = useState<string | null>(null)
  const [voiceName, setVoiceName] = useState('')
  const [teacherName, setTeacherName] = useState('')
  const [description, setDescription] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [voiceProfiles] = useState<VoiceProfile[]>([
    {
      id: '1',
      name: 'Dr. Sarah Johnson - Math',
      teacherName: 'Dr. Sarah Johnson',
      status: 'ready',
      progress: 100,
      samplesCount: 5,
      requiredSamples: 5,
      createdAt: '2024-12-08',
      lastUsed: '2 hours ago',
      quality: 94,
      language: 'English (US)'
    },
    {
      id: '2',
      name: 'Mr. Chen - Science',
      teacherName: 'Mr. Michael Chen',
      status: 'training',
      progress: 65,
      samplesCount: 3,
      requiredSamples: 5,
      createdAt: '2024-12-09',
      quality: 0,
      language: 'English (US)'
    },
    {
      id: '3',
      name: 'Ms. Rodriguez - History',
      teacherName: 'Ms. Anna Rodriguez',
      status: 'failed',
      progress: 0,
      samplesCount: 2,
      requiredSamples: 5,
      createdAt: '2024-12-07',
      quality: 0,
      language: 'English (US)'
    }
  ])

  const getStatusColor = (status: VoiceProfile['status']) => {
    switch (status) {
      case 'ready': return 'bg-green-100 text-green-800'
      case 'training': return 'bg-blue-100 text-blue-800'
      case 'failed': return 'bg-red-100 text-red-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
    }
  }

  const getStatusIcon = (status: VoiceProfile['status']) => {
    switch (status) {
      case 'ready': return <CheckCircle className="w-4 h-4" />
      case 'training': return <RefreshCw className="w-4 h-4 animate-spin" />
      case 'failed': return <AlertTriangle className="w-4 h-4" />
      case 'pending': return <Settings className="w-4 h-4" />
    }
  }

  const startRecording = () => {
    setIsRecording(true)
    setRecordingTime(0)
    // Start recording timer
    const timer = setInterval(() => {
      setRecordingTime(prev => {
        if (prev >= 60) {
          stopRecording()
          clearInterval(timer)
          return 60
        }
        return prev + 1
      })
    }, 1000)
  }

  const stopRecording = () => {
    setIsRecording(false)
  }

  const handleFileUpload = () => {
    fileInputRef.current?.click()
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
                  <BreadcrumbPage>Voice Training</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Voice Training</h1>
              <p className="text-gray-600">Create and manage AI voice clones for Virtual Avatar Educators</p>
            </div>
            <Button>
              <Upload className="w-4 h-4 mr-2" />
              Import Voice Samples
            </Button>
          </div>

          {/* Voice Training Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mic className="w-5 h-5" />
                Create New Voice Profile
              </CardTitle>
              <CardDescription>
                Train a new AI voice clone using audio samples
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label htmlFor="voiceName">Voice Profile Name</Label>
                  <Input
                    id="voiceName"
                    placeholder="e.g., Dr. Smith - Mathematics"
                    value={voiceName}
                    onChange={(e) => setVoiceName(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="teacherName">Teacher Name</Label>
                  <Input
                    id="teacherName"
                    placeholder="e.g., Dr. John Smith"
                    value={teacherName}
                    onChange={(e) => setTeacherName(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea
                  id="description"
                  placeholder="Brief description of the teacher or subject area..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                />
              </div>

              {/* Recording Section */}
              <div className="border rounded-lg p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Waveform className="w-5 h-5" />
                  Voice Sample Recording
                </h3>
                
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 mx-auto bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                    {isRecording ? (
                      <div className="w-6 h-6 bg-red-500 rounded-full animate-pulse" />
                    ) : (
                      <Mic className="w-8 h-8 text-blue-600" />
                    )}
                  </div>

                  {isRecording && (
                    <div className="text-2xl font-bold text-red-600">
                      {Math.floor(recordingTime / 60)}:{(recordingTime % 60).toString().padStart(2, '0')}
                    </div>
                  )}

                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">
                      {isRecording 
                        ? 'Recording in progress... Speak clearly and naturally'
                        : 'Record a 30-60 second voice sample'
                      }
                    </p>
                    
                    <div className="flex gap-2 justify-center">
                      {!isRecording ? (
                        <Button onClick={startRecording}>
                          <Mic className="w-4 h-4 mr-2" />
                          Start Recording
                        </Button>
                      ) : (
                        <Button onClick={stopRecording} variant="destructive">
                          <Square className="w-4 h-4 mr-2" />
                          Stop Recording
                        </Button>
                      )}
                      
                      <Button variant="outline" onClick={handleFileUpload}>
                        <Upload className="w-4 h-4 mr-2" />
                        Upload File
                      </Button>
                    </div>
                  </div>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="audio/*"
                  className="hidden"
                  multiple
                />
              </div>

              {/* Training Tips */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-900 mb-2">Voice Training Tips</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Speak clearly and at a normal pace</li>
                  <li>• Use a quiet environment with minimal background noise</li>
                  <li>• Provide 3-5 diverse voice samples for best results</li>
                  <li>• Include different emotions and speaking styles</li>
                  <li>• Each sample should be 30-60 seconds long</li>
                </ul>
              </div>

              <Button className="w-full" disabled={!voiceName || !teacherName}>
                <Settings className="w-4 h-4 mr-2" />
                Start Voice Training
              </Button>
            </CardContent>
          </Card>

          {/* Existing Voice Profiles */}
          <Card>
            <CardHeader>
              <CardTitle>Voice Profiles</CardTitle>
              <CardDescription>
                Manage your trained voice profiles and their status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {voiceProfiles.map((profile) => (
                  <div key={profile.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center">
                          <User className="w-6 h-6 text-purple-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold">{profile.name}</h4>
                          <p className="text-sm text-gray-600">{profile.teacherName}</p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(profile.status)}>
                        {getStatusIcon(profile.status)}
                        <span className="ml-1 capitalize">{profile.status}</span>
                      </Badge>
                    </div>

                    {profile.status === 'training' && (
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span>Training Progress</span>
                          <span>{profile.progress}%</span>
                        </div>
                        <Progress value={profile.progress} className="h-2" />
                      </div>
                    )}

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Samples:</span>
                        <span className="font-medium ml-2">
                          {profile.samplesCount}/{profile.requiredSamples}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-600">Quality:</span>
                        <span className="font-medium ml-2">
                          {profile.quality > 0 ? `${profile.quality}%` : 'N/A'}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-600">Language:</span>
                        <span className="font-medium ml-2">{profile.language}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Created:</span>
                        <span className="font-medium ml-2">{profile.createdAt}</span>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4">
                      {profile.status === 'ready' && (
                        <>
                          <Button size="sm" variant="outline">
                            <Play className="w-4 h-4 mr-2" />
                            Test Voice
                          </Button>
                          <Button size="sm" variant="outline">
                            <Download className="w-4 h-4 mr-2" />
                            Export
                          </Button>
                        </>
                      )}
                      {profile.status === 'failed' && (
                        <Button size="sm" variant="outline">
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Retry Training
                        </Button>
                      )}
                      <Button size="sm" variant="outline">
                        <Settings className="w-4 h-4 mr-2" />
                        Settings
                      </Button>
                      <Button size="sm" variant="outline">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Voice Training Analytics */}
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Training Success Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600 mb-2">85%</div>
                <p className="text-sm text-gray-600">
                  {voiceProfiles.filter(v => v.status === 'ready').length} of {voiceProfiles.length} profiles successful
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Average Quality</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600 mb-2">92%</div>
                <p className="text-sm text-gray-600">
                  Voice clone quality score
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Total Usage</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-purple-600 mb-2">1.2K</div>
                <p className="text-sm text-gray-600">
                  Hours of generated speech
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
