import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY!)

// Initialize different Gemini models
export const gemini25Flash = genAI.getGenerativeModel({
  model: 'gemini-2.0-flash-exp',
  generationConfig: {
    temperature: 0.7,
    topK: 40,
    topP: 0.95,
    maxOutputTokens: 2048,
  },
})

export const gemini15Pro = genAI.getGenerativeModel({
  model: 'gemini-1.5-pro',
  generationConfig: {
    temperature: 0.7,
    topK: 40,
    topP: 0.95,
    maxOutputTokens: 2048,
  },
})

// AI Agent Classes
export class ContentAnalysisAgent {
  async analyzeVideoContent(videoTranscript: string, subject: string) {
    const prompt = `
Analyze this educational video transcript for ${subject}. Provide:
1. Main learning objectives
2. Key concepts covered
3. Difficulty level assessment
4. Potential student confusion points
5. Engagement opportunities

Transcript: ${videoTranscript}

Please provide a structured analysis that educators can use to improve their teaching.
`

    const result = await gemini25Flash.generateContent(prompt)
    return result.response.text()
  }

  async generateQuizQuestions(videoContent: string, difficulty: string = 'medium') {
    const prompt = `
Based on this video content, generate 5 multiple-choice questions and 2 short-answer questions.
Questions should be ${difficulty} difficulty level.

Content: ${videoContent}

Format your response as JSON with this structure:
{
  "multipleChoice": [
    {
      "question": "Question text",
      "options": ["A", "B", "C", "D"],
      "correctAnswer": "A",
      "explanation": "Why this is correct"
    }
  ],
  "shortAnswer": [
    {
      "question": "Question text",
      "sampleAnswer": "Expected answer",
      "points": 5
    }
  ]
}
`

    const result = await gemini25Flash.generateContent(prompt)
    const response = result.response.text()

    try {
      return JSON.parse(response)
    } catch (e) {
      return response // Return raw text if JSON parsing fails
    }
  }
}

export class PersonalizationAgent {
  async createStudentProfile(studentData: any) {
    const prompt = `
Based on this student information, create a personalized learning profile:

Student Data: ${JSON.stringify(studentData)}

Generate:
1. Learning style assessment (visual, auditory, kinesthetic, reading/writing)
2. Preferred difficulty progression
3. Subject interests and strengths
4. Recommended study strategies
5. Potential challenges and solutions

Provide actionable recommendations for educators.
`

    const result = await gemini25Flash.generateContent(prompt)
    return result.response.text()
  }

  async generatePersonalizedContent(videoId: string, studentProfile: any, learningObjectives: string[]) {
    const prompt = `
Create personalized learning materials for a student based on:
- Video ID: ${videoId}
- Student Profile: ${JSON.stringify(studentProfile)}
- Learning Objectives: ${learningObjectives.join(', ')}

Generate:
1. Pre-video preparation questions
2. Key points to focus on during viewing
3. Post-video reflection questions
4. Additional resources or exercises
5. Next steps in learning path

Make this content specifically tailored to the student's learning style and current level.
`

    const result = await gemini25Flash.generateContent(prompt)
    return result.response.text()
  }
}

export class LiveInsightsAgent {
  async analyzeStudentEngagement(videoTimestamp: number, studentActions: any[], videoContext: string) {
    const prompt = `
Analyze student engagement at video timestamp ${videoTimestamp} seconds.

Student Actions: ${JSON.stringify(studentActions)}
Video Context: ${videoContext}

Determine:
1. Engagement level (high, medium, low)
2. Confusion indicators
3. Attention patterns
4. Recommended interventions
5. Content effectiveness at this point

Provide real-time insights for the educator.
`

    const result = await gemini25Flash.generateContent(prompt)
    return result.response.text()
  }

  async generateRealTimeFeedback(insight: string, studentId: string) {
    const prompt = `
Based on this insight: "${insight}"
For student ID: ${studentId}

Generate appropriate real-time feedback or intervention suggestions that an educator could implement immediately during video playback.
`

    const result = await gemini25Flash.generateContent(prompt)
    return result.response.text()
  }
}

export class AdaptiveLearningAgent {
  async createLearningPath(studentId: string, subject: string, currentLevel: string, targetGoals: string[]) {
    const prompt = `
Design an adaptive learning path for student ${studentId} in ${subject}.

Current Level: ${currentLevel}
Target Goals: ${targetGoals.join(', ')}

Create a learning path that includes:
1. Current assessment of knowledge gaps
2. Recommended video sequence
3. Practice activities between videos
4. Assessment checkpoints
5. Adaptive adjustments based on performance
6. Timeline and milestones

Make this path dynamic and adjustable based on student progress.
`

    const result = await gemini15Pro.generateContent(prompt)
    return result.response.text()
  }

  async adjustDifficulty(performanceData: any[], currentDifficulty: string) {
    const prompt = `
Analyze this performance data and recommend difficulty adjustments:

Performance Data: ${JSON.stringify(performanceData)}
Current Difficulty: ${currentDifficulty}

Determine if the student should:
- Increase difficulty (move to next level)
- Maintain current difficulty
- Decrease difficulty (provide more support)
- Focus on specific skill gaps

Provide specific recommendations with reasoning.
`

    const result = await gemini25Flash.generateContent(prompt)
    return result.response.text()
  }
}

// Utility functions
export async function generateVideoSummary(transcript: string, duration: number) {
  const prompt = `
Create a comprehensive summary of this educational video:

Duration: ${duration} seconds
Transcript: ${transcript}

Provide:
1. 2-sentence overview
2. Key learning outcomes
3. Main concepts covered
4. Target audience
5. Suggested follow-up activities

Keep the summary concise but informative.
`

  const result = await gemini25Flash.generateContent(prompt)
  return result.response.text()
}

export async function detectConfusionPoints(transcript: string, studentFeedback: any[]) {
  const prompt = `
Analyze this video transcript and student feedback to identify potential confusion points:

Transcript: ${transcript}
Student Feedback: ${JSON.stringify(studentFeedback)}

Identify:
1. Complex concepts that might confuse students
2. Moments where clarification is needed
3. Common misconceptions
4. Suggested teaching interventions

Help educators identify where students typically struggle.
`

  const result = await gemini25Flash.generateContent(prompt)
  return result.response.text()
}

export async function generateMultilingualCaptions(content: string, languages: string[]) {
  const prompt = `
Translate these video captions to multiple languages:

Original Content: ${content}
Target Languages: ${languages.join(', ')}

Provide translations in this format:
[Language Code]: "Translated text"

Example:
ES: "Texto traducido"
FR: "Texte traduit"
`

  const result = await gemini25Flash.generateContent(prompt)
  return result.response.text()
}
