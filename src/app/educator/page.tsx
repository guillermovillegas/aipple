"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Mic, MicOff, Volume2, VolumeX, MessageSquare } from "lucide-react"

export default function EducatorPage() {
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [currentMessage, setCurrentMessage] = useState("")
  const [messages, setMessages] = useState<Array<{text: string, sender: 'user' | 'ai', timestamp: Date}>>([])
  const [isTyping, setIsTyping] = useState(false)

  const recognitionRef = useRef<any>(null)
  const speechSynthesisRef = useRef<SpeechSynthesis | null>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      speechSynthesisRef.current = window.speechSynthesis

      // Initialize speech recognition
      if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
        recognitionRef.current = new SpeechRecognition()
        recognitionRef.current.continuous = false
        recognitionRef.current.interimResults = false
        recognitionRef.current.lang = 'en-US'

        recognitionRef.current.onstart = () => setIsListening(true)
        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript
          setCurrentMessage(transcript)
          processVoiceCommand(transcript)
        }
        recognitionRef.current.onend = () => setIsListening(false)
        recognitionRef.current.onerror = () => setIsListening(false)
      }

      // Welcome message
      setTimeout(() => {
        speakText("Hello! I'm your AI learning companion. You can speak to me or type your questions. What would you like to learn about today?")
      }, 1000)
    }
  }, [])

  const speakText = (text: string) => {
    if (speechSynthesisRef.current && typeof window !== 'undefined') {
      speechSynthesisRef.current.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.9
      utterance.pitch = 1.1
      utterance.volume = 0.8

      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)
      utterance.onerror = () => setIsSpeaking(false)

      speechSynthesisRef.current.speak(utterance)
    }
  }

  const getAIResponse = (command: string): string => {
    const lowerCommand = command.toLowerCase()

    if (lowerCommand.includes('hello') || lowerCommand.includes('hi')) {
      return "Hello! I'm excited to help you learn today. What subject interests you?"
    }

    if (lowerCommand.includes('math') || lowerCommand.includes('mathematics')) {
      if (lowerCommand.includes('fraction') || lowerCommand.includes('fractions')) {
        return "Fractions are fascinating! A fraction represents a part of a whole. For example, 1/2 means one out of two equal parts. Would you like me to explain more about fractions?"
      }
      if (lowerCommand.includes('addition') || lowerCommand.includes('plus')) {
        return "Addition is combining numbers together. For example, 2 + 3 = 5. It's like putting things together. What addition problem would you like help with?"
      }
      return "Mathematics is the language of patterns and logic. I can help you with arithmetic, fractions, geometry, and more. What specific math topic interests you?"
    }

    if (lowerCommand.includes('science')) {
      if (lowerCommand.includes('plant') || lowerCommand.includes('photosynthesis')) {
        return "Photosynthesis is amazing! Plants use sunlight, water, and carbon dioxide to create food and release oxygen. It's like a natural solar-powered factory!"
      }
      return "Science helps us understand how the world works. I can explain biology, physics, chemistry, and more. What scientific topic would you like to explore?"
    }

    if (lowerCommand.includes('help') || lowerCommand.includes('what can you')) {
      return "I can help you learn about math, science, history, and many other subjects. You can speak to me or type your questions. Try asking about fractions, plants, or any topic you're curious about!"
    }

    if (lowerCommand.includes('thank')) {
      return "You're very welcome! I'm here whenever you want to learn something new. Keep asking questions!"
    }

    return "That's an interesting question! I can help you learn about many subjects. Try asking me about math, science, or tell me what topic you're studying right now."
  }

  const processVoiceCommand = (command: string) => {
    // Add user message
    const userMessage = { text: command, sender: 'user' as const, timestamp: new Date() }
    setMessages(prev => [...prev, userMessage])

    setIsTyping(true)

    // Simulate processing delay
    setTimeout(() => {
      const aiResponse = getAIResponse(command)
      const aiMessage = { text: aiResponse, sender: 'ai' as const, timestamp: new Date() }
      setMessages(prev => [...prev, aiMessage])

      // Speak the response
      speakText(aiResponse)
      setIsTyping(false)
    }, 1000 + Math.random() * 2000)
  }

  const handleVoiceInput = () => {
    if (recognitionRef.current) {
      recognitionRef.current.start()
    }
  }

  const handleTextSubmit = () => {
    if (currentMessage.trim()) {
      processVoiceCommand(currentMessage)
      setCurrentMessage("")
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleTextSubmit()
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-semibold">Aipple - AI Learning</h1>
            <div className="flex items-center space-x-2">
              {isSpeaking && <Volume2 className="w-5 h-5 text-green-600 animate-pulse" />}
              <span className="text-sm text-gray-600">
                {isSpeaking ? 'Speaking...' : 'Ready to help'}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Voice Interface */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-blue-100 rounded-full mb-4">
            <Volume2 className={`w-12 h-12 ${isSpeaking ? 'text-green-600 animate-pulse' : 'text-blue-600'}`} />
          </div>
          <h2 className="text-2xl font-bold mb-2">Your AI Learning Companion</h2>
          <p className="text-gray-600">Speak or type your questions</p>
        </div>

        {/* Chat Messages */}
        <div className="space-y-4 mb-8 max-h-96 overflow-y-auto">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.sender === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}
              >
                <p className="text-sm">{message.text}</p>
                <p className="text-xs opacity-70 mt-1">
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input Controls */}
        <Card className="p-6">
          <CardContent className="space-y-4">
            {/* Voice Input */}
            <div className="flex justify-center">
              <Button
                onClick={handleVoiceInput}
                disabled={isListening}
                size="lg"
                className={`w-16 h-16 rounded-full ${
                  isListening ? 'bg-red-600 hover:bg-red-700 animate-pulse' : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                {isListening ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
              </Button>
            </div>

            {isListening && (
              <p className="text-center text-red-600 font-medium">Listening... Speak now</p>
            )}

            {/* Text Input */}
            <div className="flex space-x-2">
              <Input
                placeholder="Type your question here..."
                value={currentMessage}
                onChange={(e) => setCurrentMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1"
              />
              <Button onClick={handleTextSubmit} disabled={!currentMessage.trim()}>
                <MessageSquare className="w-4 h-4 mr-2" />
                Send
              </Button>
            </div>

            {/* Quick Topics */}
            <div className="flex flex-wrap gap-2 justify-center">
              {['Math Help', 'Science Facts', 'History', 'What can you do?'].map((topic) => (
                <Button
                  key={topic}
                  variant="outline"
                  size="sm"
                  onClick={() => processVoiceCommand(topic)}
                >
                  {topic}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

