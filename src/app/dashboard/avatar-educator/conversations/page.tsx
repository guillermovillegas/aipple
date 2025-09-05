"use client"

import { useState, useRef, useEffect } from "react"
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
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  MessageSquare,
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Bot,
  User,
  Smile,
  ThumbsUp,
  ThumbsDown,
  MoreHorizontal,
  Play,
  Pause
} from "lucide-react"

interface Message {
  id: string
  sender: 'student' | 'avatar'
  content: string
  timestamp: string
  audioUrl?: string
  isPlaying?: boolean
}

interface Conversation {
  id: string
  studentName: string
  avatarName: string
  subject: string
  startTime: string
  duration: number
  messageCount: number
  status: 'active' | 'completed' | 'paused'
  lastMessage: string
}

export default function ConversationsPage() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)
  const [newMessage, setNewMessage] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const [conversations] = useState<Conversation[]>([
    {
      id: '1',
      studentName: 'Emma Johnson',
      avatarName: 'Dr. Sarah - Math Tutor',
      subject: 'Fractions',
      startTime: '10:30 AM',
      duration: 15,
      messageCount: 12,
      status: 'active',
      lastMessage: 'Can you help me with 3/4 + 1/2?'
    },
    {
      id: '2',
      studentName: 'Marcus Chen',
      avatarName: 'Mr. Chen - Science Guide',
      subject: 'Photosynthesis',
      startTime: '11:15 AM',
      duration: 22,
      messageCount: 18,
      status: 'completed',
      lastMessage: 'Thank you for explaining that so clearly!'
    },
    {
      id: '3',
      studentName: 'Sophia Rodriguez',
      avatarName: 'Ms. Rodriguez - Reading Helper',
      subject: 'Reading Comprehension',
      startTime: '2:00 PM',
      duration: 8,
      messageCount: 6,
      status: 'paused',
      lastMessage: 'I need a break, can we continue later?'
    }
  ])

  const [messages] = useState<Message[]>([
    {
      id: '1',
      sender: 'avatar',
      content: 'Hello Emma! I\'m here to help you with fractions today. What would you like to work on?',
      timestamp: '10:30 AM'
    },
    {
      id: '2',
      sender: 'student',
      content: 'Hi! I\'m having trouble understanding how to add fractions with different denominators.',
      timestamp: '10:31 AM'
    },
    {
      id: '3',
      sender: 'avatar',
      content: 'Great question! When fractions have different denominators, we need to find a common denominator first. Let me show you with an example: 1/4 + 1/3.',
      timestamp: '10:31 AM'
    },
    {
      id: '4',
      sender: 'student',
      content: 'Okay, so how do I find the common denominator?',
      timestamp: '10:32 AM'
    },
    {
      id: '5',
      sender: 'avatar',
      content: 'We need to find the least common multiple of 4 and 3. The multiples of 4 are: 4, 8, 12, 16... The multiples of 3 are: 3, 6, 9, 12... So 12 is our common denominator!',
      timestamp: '10:33 AM'
    }
  ])

  const getStatusColor = (status: Conversation['status']) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'completed': return 'bg-blue-100 text-blue-800'
      case 'paused': return 'bg-yellow-100 text-yellow-800'
    }
  }

  const sendMessage = () => {
    if (!newMessage.trim()) return
    // In real app, this would send to API
    setNewMessage('')
  }

  const startListening = () => {
    setIsListening(true)
    // In real app, this would start speech recognition
    setTimeout(() => setIsListening(false), 3000)
  }

  const selectedConversationData = conversations.find(c => c.id === selectedConversation)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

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
                  <BreadcrumbPage>Avatar Conversations</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="flex flex-1 gap-6 p-6 pt-0">
          {/* Conversations Sidebar */}
          <div className="w-80 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">Active Conversations</h2>
              <Button size="sm">
                <MessageSquare className="w-4 h-4 mr-2" />
                New Chat
              </Button>
            </div>

            <div className="space-y-2">
              {conversations.map((conversation) => (
                <Card
                  key={conversation.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedConversation === conversation.id ? 'ring-2 ring-blue-500' : ''
                  }`}
                  onClick={() => setSelectedConversation(conversation.id)}
                >
                  <CardContent className="pt-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-sm">{conversation.studentName}</h4>
                      <Badge className={getStatusColor(conversation.status)} size="sm">
                        {conversation.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{conversation.subject}</p>
                    <p className="text-xs text-gray-500 truncate">{conversation.lastMessage}</p>
                    <div className="flex justify-between text-xs text-gray-500 mt-2">
                      <span>{conversation.startTime}</span>
                      <span>{conversation.duration}min</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Main Chat Area */}
          <div className="flex-1 flex flex-col">
            {!selectedConversationData ? (
              <Card className="flex-1">
                <CardContent className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a Conversation</h3>
                    <p className="text-gray-600">
                      Choose a conversation from the sidebar to view the chat history
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <>
                {/* Chat Header */}
                <Card className="mb-4">
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                          {selectedConversationData.studentName.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <h3 className="font-semibold">{selectedConversationData.studentName}</h3>
                          <p className="text-sm text-gray-600">
                            with {selectedConversationData.avatarName} • {selectedConversationData.subject}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Volume2 className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                </Card>

                {/* Messages Area */}
                <Card className="flex-1 flex flex-col">
                  <CardContent className="flex-1 p-4">
                    <ScrollArea className="h-96">
                      <div className="space-y-4">
                        {messages.map((message) => (
                          <div
                            key={message.id}
                            className={`flex ${
                              message.sender === 'student' ? 'justify-end' : 'justify-start'
                            }`}
                          >
                            <div
                              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                                message.sender === 'student'
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-gray-100 text-gray-900'
                              }`}
                            >
                              <div className="flex items-center gap-2 mb-1">
                                {message.sender === 'avatar' ? (
                                  <Bot className="w-4 h-4" />
                                ) : (
                                  <User className="w-4 h-4" />
                                )}
                                <span className="text-xs opacity-75">{message.timestamp}</span>
                                {message.audioUrl && (
                                  <Button size="sm" variant="ghost" className="h-auto p-1">
                                    <Play className="w-3 h-3" />
                                  </Button>
                                )}
                              </div>
                              <p className="text-sm">{message.content}</p>
                            </div>
                          </div>
                        ))}
                        <div ref={messagesEndRef} />
                      </div>
                    </ScrollArea>
                  </CardContent>

                  {/* Message Input */}
                  <div className="border-t p-4">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Type your message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                        className="flex-1"
                      />
                      <Button
                        onClick={startListening}
                        variant={isListening ? "destructive" : "outline"}
                        size="sm"
                      >
                        {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                      </Button>
                      <Button onClick={sendMessage} disabled={!newMessage.trim()}>
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </>
            )}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
