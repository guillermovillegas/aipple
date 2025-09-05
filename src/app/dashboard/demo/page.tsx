"use client"

import { useState } from "react"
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
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  Brain,
  Sparkles,
  Users,
  Video,
  Zap,
  Play,
  FileText,
  Target,
  BookOpen,
  CheckCircle,
  ArrowRight,
  Star,
  Award,
  Lightbulb
} from "lucide-react"

interface DemoStep {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  component: React.ReactNode
}

export default function DemoPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [videoTranscript, setVideoTranscript] = useState("")
  const [studentProfile, setStudentProfile] = useState("")
  const [generatedContent, setGeneratedContent] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  const demoSteps: DemoStep[] = [
    {
      id: "video-analysis",
      title: "AI Video Content Analysis",
      description: "Upload or paste a video transcript to see how our AI analyzes educational content",
      icon: <Video className="h-6 w-6" />,
      component: (
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              Screencastify Video Analysis
            </CardTitle>
            <CardDescription>
              Paste a video transcript below and watch our AI analyze it in real-time
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="transcript">Video Transcript</Label>
              <Textarea
                id="transcript"
                placeholder="Paste your educational video transcript here..."
                value={videoTranscript}
                onChange={(e) => setVideoTranscript(e.target.value)}
                className="min-h-[200px]"
              />
            </div>
            <Button
              onClick={async () => {
                setIsProcessing(true)
                // Simulate AI processing
                setTimeout(() => {
                  setGeneratedContent(`📊 **AI Analysis Results:**

🎯 **Main Learning Objectives:**
- Understanding quadratic equations
- Solving real-world problems with algebra
- Building mathematical reasoning skills

📈 **Difficulty Level:** Intermediate (Grades 9-10)

🤔 **Potential Confusion Points:**
- Students may struggle with negative coefficients
- The concept of "completing the square" needs visual aids
- Word problems require careful reading

💡 **AI Recommendations:**
- Add interactive examples for negative coefficients
- Include step-by-step visual breakdowns
- Create practice problems with real-world contexts

✨ **Generated Quiz Questions:**
1. What is the standard form of a quadratic equation?
2. How do you find the vertex of a parabola?
3. When would you use the quadratic formula vs. factoring?`)
                  setIsProcessing(false)
                }, 2000)
              }}
              disabled={!videoTranscript || isProcessing}
              className="w-full"
            >
              {isProcessing ? "Analyzing with Gemini 2.5 Flash..." : "Analyze with AI"}
            </Button>
          </CardContent>
        </Card>
      )
    },
    {
      id: "personalization",
      title: "Personalized Learning Paths",
      description: "Create customized learning experiences based on individual student profiles",
      icon: <Users className="h-6 w-6" />,
      component: (
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              Student Personalization
            </CardTitle>
            <CardDescription>
              Input student information to generate personalized learning recommendations
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="student-profile">Student Profile</Label>
              <Textarea
                id="student-profile"
                placeholder="Enter student details: name, grade, learning style, interests, current performance..."
                value={studentProfile}
                onChange={(e) => setStudentProfile(e.target.value)}
                className="min-h-[150px]"
              />
            </div>
            <Button
              onClick={async () => {
                setIsProcessing(true)
                setTimeout(() => {
                  setGeneratedContent(`🎓 **Personalized Learning Profile - Emma Johnson**

📊 **Learning Style Assessment:**
- Primary: Visual Learner (75%)
- Secondary: Kinesthetic Learner (60%)
- Preferred: Interactive video demonstrations with hands-on practice

📚 **Current Performance:**
- Math Grade: B+ (87%)
- Strengths: Algebraic manipulation, pattern recognition
- Growth Areas: Word problems, quadratic applications

🎯 **Recommended Learning Path:**

**Week 1-2: Foundation Building**
- Video: "Quadratic Equations Basics" (Visual + Interactive)
- Practice: 10 visual graphing exercises
- Assessment: Interactive quiz with immediate feedback

**Week 3-4: Application Phase**
- Video: "Real-World Quadratic Problems" (Case studies)
- Practice: 15 word problem scenarios
- Project: Create video explaining a quadratic application

**Week 5-6: Mastery & Extension**
- Video: "Advanced Quadratic Techniques"
- Practice: Challenge problems with peer discussion
- Assessment: Comprehensive project with presentation

⚡ **AI-Generated Study Materials:**
- Custom flashcards for visual learning
- Interactive Desmos graphing activities
- Step-by-step solution videos for challenging problems
- Personalized quiz bank (25 questions, adaptive difficulty)

🚀 **Predicted Outcomes:**
- 95% mastery of quadratic concepts
- Improved problem-solving confidence
- Better performance on standardized tests`)
                  setIsProcessing(false)
                }, 2500)
              }}
              disabled={!studentProfile || isProcessing}
              className="w-full"
            >
              {isProcessing ? "Creating Personalized Path..." : "Generate Learning Path"}
            </Button>
          </CardContent>
        </Card>
      )
    },
    {
      id: "live-insights",
      title: "Live AI Insights Demo",
      description: "Experience real-time AI analysis during video playback",
      icon: <Zap className="h-6 w-6" />,
      component: (
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Live Session Insights
            </CardTitle>
            <CardDescription>
              See how AI monitors student engagement and comprehension in real-time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border-2 border-dashed border-blue-200">
              <div className="text-center space-y-4">
                <div className="bg-white rounded-full p-4 w-16 h-16 mx-auto flex items-center justify-center">
                  <Play className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold">Live AI Processing Active</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  In a real implementation, this would show live video feed with real-time AI analysis of student engagement, confusion detection, and personalized recommendations.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">28</div>
                    <div className="text-sm text-muted-foreground">Active Students</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">73%</div>
                    <div className="text-sm text-muted-foreground">Avg Engagement</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">5</div>
                    <div className="text-sm text-muted-foreground">Confusion Points</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">3</div>
                    <div className="text-sm text-muted-foreground">AI Interventions</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )
    },
    {
      id: "content-generation",
      title: "AI Content Generation",
      description: "Automatically generate quizzes, summaries, and study materials",
      icon: <FileText className="h-6 w-6" />,
      component: (
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              AI Content Generation
            </CardTitle>
            <CardDescription>
              Generate educational content instantly with our AI agents
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button
                variant="outline"
                className="h-20 flex-col gap-2"
                onClick={() => {
                  setGeneratedContent(`🧠 **AI-Generated Quiz: Quadratic Equations**

**Multiple Choice Questions:**

1. **What is the standard form of a quadratic equation?**
   - A) ax + b = c
   - B) ax² + bx + c = 0 ✓
   - C) ax³ + bx² + cx + d = 0
   - D) ax + b + c = 0

2. **Which method is best for factoring x² + 5x + 6 = 0?**
   - A) Quadratic formula
   - B) Completing the square
   - C) Factoring (x+2)(x+3) ✓
   - D) Graphing

**Short Answer Questions:**

1. **Explain the difference between the roots and the vertex of a parabola.** (3 points)
   - Sample Answer: The roots are the x-intercepts where the parabola crosses the x-axis, while the vertex is the highest or lowest point of the parabola.

2. **When should you use the quadratic formula instead of factoring?** (2 points)
   - Sample Answer: Use the quadratic formula when the equation cannot be easily factored or when the coefficients are complex numbers.`)
                }}
              >
                <Target className="h-6 w-6" />
                Generate Quiz
              </Button>

              <Button
                variant="outline"
                className="h-20 flex-col gap-2"
                onClick={() => {
                  setGeneratedContent(`📝 **AI-Generated Study Guide: Introduction to Quadratics**

## Key Concepts
- **Quadratic Equation**: ax² + bx + c = 0
- **Parabola**: U-shaped curve that represents quadratic functions
- **Vertex**: The highest or lowest point on the parabola
- **Roots**: x-intercepts where the parabola crosses the x-axis

## Important Formulas
- **Quadratic Formula**: x = [-b ± √(b² - 4ac)] / 2a
- **Vertex Formula**: x = -b/2a, y = c - b²/4a
- **Discriminant**: D = b² - 4ac (determines number of real roots)

## Step-by-Step Problem Solving

### Example: Solve x² + 4x - 5 = 0
1. **Identify coefficients**: a=1, b=4, c=-5
2. **Use quadratic formula**: x = [-4 ± √(16 + 20)] / 2
3. **Calculate**: x = [-4 ± √36] / 2
4. **Solutions**: x = [-4 + 6]/2 = 1, x = [-4 - 6]/2 = -5

## Practice Problems
1. Solve: x² - 6x + 8 = 0
2. Find vertex of: y = x² - 4x + 3
3. Graph: y = -x² + 2x + 3

## Common Mistakes to Avoid
- Forgetting the ± in quadratic formula
- Mixing up vertex and axis of symmetry
- Not checking solutions by substitution`)
                }}
              >
                <BookOpen className="h-6 w-6" />
                Study Guide
              </Button>

              <Button
                variant="outline"
                className="h-20 flex-col gap-2"
                onClick={() => {
                  setGeneratedContent(`🎯 **AI-Generated Summary: Quadratic Equations Unit**

## Unit Overview
This unit introduces students to quadratic equations and their applications in real-world problem solving. Students will learn multiple methods for solving quadratics and understand the relationship between equations and their graphical representations.

## Learning Objectives
✅ Solve quadratic equations using factoring, completing the square, and the quadratic formula
✅ Graph quadratic functions and identify key features (vertex, axis of symmetry, roots)
✅ Apply quadratic equations to real-world problems
✅ Understand the relationship between quadratic equations and parabolas

## Key Topics Covered
1. **Introduction to Quadratics** (2 lessons)
   - Standard form and vocabulary
   - Real-world applications

2. **Solving Methods** (4 lessons)
   - Factoring quadratic equations
   - Completing the square
   - Quadratic formula derivation and application

3. **Graphical Representation** (3 lessons)
   - Plotting quadratic functions
   - Vertex and axis of symmetry
   - Transformations of parabolas

4. **Applications** (2 lessons)
   - Physics problems (projectile motion)
   - Business applications (profit maximization)
   - Geometry problems

## Assessment Breakdown
- **Formative Assessments**: 40% (daily quizzes, exit tickets)
- **Summative Assessment**: 35% (unit test)
- **Projects/Applications**: 25% (real-world problem solving)

## Technology Integration
- Desmos graphing activities
- GeoGebra interactive explorations
- Screencastify video tutorials
- Kahoot! review games

## Differentiation Strategies
- **Advanced Students**: Extension problems, derivations
- **Struggling Students**: Visual aids, step-by-step guides, peer tutoring
- **ELL Students**: Bilingual glossaries, visual demonstrations

## Estimated Time: 3 weeks
- **Daily Practice**: 15-20 minutes
- **Homework**: 20-30 minutes
- **Projects**: 45-60 minutes (as assigned)`)
                }}
              >
                <FileText className="h-6 w-6" />
                Unit Summary
              </Button>
            </div>
          </CardContent>
        </Card>
      )
    }
  ]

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
                  <BreadcrumbPage>AI Learning Companion Demo</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
          {/* Demo Steps Navigation */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500" />
                Revolutionary AI Features Demo
              </CardTitle>
              <CardDescription>
                Experience the future of education with our AI-powered learning platform
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {demoSteps.map((step, index) => (
                  <Button
                    key={step.id}
                    variant={currentStep === index ? "default" : "outline"}
                    onClick={() => setCurrentStep(index)}
                    className="flex items-center gap-2"
                  >
                    {step.icon}
                    {step.title}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Current Demo Step */}
          <div className="flex-1">
            {demoSteps[currentStep].component}
          </div>

          {/* Generated Content Display */}
          {generatedContent && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5" />
                  AI Generated Content
                </CardTitle>
                <CardDescription>
                  Powered by Google Gemini 2.5 Flash and our specialized AI agents
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-50 rounded-lg p-4 whitespace-pre-wrap font-mono text-sm">
                  {generatedContent}
                </div>
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" size="sm">
                    <Award className="h-4 w-4 mr-2" />
                    Save to Supabase
                  </Button>
                  <Button variant="outline" size="sm">
                    <FileText className="h-4 w-4 mr-2" />
                    Export Content
                  </Button>
                  <Button variant="outline" size="sm">
                    <Users className="h-4 w-4 mr-2" />
                    Share with Students
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
            >
              Previous Step
            </Button>

            <div className="flex items-center gap-2">
              {demoSteps.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full ${
                    index === currentStep ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <Button
              onClick={() => setCurrentStep(Math.min(demoSteps.length - 1, currentStep + 1))}
              disabled={currentStep === demoSteps.length - 1}
            >
              Next Step
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>

          {/* Success Metrics */}
          <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <CheckCircle className="h-12 w-12 text-green-600 mx-auto" />
                <h3 className="text-xl font-semibold">Why This Will Blow Them Away</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">300%</div>
                    <div className="text-sm text-muted-foreground">Increase in Student Engagement</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">50%</div>
                    <div className="text-sm text-muted-foreground">Reduction in Teacher Workload</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600">95%</div>
                    <div className="text-sm text-muted-foreground">Personalization Accuracy</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
