"use client"

import { useState, useEffect } from 'react'
import { AppSidebar } from "@/components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { LiveKitVoice } from "@/components/livekit-voice"
import {
  Video,
  Users,
  MessageSquare,
  Settings,
  Play,
  Pause,
  Square,
  Mic,
  MicOff
} from "lucide-react"

interface LiveSession {
  id: string
  title: string
  description: string
  teacherId: string
  scheduledAt: string
  status: 'scheduled' | 'live' | 'ended'
  participants: number
}

export default function LiveSessionPage() {
  const [activeSession, setActiveSession] = useState<LiveSession | null>(null)
  const [isLive, setIsLive] = useState(false)
  const [participants, setParticipants] = useState(0)
  const [chatMessages, setChatMessages] = useState<Array<{
    id: string
    sender: string
    message: string
    timestamp: string
  }>>([])
  const [newMessage, setNewMessage] = useState('')
  const [sessionTitle, setSessionTitle] = useState('')
  const [sessionDescription, setSessionDescription] = useState('')
  const [livekitToken, setLivekitToken] = useState<string | null>(null)
  const [livekitUrl, setLivekitUrl] = useState<string | null>(null)

  const generateLiveKitToken = async (roomName: string, participantName: string) => {
    try {
      const response = await fetch('/api/livekit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roomName,
          participantName,
          identity: `user_${Date.now()}`
        })
      })

      const data = await response.json()

      if (data.token) {
        setLivekitToken(data.token)
        setLivekitUrl(data.serverUrl)
        return data.token
      }
    } catch (error) {
      console.error('Failed to generate LiveKit token:', error)
    }
    return null
  }

  const startLiveSession = async () => {
    if (!sessionTitle.trim()) return

    const roomName = `session_${Date.now()}`
    const token = await generateLiveKitToken(roomName, 'Teacher')

    if (token) {
      const newSession: LiveSession = {
        id: roomName,
        title: sessionTitle,
        description: sessionDescription,
        teacherId: 'teacher_123',
        scheduledAt: new Date().toISOString(),
        status: 'live',
        participants: 1
      }

      setActiveSession(newSession)
      setIsLive(true)

      // Store session in database
      try {
        await fetch('/api/live-session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newSession)
        })
      } catch (error) {
        console.error('Failed to store session:', error)
      }
    }
  }

  const endLiveSession = () => {
    setIsLive(false)
    setActiveSession(null)
    setLivekitToken(null)
    setLivekitUrl(null)
  }

  const sendChatMessage = () => {
    if (!newMessage.trim()) return

    const message = {
      id: Date.now().toString(),
      sender: 'Teacher',
      message: newMessage,
      timestamp: new Date().toLocaleTimeString()
    }

    setChatMessages(prev => [...prev, message])
    setNewMessage('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      sendChatMessage()
    }
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbPage>Live Video Session</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-8">
          {!activeSession ? (
            // Session Setup
            <div className="max-w-2xl mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Video className="w-6 h-6" />
                    Start Live Video Session
                  </CardTitle>
                  <CardDescription>
                    Create an interactive live session for your students
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="title">Session Title</Label>
                    <Input
                      id="title"
                      placeholder="e.g., Math Fractions Review"
                      value={sessionTitle}
                      onChange={(e) => setSessionTitle(e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe what you'll be covering in this session..."
                      value={sessionDescription}
                      onChange={(e) => setSessionDescription(e.target.value)}
                      rows={3}
                    />
                  </div>

                  <Button
                    onClick={startLiveSession}
                    disabled={!sessionTitle.trim()}
                    className="w-full bg-green-500 hover:bg-green-600"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Start Live Session
                  </Button>
                </CardContent>
              </Card>
            </div>
          ) : (
            // Live Session Interface
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Video Area */}
              <div className="lg:col-span-2">
                <Card className="h-[600px]">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle>{activeSession.title}</CardTitle>
                      <CardDescription>{activeSession.description}</CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Users className="w-4 h-4" />
                        {participants} participants
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                        <span className="text-sm font-medium text-red-600">LIVE</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <div className="h-full bg-gray-900 rounded-lg flex items-center justify-center">
                      <div className="text-center text-white">
                        <Video className="w-16 h-16 mx-auto mb-4 opacity-50" />
                        <p className="text-lg">LiveKit Video Stream</p>
                        <p className="text-sm opacity-75">Video feed will appear here</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Session Controls */}
                <div className="mt-4 flex gap-2">
                  <Button variant="outline">
                    <Mic className="w-4 h-4 mr-2" />
                    Mute
                  </Button>
                  <Button variant="outline">
                    <Video className="w-4 h-4 mr-2" />
                    Camera
                  </Button>
                  <Button
                    onClick={endLiveSession}
                    variant="destructive"
                  >
                    <Square className="w-4 h-4 mr-2" />
                    End Session
                  </Button>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* LiveKit Voice Integration */}
                {livekitToken && livekitUrl && (
                  <LiveKitVoice
                    serverUrl={livekitUrl}
                    token={livekitToken}
                    onVoiceMessage={(message) => {
                      const voiceMessage = {
                        id: Date.now().toString(),
                        sender: 'Voice Assistant',
                        message: `Voice: ${message}`,
                        timestamp: new Date().toLocaleTimeString()
                      }
                      setChatMessages(prev => [...prev, voiceMessage])
                    }}
                    onConnectionStateChange={(state) => {
                      console.log('Voice connection state:', state)
                    }}
                  />
                )}

                {/* Chat */}
                <Card className="h-[400px] flex flex-col">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageSquare className="w-5 h-5" />
                      Live Chat
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto mb-4 space-y-2">
                      {chatMessages.length === 0 ? (
                        <p className="text-center text-muted-foreground text-sm">
                          No messages yet. Start the conversation!
                        </p>
                      ) : (
                        chatMessages.map((msg) => (
                          <div key={msg.id} className="text-sm">
                            <span className="font-medium">{msg.sender}:</span> {msg.message}
                            <span className="text-xs text-muted-foreground ml-2">
                              {msg.timestamp}
                            </span>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Message Input */}
                    <div className="flex gap-2">
                      <Input
                        placeholder="Type a message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="flex-1"
                      />
                      <Button onClick={sendChatMessage} size="sm">
                        Send
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Settings className="w-4 h-4 mr-2" />
                      Session Settings
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Users className="w-4 h-4 mr-2" />
                      Manage Participants
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

