// Mock environment variable before importing
process.env.ELEVENLABS_API_KEY = 'test_api_key'

// Mock ElevenLabs client
const mockElevenLabsClient = {
  conversationalAi: {
    agents: {
      create: jest.fn(),
      update: jest.fn(),
      conversations: {
        create: jest.fn(),
        list: jest.fn()
      }
    }
  },
  voices: {
    add: jest.fn(),
    get: jest.fn(),
    getAll: jest.fn()
  },
  generate: jest.fn()
}

jest.mock('@elevenlabs/elevenlabs-js', () => ({
  ElevenLabsClient: jest.fn().mockImplementation(() => mockElevenLabsClient)
}))

import { VirtualAvatarEducator } from '@/lib/elevenlabs'

describe('VirtualAvatarEducator', () => {
  let educator: VirtualAvatarEducator

  beforeEach(() => {
    // Reset environment variables
    process.env.ELEVENLABS_API_KEY = 'test_api_key'
    // Clear require cache to reload module
    delete require.cache[require.resolve('@/lib/elevenlabs')]
    const { VirtualAvatarEducator: EducatorClass } = require('@/lib/elevenlabs')
    educator = new EducatorClass()
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  describe('createEducatorAgent', () => {
    it('should create an educator agent successfully', async () => {
      const mockAgent = {
        agent_id: 'test_agent_123',
        status: 'created'
      }

      // Mock the ElevenLabs response
      mockElevenLabsClient.conversationalAi.agents.create.mockResolvedValue(mockAgent)

      const result = await educator.createEducatorAgent('teacher_123', 'Dr. Smith')

      expect(result).toEqual({
        agentId: 'test_agent_123',
        status: 'created',
        voiceConfigured: false
      })

      expect(mockElevenLabsClient.conversationalAi.agents.create).toHaveBeenCalledWith({
        name: 'Virtual Educator - Dr. Smith',
        conversationConfig: {
          agent: {
            prompt: {
              prompt: expect.stringContaining('Dr. Smith')
            },
            firstMessage: expect.stringContaining('Dr. Smith')
          },
          turnDetection: {
            type: 'server_vad',
            threshold: 0.5,
            prefix_padding_ms: 300,
            silence_duration_ms: 500
          }
        }
      })
    })

    it('should handle voice configuration', async () => {
      const mockAgent = {
        agent_id: 'test_agent_123',
        status: 'created'
      }

      mockElevenLabsClient.conversationalAi.agents.create.mockResolvedValue(mockAgent)

      const result = await educator.createEducatorAgent('teacher_123', 'Dr. Smith', 'voice_456')

      expect(result.voiceConfigured).toBe(true)
    })

    it('should throw error without API key', () => {
      delete process.env.ELEVENLABS_API_KEY

      expect(() => new VirtualAvatarEducator()).toThrow('ELEVENLABS_API_KEY is required')
    })
  })

  describe('cloneTeacherVoice', () => {
    it('should clone voice successfully', async () => {
      const mockVoice = {
        voice_id: 'voice_123',
        name: 'Dr. Smith Voice'
      }

      mockElevenLabsClient.voices.add.mockResolvedValue(mockVoice)

      const audioFiles = [new File(['audio content'], 'sample1.wav')]
      const result = await educator.cloneTeacherVoice('teacher_123', audioFiles, 'Dr. Smith Voice')

      expect(result).toEqual({
        voiceId: 'voice_123',
        name: 'Dr. Smith Voice',
        status: 'training'
      })

      expect(mockElevenLabsClient.voices.add).toHaveBeenCalledWith({
        name: 'Dr. Smith Voice',
        files: audioFiles,
        description: 'Voice clone for teacher teacher_123 - Virtual Avatar Educator'
      })
    })
  })

  describe('startConversation', () => {
    it('should start conversation successfully', async () => {
      const mockConversation = {
        conversation_id: 'conv_123',
        status: 'active'
      }

      mockElevenLabsClient.conversationalAi.agents.conversations.create.mockResolvedValue(mockConversation)

      const result = await educator.startConversation('agent_123', 'student_456', 'Math lesson context')

      expect(result).toEqual({
        conversationId: 'conv_123',
        status: 'active'
      })
    })
  })

  describe('generatePersonalizedQuiz', () => {
    it('should generate quiz structure', async () => {
      const result = await educator.generatePersonalizedQuiz(
        'student_123',
        'Algebra content about quadratic equations',
        'intermediate'
      )

      expect(result).toHaveProperty('questions')
      expect(Array.isArray(result.questions)).toBe(true)
    })
  })
})
