import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import {
  Search,
  Book,
  Code,
  HelpCircle,
  Play,
  FileText,
  Zap,
  Users,
  Settings,
  ArrowRight,
  ChevronRight,
  ExternalLink
} from "lucide-react"

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <Link href="/" className="text-2xl font-bold text-gray-900">
              AI Learning Companion
            </Link>
            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-600 hover:text-gray-900">Home</Link>
              <Link href="/about" className="text-gray-600 hover:text-gray-900">About</Link>
              <Link href="/docs" className="text-blue-600 font-medium">Documentation</Link>
              <Link href="/contact" className="text-gray-600 hover:text-gray-900">Contact</Link>
            </nav>
            <Link href="/dashboard">
              <Button>Go to Dashboard</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Documentation & <span className="text-blue-600">Guides</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Everything you need to know about implementing and using AI Learning Companion
            in your educational environment.
          </p>

          {/* Search */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Search documentation..."
              className="pl-10 py-3 text-lg"
            />
          </div>
        </div>

        {/* Quick Start */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Quick Start</h2>
            <p className="text-lg text-gray-600">
              Get up and running with AI Learning Companion in minutes
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card className="text-center">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Play className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Getting Started</h3>
                <p className="text-gray-600 mb-4">
                  Set up your account and configure your first learning environment
                </p>
                <Button>
                  Start Guide
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">First Video Upload</h3>
                <p className="text-gray-600 mb-4">
                  Learn how to upload and process your first educational video
                </p>
                <Button>
                  Upload Guide
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Student Management</h3>
                <p className="text-gray-600 mb-4">
                  Add students and create personalized learning experiences
                </p>
                <Button>
                  Student Guide
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Documentation Sections */}
        <div className="grid gap-12 lg:grid-cols-3">
          {/* Main Documentation */}
          <div className="lg:col-span-2 space-y-8">
            {/* User Guides */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Book className="w-5 h-5" />
                  User Guides
                </CardTitle>
                <CardDescription>
                  Step-by-step guides for educators and administrators
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-blue-600" />
                      <div>
                        <h4 className="font-semibold">Creating Student Accounts</h4>
                        <p className="text-sm text-gray-600">Learn how to add and manage student profiles</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <Zap className="w-5 h-5 text-green-600" />
                      <div>
                        <h4 className="font-semibold">AI Video Processing</h4>
                        <p className="text-sm text-gray-600">Process videos with AI analysis and enhancement</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <Settings className="w-5 h-5 text-purple-600" />
                      <div>
                        <h4 className="font-semibold">Customizing Learning Paths</h4>
                        <p className="text-sm text-gray-600">Create personalized learning experiences</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-orange-600" />
                      <div>
                        <h4 className="font-semibold">Viewing Analytics</h4>
                        <p className="text-sm text-gray-600">Understand student progress and engagement</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* API Documentation */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="w-5 h-5" />
                  API Reference
                </CardTitle>
                <CardDescription>
                  Technical documentation for developers and integrations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <Code className="w-5 h-5 text-blue-600" />
                      <div>
                        <h4 className="font-semibold">REST API Overview</h4>
                        <p className="text-sm text-gray-600">Complete API reference with examples</p>
                        <Badge variant="outline" className="mt-1">v2.1</Badge>
                      </div>
                    </div>
                    <ExternalLink className="w-5 h-5 text-gray-400" />
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <Zap className="w-5 h-5 text-green-600" />
                      <div>
                        <h4 className="font-semibold">Webhooks</h4>
                        <p className="text-sm text-gray-600">Real-time event notifications</p>
                        <Badge variant="outline" className="mt-1">Beta</Badge>
                      </div>
                    </div>
                    <ExternalLink className="w-5 h-5 text-gray-400" />
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <Settings className="w-5 h-5 text-purple-600" />
                      <div>
                        <h4 className="font-semibold">SDKs & Libraries</h4>
                        <p className="text-sm text-gray-600">Official client libraries</p>
                        <div className="flex gap-1 mt-1">
                          <Badge variant="outline" className="text-xs">JavaScript</Badge>
                          <Badge variant="outline" className="text-xs">Python</Badge>
                          <Badge variant="outline" className="text-xs">Java</Badge>
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Feature Documentation */}
            <Card>
              <CardHeader>
                <CardTitle>Features & Capabilities</CardTitle>
                <CardDescription>
                  Detailed guides for AI Learning Companion features
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">Virtual Avatar Educator</h4>
                    <p className="text-sm text-gray-600 mb-3">
                      AI-powered virtual teachers that adapt to student needs
                    </p>
                    <Button variant="outline" size="sm">
                      Learn More
                    </Button>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">Gemini AI Integration</h4>
                    <p className="text-sm text-gray-600 mb-3">
                      Google's advanced AI models for content analysis
                    </p>
                    <Button variant="outline" size="sm">
                      Learn More
                    </Button>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">Live Video Analysis</h4>
                    <p className="text-sm text-gray-600 mb-3">
                      Real-time student engagement monitoring
                    </p>
                    <Button variant="outline" size="sm">
                      Learn More
                    </Button>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">Adaptive Learning</h4>
                    <p className="text-sm text-gray-600 mb-3">
                      Personalized learning paths that evolve
                    </p>
                    <Button variant="outline" size="sm">
                      Learn More
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* FAQ */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5" />
                  Frequently Asked Questions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-1">How do I upload videos?</h4>
                    <p className="text-sm text-gray-600">
                      Use the video upload section in your dashboard. Supports MP4, MOV, and AVI formats up to 2GB.
                    </p>
                  </div>
                  <Separator />
                  <div>
                    <h4 className="font-semibold mb-1">What AI models are used?</h4>
                    <p className="text-sm text-gray-600">
                      We use Google's Gemini 2.5 Flash, Gemini Live API, and ElevenLabs for voice synthesis.
                    </p>
                  </div>
                  <Separator />
                  <div>
                    <h4 className="font-semibold mb-1">Is my data secure?</h4>
                    <p className="text-sm text-gray-600">
                      Yes, all data is encrypted and stored securely. We comply with FERPA and GDPR standards.
                    </p>
                  </div>
                  <Separator />
                  <div>
                    <h4 className="font-semibold mb-1">How does personalization work?</h4>
                    <p className="text-sm text-gray-600">
                      Our AI analyzes student performance and learning patterns to create customized experiences.
                    </p>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4">
                  View All FAQs
                </Button>
              </CardContent>
            </Card>

            {/* Support */}
            <Card>
              <CardHeader>
                <CardTitle>Need Help?</CardTitle>
                <CardDescription>
                  Get support from our team
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full">
                    <HelpCircle className="w-4 h-4 mr-2" />
                    Contact Support
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Users className="w-4 h-4 mr-2" />
                    Community Forum
                  </Button>
                  <Button variant="outline" className="w-full">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Status Page
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Updates */}
            <Card>
              <CardHeader>
                <CardTitle>Latest Updates</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="text-sm">
                    <p className="font-semibold">v2.1.0 Released</p>
                    <p className="text-gray-600">Enhanced Gemini Live API integration</p>
                    <p className="text-xs text-gray-500">2 days ago</p>
                  </div>
                  <Separator />
                  <div className="text-sm">
                    <p className="font-semibold">New Voice Cloning Feature</p>
                    <p className="text-gray-600">Personalized virtual educators</p>
                    <p className="text-xs text-gray-500">1 week ago</p>
                  </div>
                  <Separator />
                  <div className="text-sm">
                    <p className="font-semibold">API Improvements</p>
                    <p className="text-gray-600">Faster response times and better reliability</p>
                    <p className="text-xs text-gray-500">2 weeks ago</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90">
            Transform your teaching with AI-powered educational tools
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
                Start Free Trial
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-blue-600">
                Contact Sales
              </Button>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <h3 className="text-lg font-semibold mb-4">AI Learning Companion</h3>
              <p className="text-gray-400">
                Revolutionizing education with AI-powered personalized learning experiences.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Documentation</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Getting Started</a></li>
                <li><a href="#" className="hover:text-white">API Reference</a></li>
                <li><a href="#" className="hover:text-white">User Guides</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Community</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/about" className="hover:text-white">About Us</Link></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 AI Learning Companion. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
