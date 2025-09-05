import { NextRequest } from 'next/server'
import { POST as voiceClonePost, GET as voiceCloneGet } from '@/app/api/avatar-educator/voice-clone/route'
import { POST as agentsPost, GET as agentsGet } from '@/app/api/avatar-educator/agents/route'
import { POST as conversationsPost, GET as conversationsGet } from '@/app/api/avatar-educator/conversations/route'

// Mock Supabase
jest.mock('@/lib/supabase', () => ({
  supabase: {
    from: jest.fn(() => ({
      insert: jest.fn(() => ({
        select: jest.fn(() => ({
          single: jest.fn(() => ({
            data: { id: 'test_id', voice_id: 'voice_123' },
            error: null
          }))
        }))
      })),
      select: jest.fn(() => ({
        eq: jest.fn(() => ({
          eq: jest.fn(() => ({
            order: jest.fn(() => ({
              data: [{ id: 'test_conversation', conversation_id: 'conv_123' }],
              error: null
            }))
          })),
          data: [{ id: 'test_voice', voice_id: 'voice_123', voice_name: 'Test Voice' }],
          error: null
        }))
      }))
    }))
  }
}))

// Mock VirtualAvatarEducator
jest.mock('@/lib/elevenlabs', () => ({
  virtualAvatarEducator: {
    cloneTeacherVoice: jest.fn(),
    createEducatorAgent: jest.fn(),
    startConversation: jest.fn()
  }
}))

describe('Voice Clone API', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('POST /api/avatar-educator/voice-clone', () => {
    it('should handle voice cloning successfully', async () => {
      const mockEducator = require('@/lib/elevenlabs').virtualAvatarEducator
      mockEducator.cloneTeacherVoice.mockResolvedValue({
        voiceId: 'voice_123',
        name: 'Test Voice',
        status: 'training'
      })

      const formData = new FormData()
      formData.append('teacherId', 'teacher_123')
      formData.append('voiceName', 'Test Voice')
      formData.append('audioFiles', new File(['test'], 'audio.wav'))

      const request = new NextRequest('http://localhost/api/avatar-educator/voice-clone', {
        method: 'POST',
        body: formData
      })

      const response = await voiceClonePost(request)
      const result = await response.json()

      expect(response.status).toBe(200)
      expect(result.success).toBe(true)
      expect(result.voice.voiceId).toBe('voice_123')
    })

    it('should return 400 for missing required fields', async () => {
      const formData = new FormData()
      // Missing required fields

      const request = new NextRequest('http://localhost/api/avatar-educator/voice-clone', {
        method: 'POST',
        body: formData
      })

      const response = await voiceClonePost(request)
      const result = await response.json()

      expect(response.status).toBe(400)
      expect(result.error).toContain('Missing required fields')
    })
  })

  describe('GET /api/avatar-educator/voice-clone', () => {
    it('should return teacher voices', async () => {
      const request = new NextRequest('http://localhost/api/avatar-educator/voice-clone?teacherId=teacher_123')

      const response = await voiceCloneGet(request)
      const result = await response.json()

      expect(response.status).toBe(200)
      expect(result.voices).toBeDefined()
      expect(Array.isArray(result.voices)).toBe(true)
    })

    it('should return 400 without teacher ID', async () => {
      const request = new NextRequest('http://localhost/api/avatar-educator/voice-clone')

      const response = await voiceCloneGet(request)
      const result = await response.json()

      expect(response.status).toBe(400)
      expect(result.error).toBe('Teacher ID is required')
    })
  })
})

describe('Agents API', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('POST /api/avatar-educator/agents', () => {
    it('should create agent successfully', async () => {
      const mockEducator = require('@/lib/elevenlabs').virtualAvatarEducator
      mockEducator.createEducatorAgent.mockResolvedValue({
        agentId: 'agent_123',
        status: 'created',
        voiceConfigured: true
      })

      const request = new NextRequest('http://localhost/api/avatar-educator/agents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          teacherId: 'teacher_123',
          teacherName: 'Dr. Smith',
          voiceId: 'voice_456'
        })
      })

      const response = await agentsPost(request)
      const result = await response.json()

      expect(response.status).toBe(200)
      expect(result.success).toBe(true)
      expect(result.agent.agentId).toBe('agent_123')
    })

    it('should return 400 for missing required fields', async () => {
      const request = new NextRequest('http://localhost/api/avatar-educator/agents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}) // Missing required fields
      })

      const response = await agentsPost(request)
      const result = await response.json()

      expect(response.status).toBe(400)
      expect(result.error).toContain('Missing required fields')
    })
  })
})

describe('Conversations API', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('POST /api/avatar-educator/conversations', () => {
    it('should start conversation successfully', async () => {
      const mockEducator = require('@/lib/elevenlabs').virtualAvatarEducator
      mockEducator.startConversation.mockResolvedValue({
        conversationId: 'conv_123',
        status: 'active'
      })

      const request = new NextRequest('http://localhost/api/avatar-educator/conversations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agentId: 'agent_123',
          studentId: 'student_456',
          initialContext: 'Math lesson'
        })
      })

      const response = await conversationsPost(request)
      const result = await response.json()

      expect(response.status).toBe(200)
      expect(result.success).toBe(true)
      expect(result.conversation.conversationId).toBe('conv_123')
    })

    it('should return 400 for missing required fields', async () => {
      const request = new NextRequest('http://localhost/api/avatar-educator/conversations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}) // Missing required fields
      })

      const response = await conversationsPost(request)
      const result = await response.json()

      expect(response.status).toBe(400)
      expect(result.error).toContain('Missing required fields')
    })
  })

  describe('GET /api/avatar-educator/conversations', () => {
    it('should return conversation history', async () => {
      const request = new NextRequest('http://localhost/api/avatar-educator/conversations?studentId=student_123&agentId=agent_456')

      const response = await conversationsGet(request)
      const result = await response.json()

      expect(response.status).toBe(200)
      expect(result.conversations).toBeDefined()
    })

    it('should return 400 without required parameters', async () => {
      const request = new NextRequest('http://localhost/api/avatar-educator/conversations')

      const response = await conversationsGet(request)
      const result = await response.json()

      expect(response.status).toBe(400)
      expect(result.error).toContain('Both studentId and agentId are required')
    })
  })
})
