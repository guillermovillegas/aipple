import { NextRequest, NextResponse } from 'next/server'
import { virtualAvatarEducator } from '@/lib/elevenlabs'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { teacherId, teacherName, voiceId } = body

    if (!teacherId || !teacherName) {
      return NextResponse.json(
        { error: 'Missing required fields: teacherId, teacherName' },
        { status: 400 }
      )
    }

    // Create the educator agent
    const agentResult = await virtualAvatarEducator.createEducatorAgent(
      teacherId,
      teacherName,
      voiceId
    )

    // Store agent information in Supabase
    const { data, error } = await supabase
      .from('virtual_educators')
      .insert({
        teacher_id: teacherId,
        agent_id: agentResult.agentId,
        teacher_name: teacherName,
        voice_id: voiceId,
        status: 'active',
        voice_configured: agentResult.voiceConfigured,
        created_at: new Date().toISOString()
      })
      .select()
      .single()

    if (error) {
      console.error('Error storing agent in database:', error)
      return NextResponse.json(
        { error: 'Failed to store agent information' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      agent: agentResult,
      databaseRecord: data
    })

  } catch (error) {
    console.error('Agent creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create educator agent' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const teacherId = searchParams.get('teacherId')

    if (!teacherId) {
      return NextResponse.json(
        { error: 'Teacher ID is required' },
        { status: 400 }
      )
    }

    // Get teacher's agents from database
    const { data, error } = await supabase
      .from('virtual_educators')
      .select('*')
      .eq('teacher_id', teacherId)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching agents:', error)
      return NextResponse.json(
        { error: 'Failed to fetch agents' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      agents: data
    })

  } catch (error) {
    console.error('Error in agents GET:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
