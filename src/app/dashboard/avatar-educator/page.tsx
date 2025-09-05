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
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  Mic,
  MicOff,
  Play,
  Pause,
  Bot,
  Volume2,
  VolumeX,
  Sparkles,
  Star,
  Heart,
  Smile,
  Sun,
  BookOpen,
  Trophy,
  Target,
  CheckCircle,
  Zap,
  Send,
  MessageSquare,
  RefreshCw
} from "lucide-react"
import { getCurrentWeekFocus, getLessonPlan } from "@/lib/seed-data"
import { LiveKitVoice } from "@/components/livekit-voice"

interface WeeklyFocus {
  theme: string
  focus_areas: string[]
  activities: any
}

interface LessonPlan {
  title: string
  subject: string
  learning_objectives: string[]
  content_outline: any
}

export default function AvatarEducatorPage() {
  const [activeView, setActiveView] = useState<'welcome' | 'lesson' | 'quiz' | 'voice' | 'chat'>('welcome')
  const [isRecording, setIsRecording] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [currentLesson, setCurrentLesson] = useState<LessonPlan | null>(null)
  const [weeklyFocus, setWeeklyFocus] = useState<WeeklyFocus | null>(null)
  const [studentProgress, setStudentProgress] = useState(25)
  const [currentActivity, setCurrentActivity] = useState('')
  const [avatarMood, setAvatarMood] = useState<'happy' | 'thinking' | 'excited' | 'proud'>('happy')
  const [showCelebration, setShowCelebration] = useState(false)
  const [voiceTraining, setVoiceTraining] = useState({
    status: 'ready' as 'pending' | 'recording' | 'training' | 'ready' | 'failed',
    samples: 3,
    progress: 100
  })
  const [chatMessages, setChatMessages] = useState<Array<{
    id: string
    sender: 'student' | 'avatar'
    content: string
    timestamp: string
  }>>([])
  const [currentMessage, setCurrentMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  // Helper functions
  const startLesson = () => {
    setActiveView('lesson')
    setCurrentActivity('Starting lesson...')
    const lessonMessage = currentLesson
      ? `Great! Let's start our ${currentLesson.subject} lesson: ${currentLesson.title}. ${currentLesson.learning_objectives[0]}`
      : "Great! Let's start our lesson together!"
    speakText(lessonMessage)
  }

  const startQuiz = () => {
    setActiveView('quiz')
    setCurrentActivity('Starting quiz...')
    const quizMessage = currentLesson
      ? `Perfect! Let's test your understanding of ${currentLesson.subject}. I'll ask you some questions about what we've learned.`
      : "Perfect! Let's take a quiz to test your knowledge!"
    speakText(quizMessage)
  }

  const celebrateSuccess = () => {
    setShowCelebration(true)
    setAvatarMood('proud')
    setStudentProgress(Math.min(100, studentProgress + 10))

    setTimeout(() => {
      setShowCelebration(false)
      setAvatarMood('happy')
    }, 3000)
  }

  // Speech synthesis function
  const speakText = (text: string) => {
    if (speechSynthesisRef.current && typeof window !== 'undefined') {
      // Cancel any ongoing speech
      speechSynthesisRef.current.cancel()

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.9 // Slightly slower for educational content
      utterance.pitch = 1.1 // Slightly higher pitch for friendliness
      utterance.volume = 0.8

      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)
      utterance.onerror = () => setIsSpeaking(false)

      speechSynthesisRef.current.speak(utterance)
    }
  }

  // Get lesson-based response
  const getLessonBasedResponse = async (command: string) => {
    const lowerCommand = command.toLowerCase()

    // Try to match with lesson content
    if (weeklyFocus && currentLesson) {
      if (lowerCommand.includes('explain') || lowerCommand.includes('help')) {
        const lessonObjective = currentLesson.learning_objectives[0] || 'understand the key concepts'
        return `I'd be happy to help you ${lessonObjective}. Let me explain this step by step. ${currentLesson.learning_objectives.join(' Also, we need to ')}`
      }

      if (lowerCommand.includes('quiz') || lowerCommand.includes('test')) {
        return `Great! Let's test your understanding of ${currentLesson.subject}. I'll ask you some questions about ${weeklyFocus.theme.toLowerCase()}.`
      }

      if (lowerCommand.includes('progress') || lowerCommand.includes('how am i doing')) {
        return `You're doing fantastic! You've completed ${studentProgress}% of our weekly focus on ${weeklyFocus.theme}. Keep up the excellent work!`
      }

      // Subject-specific responses
      if (currentLesson.subject.toLowerCase().includes('math') || currentLesson.subject.toLowerCase().includes('mathematics')) {
        if (lowerCommand.includes('fraction') || lowerCommand.includes('fractions')) {
          return `Fractions are wonderful! They're all about dividing things into equal parts. Think of a pizza cut into 8 slices - each slice represents 1/8 of the whole pizza. What would you like to know about fractions?`
        }
        if (lowerCommand.includes('number') || lowerCommand.includes('count')) {
          return `Numbers are the foundation of mathematics! We use them to count, measure, and solve problems. Let's explore some interesting number patterns together!`
        }
      }

      if (currentLesson.subject.toLowerCase().includes('science')) {
        if (lowerCommand.includes('plant') || lowerCommand.includes('photosynthesis')) {
          return `Plants are amazing! Through photosynthesis, they use sunlight, water, and carbon dioxide to make their own food and produce oxygen for us to breathe. It's like a natural solar-powered factory!`
        }
        if (lowerCommand.includes('experiment') || lowerCommand.includes('experiment')) {
          return `Science experiments are so much fun! They help us discover how the world works. Would you like to learn about designing your own experiment?`
        }
      }
    }

    // Weekly focus specific responses
    if (weeklyFocus && lowerCommand.includes(weeklyFocus.theme.toLowerCase())) {
      return `Our weekly focus on ${weeklyFocus.theme} is really exciting! We're exploring ${weeklyFocus.focus_areas.join(' and ')}. What aspect interests you most?`
    }

    // Default responses
    if (lowerCommand.includes('hello') || lowerCommand.includes('hi')) {
      return `Hello there! I'm your Virtual Avatar Educator. I'm here to help you learn about ${weeklyFocus?.theme || 'mathematics and science'}. What would you like to explore today?`
    }

    if (lowerCommand.includes('thank')) {
      return `You're very welcome! I'm glad I could help you learn something new today. Remember, learning is an exciting adventure!`
    }

    if (lowerCommand.includes('what can you') || lowerCommand.includes('what do you')) {
      return `I can help you learn about ${weeklyFocus?.theme || 'various subjects'}, answer questions about our lessons, give you quizzes, and track your progress. Just tell me what you'd like to do!`
    }

    return `That's interesting! I'm here to help you learn about ${weeklyFocus?.theme || 'various subjects'}. Try asking me about our current lesson, taking a quiz, or checking your progress!`
  }

  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)
  const recognitionRef = useRef<any>(null)
  const speechSynthesisRef = useRef<SpeechSynthesis | null>(null)

  // Initialize speech recognition and synthesis
  useEffect(() => {
    if (typeof window !== 'undefined') {
      speechSynthesisRef.current = window.speechSynthesis

      // Initialize speech recognition if available
      if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
        recognitionRef.current = new SpeechRecognition()
        recognitionRef.current.continuous = false
        recognitionRef.current.interimResults = false
        recognitionRef.current.lang = 'en-US'

        recognitionRef.current.onstart = () => {
          setIsListening(true)
        }

        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript
          setCurrentMessage(transcript)
          processVoiceCommand(transcript)
        }

        recognitionRef.current.onend = () => {
          setIsListening(false)
        }

        recognitionRef.current.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error)
          setIsListening(false)
        }
      }
    }

    // Load initial data and speak welcome message
    loadInitialData().then(() => {
      setTimeout(() => {
        const welcomeMessage = weeklyFocus
          ? `Hello! Welcome to our learning adventure focused on ${weeklyFocus.theme}. I'm your Virtual Avatar Educator, ready to help you learn and have fun!`
          : "Hello! I'm your Virtual Avatar Educator. I'm here to help you learn in a fun and exciting way!"

        speakText(welcomeMessage)
      }, 2000) // Wait 2 seconds after page loads
    })
  }, [])

  const loadInitialData = async () => {
    try {
      const weeklyData = await getCurrentWeekFocus()
      setWeeklyFocus(weeklyData)

      const lessonData = await getLessonPlan('Mathematics', '3rd Grade')
      setCurrentLesson(lessonData)
    } catch (error) {
      console.error('Error loading initial data:', error)
    }
  }

  const processVoiceCommand = async (command: string) => {
    const lowerCommand = command.toLowerCase()

    // Add student message to chat
    const studentMessage = {
      id: Date.now().toString(),
      sender: 'student' as const,
      content: command,
      timestamp: new Date().toLocaleTimeString()
    }
    setChatMessages(prev => [...prev, studentMessage])

    setIsTyping(true)
    setAvatarMood('thinking')

    // Simulate AI processing delay
    setTimeout(async () => {
      // Get lesson-based response
      const response = await getLessonBasedResponse(command)

      // Handle specific commands that change views
      if (lowerCommand.includes('start lesson') || lowerCommand.includes('begin lesson')) {
        setActiveView('lesson')
        setCurrentActivity('Starting lesson...')
      } else if (lowerCommand.includes('take quiz') || lowerCommand.includes('start quiz')) {
        setActiveView('quiz')
        setCurrentActivity('Starting quiz...')
      }

      // Add AI response to chat
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'avatar' as const,
        content: response,
        timestamp: new Date().toLocaleTimeString()
      }
      setChatMessages(prev => [...prev, aiMessage])

      // Speak the response
      speakText(response)

      setIsTyping(false)
      setAvatarMood('happy')
    }, 1000 + Math.random() * 2000)
  }


  const startVoiceListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.start()
    } else {
      alert('Speech recognition is not supported in your browser. Please use a modern browser like Chrome or Edge.')
    }
  }

  const sendTextMessage = () => {
    if (currentMessage.trim()) {
      processVoiceCommand(currentMessage)
      setCurrentMessage('')
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      sendTextMessage()
    }
  }

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      audioChunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data)
      }

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' })
        handleAudioUpload(audioBlob)
      }

      mediaRecorder.start()
      setIsRecording(true)
      setVoiceTraining(prev => ({ ...prev, status: 'recording' }))
    } catch (error) {
      console.error('Error starting recording:', error)
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
      setVoiceTraining(prev => ({
        ...prev,
        status: 'training',
        samples: prev.samples + 1,
        progress: Math.min(100, prev.progress + 20)
      }))
    }
  }

  const handleAudioUpload = async (audioBlob: Blob) => {
    try {
      const formData = new FormData()
      formData.append('teacherId', 'teacher_123') // In real app, get from auth
      formData.append('voiceName', 'Dr. Sarah Johnson Voice')
      formData.append('audioFiles', audioBlob, 'sample.wav')

      const response = await fetch('/api/avatar-educator/voice-clone', {
        method: 'POST',
        body: formData
      })

      const result = await response.json()

      if (result.success) {
        setVoiceTraining(prev => ({ ...prev, status: 'ready' }))
        console.log('Voice cloned successfully:', result)
      }
    } catch (error) {
      console.error('Error uploading audio:', error)
      setVoiceTraining(prev => ({ ...prev, status: 'failed' }))
    }
  }

  const createVirtualEducator = async () => {
    try {
      const response = await fetch('/api/avatar-educator/agents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          teacherId: 'teacher_123',
          teacherName: 'Dr. Sarah Johnson',
          voiceId: voiceTraining.status === 'ready' ? 'voice_123' : undefined
        })
      })

      const result = await response.json()

      if (result.success) {
        console.log('Virtual educator created:', result)
        setActiveTab('converse')
      }
    } catch (error) {
      console.error('Error creating virtual educator:', error)
    }
  }

  const sendMessage = async () => {
    if (!conversation.trim()) return

    setIsSpeaking(true)

    // Simulate AI response
    setTimeout(() => {
      setConversation('')
      setIsSpeaking(false)
    }, 3000)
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
                  <BreadcrumbPage>Virtual Avatar Educator</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
          {/* Welcome Screen */}
          {activeView === 'welcome' && (
            <div className="flex flex-col items-center justify-center min-h-[80vh] p-8">
              {/* Avatar */}
              <div className="relative mb-8">
                <div className={`w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-6xl transition-all duration-500 ${
                  avatarMood === 'happy' ? 'animate-bounce' :
                  avatarMood === 'excited' ? 'animate-pulse' :
                  avatarMood === 'proud' ? 'scale-110' : ''
                }`}>
                  {avatarMood === 'happy' && <Smile className="w-16 h-16" />}
                  {avatarMood === 'thinking' && <Bot className="w-16 h-16" />}
                  {avatarMood === 'excited' && <Sparkles className="w-16 h-16" />}
                  {avatarMood === 'proud' && <Trophy className="w-16 h-16" />}
                </div>

                {/* Speaking Animation */}
                {isSpeaking && (
                  <div className="absolute -top-2 -right-2">
                    <div className="flex gap-1">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="w-2 h-2 bg-yellow-400 rounded-full animate-ping"
                          style={{ animationDelay: `${i * 0.2}s` }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Celebration Effect */}
                {showCelebration && (
                  <div className="absolute -top-4 -left-4">
                    <div className="flex gap-1">
                      <Star className="w-6 h-6 text-yellow-400 animate-spin" />
                      <Sparkles className="w-6 h-6 text-purple-400 animate-bounce" />
                      <Heart className="w-6 h-6 text-pink-400 animate-pulse" />
                    </div>
                  </div>
                )}
              </div>

              {/* Welcome Message */}
              <div className="text-center mb-8 max-w-2xl">
                <h1 className="text-4xl font-bold text-gray-800 mb-4">
                  🌟 Welcome to Math Adventures! 🌟
                </h1>
                <p className="text-xl text-gray-600 mb-6">
                  Hi! I'm your Virtual Avatar Educator. I'm here to help you learn math in a fun and exciting way!
                </p>
                {weeklyFocus && (
                  <div className="bg-white rounded-lg p-6 shadow-lg mb-6">
                    <h2 className="text-2xl font-bold text-purple-600 mb-2">
                      📅 This Week's Focus: {weeklyFocus.theme}
                    </h2>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {weeklyFocus.focus_areas.map((area, index) => (
                        <Badge key={index} variant="secondary" className="bg-blue-100 text-blue-800">
                          {area}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Progress Bar */}
              <div className="w-full max-w-md mb-8">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Your Progress</span>
                  <span>{studentProgress}%</span>
                </div>
                <Progress value={studentProgress} className="h-3" />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mb-8">
                <Button
                  onClick={startLesson}
                  size="lg"
                  className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 text-lg rounded-full shadow-lg transform hover:scale-105 transition-all"
                >
                  <BookOpen className="w-6 h-6 mr-2" />
                  Start Lesson
                </Button>
                <Button
                  onClick={startQuiz}
                  size="lg"
                  className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 text-lg rounded-full shadow-lg transform hover:scale-105 transition-all"
                >
                  <Target className="w-6 h-6 mr-2" />
                  Take Quiz
                </Button>
              </div>

                                        {/* Voice Control */}
                          <div className="flex flex-col gap-4">
                            <div className="flex gap-4">
                              <Button
                                onClick={startVoiceListening}
                                disabled={isListening}
                                size="lg"
                                variant={isListening ? "destructive" : "outline"}
                                className="px-6 py-3 rounded-full"
                              >
                                <Mic className={`w-5 h-5 mr-2 ${isListening ? 'animate-pulse' : ''}`} />
                                {isListening ? 'Listening...' : 'Voice Commands'}
                              </Button>
                                                          <Button
                              onClick={() => speakText('Hello! Try saying "start lesson" or "take quiz" to get started! You can also ask me questions about our current lesson.')}
                              size="lg"
                              variant="outline"
                              className="px-6 py-3 rounded-full"
                            >
                              <Volume2 className="w-5 h-5 mr-2" />
                              Help
                            </Button>
                              <Button
                                onClick={() => setActiveView('chat')}
                                size="lg"
                                variant="outline"
                                className="px-6 py-3 rounded-full"
                              >
                                <MessageSquare className="w-5 h-5 mr-2" />
                                Chat Mode
                              </Button>
                            </div>

                            {/* LiveKit Voice Interaction */}
                            <div className="mt-4">
                              <LiveKitVoice
                                serverUrl={process.env.NEXT_PUBLIC_LIVEKIT_URL || 'wss://your-livekit-server.livekit.cloud'}
                                token={process.env.NEXT_PUBLIC_LIVEKIT_TOKEN || 'your-livekit-token'}
                                onVoiceMessage={(message) => {
                                  setCurrentMessage(message)
                                  processVoiceCommand(message)
                                }}
                                onConnectionStateChange={(state) => {
                                  console.log('LiveKit connection state:', state)
                                }}
                              />
                            </div>
                          </div>

              {/* Activity Status */}
              {currentActivity && (
                <div className="mt-8 p-4 bg-white rounded-lg shadow-lg max-w-md">
                  <p className="text-lg font-medium text-gray-800">{currentActivity}</p>
                </div>
              )}
            </div>
          )}

          {/* Lesson View */}
          {activeView === 'lesson' && currentLesson && (
            <div className="p-8">
              <div className="max-w-4xl mx-auto">
                <Card className="mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-2xl">
                      <BookOpen className="w-8 h-8 text-green-600" />
                      {currentLesson.title}
                    </CardTitle>
                    <CardDescription className="text-lg">
                      {currentLesson.subject} - Let's explore fractions together!
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      {currentLesson.learning_objectives.map((objective, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <span>{objective}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Interactive Lesson Content */}
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="w-5 h-5 text-blue-600" />
                        Pizza Fraction Activity
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center">
                        <div className="text-6xl mb-4">🍕</div>
                        <p className="mb-4">Imagine you have a pizza cut into 8 equal slices...</p>
                        <Button onClick={celebrateSuccess} className="bg-green-500 hover:bg-green-600">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          I Understand!
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-purple-600" />
                        Learning Check
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <p className="font-medium">Quick Check: What is 3/8 of the pizza?</p>
                        <div className="grid grid-cols-2 gap-2">
                          {['3 slices', '8 slices', 'Half pizza', 'Quarter pizza'].map((option, index) => (
                            <Button
                              key={index}
                              variant="outline"
                              onClick={() => index === 0 && celebrateSuccess()}
                              className="text-left"
                            >
                              {option}
                            </Button>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex justify-center mt-8">
                  <Button onClick={() => setActiveView('welcome')} variant="outline" size="lg">
                    Back to Home
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Quiz View */}
          {activeView === 'quiz' && (
            <div className="p-8">
              <div className="max-w-2xl mx-auto">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-2xl">
                      <Target className="w-8 h-8 text-blue-600" />
                      Fraction Quiz Time!
                    </CardTitle>
                    <CardDescription className="text-lg">
                      Let's see what you've learned about fractions!
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-center">
                      <div className="text-6xl mb-4">🧠</div>
                      <p className="text-lg mb-6">Ready for your fraction quiz?</p>
                    </div>

                    <div className="space-y-4">
                      <div className="p-4 border-2 border-blue-200 rounded-lg">
                        <p className="font-medium mb-3">Question 1: What does the numerator represent?</p>
                        <div className="space-y-2">
                          {[
                            'The total number of parts',
                            'The number of parts you have ✓',
                            'The size of each part',
                            'The bottom number'
                          ].map((option, index) => (
                            <Button
                              key={index}
                              variant="outline"
                              onClick={() => index === 1 && celebrateSuccess()}
                              className="w-full text-left justify-start"
                            >
                              {option}
                            </Button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center">
                      <Button onClick={() => setActiveView('welcome')} variant="outline" size="lg">
                        Finish Quiz
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Voice Training View */}
          {activeView === 'voice' && (
            <div className="p-8">
              <div className="max-w-2xl mx-auto">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-2xl">
                      <Mic className="w-8 h-8 text-purple-600" />
                      Voice Training
                    </CardTitle>
                    <CardDescription className="text-lg">
                      Help me learn to sound like your teacher!
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center space-y-6">
                    <div className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center text-4xl transition-all ${
                      voiceTraining.status === 'ready' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                    }`}>
                      {voiceTraining.status === 'ready' ? <CheckCircle /> : <Mic />}
                    </div>

                    <div>
                      <p className="text-lg font-medium mb-2">Voice Training Status</p>
                      <p className="text-muted-foreground capitalize">{voiceTraining.status}</p>
                      <Progress value={voiceTraining.progress} className="mt-3" />
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-sm">
                        🎉 Great news! Your teacher's voice has been successfully trained.
                        I can now speak with their voice to make learning more personal and engaging!
                      </p>
                    </div>

                    <Button onClick={() => setActiveView('welcome')} variant="outline" size="lg">
                      Back to Learning
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Chat View */}
          {activeView === 'chat' && (
            <div className="p-8">
              <div className="max-w-4xl mx-auto">
                <Card className="h-[600px] flex flex-col">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageSquare className="w-6 h-6" />
                      Chat with Your Virtual Educator
                    </CardTitle>
                    <CardDescription>
                      Ask questions, get help, or just chat about learning
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="flex-1 flex flex-col">
                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto mb-4 space-y-4">
                      {chatMessages.length === 0 ? (
                        <div className="text-center py-8 text-gray-500">
                          <Bot className="w-12 h-12 mx-auto mb-4 opacity-50" />
                          <p>Start a conversation! Ask me anything about learning.</p>
                          <p className="text-sm mt-2">Try: "Help me with fractions" or "What's photosynthesis?"</p>
                        </div>
                      ) : (
                        chatMessages.map((message) => (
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
                              </div>
                              <p className="text-sm">{message.content}</p>
                            </div>
                          </div>
                        ))
                      )}

                      {isTyping && (
                        <div className="flex justify-start">
                          <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg">
                            <div className="flex items-center gap-2">
                              <Bot className="w-4 h-4" />
                              <div className="flex gap-1">
                                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Input */}
                    <div className="flex gap-2">
                      <Input
                        placeholder="Type your message..."
                        value={currentMessage}
                        onChange={(e) => setCurrentMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="flex-1"
                      />
                      <Button
                        onClick={startVoiceListening}
                        variant={isListening ? "destructive" : "outline"}
                        disabled={isTyping}
                      >
                        {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                      </Button>
                      <Button onClick={sendTextMessage} disabled={!currentMessage.trim() || isTyping}>
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>

                    {/* Voice Status */}
                    {isListening && (
                      <div className="mt-2 text-center">
                        <Badge variant="destructive" className="animate-pulse">
                          🎤 Listening... Speak now
                        </Badge>
                      </div>
                    )}

                    {isSpeaking && (
                      <div className="mt-2 text-center">
                        <Badge variant="secondary">
                          🔊 Speaking response
                        </Badge>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <div className="flex justify-center mt-4">
                  <Button onClick={() => setActiveView('welcome')} variant="outline">
                    Back to Home
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
