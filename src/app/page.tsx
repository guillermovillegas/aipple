"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Mic, Volume2 } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Minimal Header */}
      <header className="border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-semibold">Aipple</h1>
            <Link href="/educator">
              <Button>
                <Mic className="w-4 h-4 mr-2" />
                Try Voice Demo
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center space-y-8">
          {/* Hero */}
          <div className="space-y-4">
            <h2 className="text-4xl font-bold text-gray-900">
              AI Learning Companion
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Speak to your personal AI tutor. Get instant help with any subject.
            </p>
          </div>

          {/* Voice Demo */}
          <div className="bg-gray-50 rounded-lg p-8 border">
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <Volume2 className="w-8 h-8 text-blue-600" />
                </div>
              </div>
              <h3 className="text-lg font-medium">Try Voice Interaction</h3>
              <p className="text-gray-600">Click the button above to experience voice-based learning</p>
              <Link href="/educator">
                <Button size="lg" className="mt-4">
                  Start Learning
                </Button>
              </Link>
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-2 gap-8 mt-16">
            <div className="text-center space-y-2">
              <Mic className="w-8 h-8 mx-auto text-blue-600" />
              <h4 className="font-medium">Voice Interaction</h4>
              <p className="text-sm text-gray-600">Speak naturally with your AI tutor</p>
            </div>
            <div className="text-center space-y-2">
              <Volume2 className="w-8 h-8 mx-auto text-green-600" />
              <h4 className="font-medium">Instant Responses</h4>
              <p className="text-sm text-gray-600">Get immediate help and explanations</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
