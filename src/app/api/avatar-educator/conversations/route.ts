import { NextRequest, NextResponse } from 'next/server'
import { virtualAvatarEducator } from '@/lib/elevenlabs'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { agentId, studentId, initialContext, message } = body

    if (!agentId || !studentId) {
      return NextResponse.json(
        { error: 'Missing required fields: agentId, studentId' },
        { status: 400 }
      )
    }

    // Start or continue conversation
    let conversationResult

    if (message) {
      // This would be a message in an existing conversation
      // For now, we'll just acknowledge receipt
      conversationResult = {
        status: 'message_received',
        message: message,
        timestamp: new Date().toISOString()
      }
    } else {
      // Start new conversation
      conversationResult = await virtualAvatarEducator.startConversation(
        agentId,
        studentId,
        initialContext
      )
    }

    // Store conversation in Supabase
    const { data, error } = await supabase
      .from('conversations')
      .insert({
        agent_id: agentId,
        student_id: studentId,
        conversation_id: conversationResult.conversationId || `conv_${Date.now()}`,
        initial_context: initialContext,
        status: conversationResult.status,
        created_at: new Date().toISOString()
      })
      .select()
      .single()

    if (error) {
      console.error('Error storing conversation:', error)
      return NextResponse.json(
        { error: 'Failed to store conversation' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      conversation: conversationResult,
      databaseRecord: data
    })

  } catch (error) {
    console.error('Conversation error:', error)
    return NextResponse.json(
      { error: 'Failed to manage conversation' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const studentId = searchParams.get('studentId')
    const agentId = searchParams.get('agentId')

    if (!studentId || !agentId) {
      return NextResponse.json(
        { error: 'Both studentId and agentId are required' },
        { status: 400 }
      )
    }

    // Get conversation history from Supabase
    const { data, error } = await supabase
      .from('conversations')
      .select('*')
      .eq('student_id', studentId)
      .eq('agent_id', agentId)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching conversations:', error)
      return NextResponse.json(
        { error: 'Failed to fetch conversations' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      conversations: data
    })

  } catch (error) {
    console.error('Error in conversations GET:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
