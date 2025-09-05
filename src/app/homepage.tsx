"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Brain,
  Sparkles,
  Users,
  Video,
  Zap,
  Play,
  Star,
  Heart,
  Smile,
  BookOpen,
  Trophy,
  Target,
  CheckCircle,
  ArrowRight,
  Mic,
  Volume2
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-gray-900">Virtual Avatar Educator</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="outline" className="hidden sm:inline-flex">
                  Dashboard
                </Button>
              </Link>
              <Link href="/dashboard/avatar-educator">
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  Try Demo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Revolutionary AI Education Technology
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
              Your Personal AI Teacher
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                That Sounds Like You
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Experience the future of education with voice-cloned AI tutors that provide personalized,
              one-on-one attention to every student, 24/7.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/dashboard/avatar-educator">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8 py-4 text-lg">
                  <Play className="w-5 h-5 mr-2" />
                  Experience the Demo
                </Button>
              </Link>
              <Link href="/dashboard/live-insights">
                <Button size="lg" variant="outline" className="px-8 py-4 text-lg">
                  <Zap className="w-5 h-5 mr-2" />
                  See Live Insights
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Virtual Avatar Educators?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Combining the best of human teaching with AI's limitless potential
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-2 border-blue-200 hover:border-blue-300 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Mic className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle>Voice Cloning Technology</CardTitle>
                <CardDescription>
                  AI tutors that sound exactly like your favorite teacher, creating authentic learning experiences.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 border-purple-200 hover:border-purple-300 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <Brain className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle>Personalized Learning</CardTitle>
                <CardDescription>
                  Every student gets a custom AI tutor that adapts to their learning style and pace.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 border-green-200 hover:border-green-300 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle>Real-Time Engagement</CardTitle>
                <CardDescription>
                  Live monitoring and instant feedback during video lessons and interactive sessions.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Revolutionize Education?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Join thousands of educators already transforming their classrooms with AI-powered personalized learning.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard/avatar-educator">
              <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                <Play className="w-5 h-5 mr-2" />
                Start Your Demo
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600 px-8 py-4 text-lg">
                <Users className="w-5 h-5 mr-2" />
                Explore Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
