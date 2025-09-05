import { ElevenLabsClient } from '@elevenlabs/elevenlabs-js'

const elevenlabs = new ElevenLabsClient({
  apiKey: process.env.ELEVENLABS_API_KEY
})

// Voice cloning and conversational AI agent management
export class VirtualAvatarEducator {
  constructor() {
    if (!process.env.ELEVENLABS_API_KEY) {
      throw new Error('ELEVENLABS_API_KEY is required')
    }
  }

  // Create a conversational AI agent for a specific user/teacher
  async createEducatorAgent(userId: string, teacherName: string, voiceId?: string) {
    try {
      const agent = await elevenlabs.conversationalAi.agents.create({
        name: `Virtual Educator - ${teacherName}`,
        conversationConfig: {
          agent: {
            prompt: {
              prompt: `You are ${teacherName}'s Virtual Avatar Educator, a personalized AI tutor that helps students learn from ${teacherName}'s video lessons.

Your role is to:
- Sound and teach exactly like ${teacherName}
- Help students understand the video content
- Administer quizzes and provide feedback
- Adapt your teaching style to each student's learning needs
- Provide encouragement and guidance
- Answer questions about the lesson material
- Track student progress and provide personalized recommendations

Always maintain ${teacherName}'s teaching style and personality. Be patient, encouraging, and focused on student success.

Current capabilities:
- Quiz administration and grading
- Concept explanation and clarification
- Progress tracking and recommendations
- Personalized learning support
- Real-time feedback and encouragement`
            },
            firstMessage: `Hello! I'm your Virtual Avatar Educator, created by ${teacherName}. I'm here to help you learn and succeed in your studies. What would you like to work on today?`
          },
          turnDetection: {
            type: 'server_vad',
            threshold: 0.5,
            prefix_padding_ms: 300,
            silence_duration_ms: 500
          }
        },
        voice: voiceId ? {
          voiceId: voiceId
        } : undefined
      })

      return {
        agentId: agent.agent_id,
        status: 'created',
        voiceConfigured: !!voiceId
      }
    } catch (error) {
      console.error('Error creating educator agent:', error)
      throw error
    }
  }

  // Clone a teacher's voice from audio samples
  async cloneTeacherVoice(teacherId: string, audioFiles: File[], voiceName: string) {
    try {
      // First, add voice to ElevenLabs
      const voice = await elevenlabs.voices.add({
        name: voiceName,
        files: audioFiles,
        description: `Voice clone for teacher ${teacherId} - Virtual Avatar Educator`
      })

      return {
        voiceId: voice.voice_id,
        name: voiceName,
        status: 'training'
      }
    } catch (error) {
      console.error('Error cloning teacher voice:', error)
      throw error
    }
  }

  // Generate speech from text using cloned voice
  async generateSpeech(text: string, voiceId: string) {
    try {
      const audioStream = await elevenlabs.generate({
        voice: voiceId,
        text: text,
        model_id: 'eleven_monolingual_v1',
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.5
        }
      })

      return audioStream
    } catch (error) {
      console.error('Error generating speech:', error)
      throw error
    }
  }

  // Update agent with new knowledge from video content
  async updateAgentKnowledge(agentId: string, videoContent: string, quizzes: any[]) {
    try {
      const knowledgeUpdate = `
New lesson content to incorporate:

VIDEO CONTENT:
${videoContent}

QUIZZES:
${JSON.stringify(quizzes, null, 2)}

Please integrate this content into your knowledge base and use it to help students learn this material.
`

      await elevenlabs.conversationalAi.agents.update(agentId, {
        conversationConfig: {
          agent: {
            prompt: {
              prompt: knowledgeUpdate
            }
          }
        }
      })

      return { status: 'updated', contentProcessed: true }
    } catch (error) {
      console.error('Error updating agent knowledge:', error)
      throw error
    }
  }

  // Get conversation history for a student
  async getConversationHistory(agentId: string, studentId: string) {
    try {
      const conversations = await elevenlabs.conversationalAi.agents.conversations.list(agentId)

      // Filter conversations for specific student
      const studentConversations = conversations.filter(conv =>
        conv.metadata?.studentId === studentId
      )

      return studentConversations
    } catch (error) {
      console.error('Error getting conversation history:', error)
      throw error
    }
  }

  // Start a conversation session
  async startConversation(agentId: string, studentId: string, initialContext?: string) {
    try {
      const conversation = await elevenlabs.conversationalAi.agents.conversations.create(agentId, {
        metadata: {
          studentId: studentId,
          startTime: new Date().toISOString(),
          context: initialContext || 'General learning session'
        }
      })

      return {
        conversationId: conversation.conversation_id,
        status: 'active'
      }
    } catch (error) {
      console.error('Error starting conversation:', error)
      throw error
    }
  }

  // Generate personalized quiz for a student
  async generatePersonalizedQuiz(studentId: string, videoContent: string, studentLevel: string) {
    const quizPrompt = `
Based on this video content and the student's current level (${studentLevel}), create a personalized quiz.

CONTENT: ${videoContent}

Create 5 questions that are appropriate for a ${studentLevel} student:
- 2 multiple choice questions
- 2 short answer questions
- 1 problem-solving question

Format as JSON with this structure:
{
  "questions": [
    {
      "type": "multiple_choice",
      "question": "Question text",
      "options": ["A", "B", "C", "D"],
      "correctAnswer": "A",
      "explanation": "Why this is correct"
    }
  ]
}
`

    // Use Gemini to generate the quiz (we'll integrate this with our existing Gemini service)
    // For now, return a sample structure
    return {
      questions: [
        {
          type: "multiple_choice",
          question: "Sample question based on video content",
          options: ["A", "B", "C", "D"],
          correctAnswer: "A",
          explanation: "This is the correct answer because..."
        }
      ]
    }
  }
}

// Export singleton instance
export const virtualAvatarEducator = new VirtualAvatarEducator()

// Utility functions
export async function listAvailableVoices() {
  try {
    const voices = await elevenlabs.voices.getAll()
    return voices
  } catch (error) {
    console.error('Error listing voices:', error)
    throw error
  }
}

export async function checkVoiceTrainingStatus(voiceId: string) {
  try {
    const voice = await elevenlabs.voices.get(voiceId)
    return {
      status: voice.status,
      isReady: voice.status === 'ready'
    }
  } catch (error) {
    console.error('Error checking voice status:', error)
    throw error
  }
}
