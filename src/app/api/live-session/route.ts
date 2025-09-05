import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, title, description, teacherId, scheduledAt, status, participants } = body

    if (!id || !title || !teacherId) {
      return NextResponse.json(
        { error: 'Missing required fields: id, title, teacherId' },
        { status: 400 }
      )
    }

    // Store live session in Supabase
    const { data, error } = await supabase
      .from('live_sessions')
      .insert({
        session_id: id,
        title,
        description,
        teacher_id: teacherId,
        scheduled_at: scheduledAt,
        status: status || 'scheduled',
        participants_count: participants || 0,
        created_at: new Date().toISOString()
      })
      .select()
      .single()

    if (error) {
      console.error('Error storing live session:', error)
      return NextResponse.json(
        { error: 'Failed to store live session' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      session: data
    })

  } catch (error) {
    console.error('Live session creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create live session' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const teacherId = searchParams.get('teacherId')
    const status = searchParams.get('status')

    let query = supabase
      .from('live_sessions')
      .select('*')
      .order('created_at', { ascending: false })

    if (teacherId) {
      query = query.eq('teacher_id', teacherId)
    }

    if (status) {
      query = query.eq('status', status)
    }

    const { data, error } = await query

    if (error) {
      console.error('Error fetching live sessions:', error)
      return NextResponse.json(
        { error: 'Failed to fetch live sessions' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      sessions: data
    })

  } catch (error) {
    console.error('Error in live sessions GET:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { sessionId, status, participants } = body

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session ID is required' },
        { status: 400 }
      )
    }

    const updateData: any = {}
    if (status) updateData.status = status
    if (participants !== undefined) updateData.participants_count = participants

    const { data, error } = await supabase
      .from('live_sessions')
      .update(updateData)
      .eq('session_id', sessionId)
      .select()
      .single()

    if (error) {
      console.error('Error updating live session:', error)
      return NextResponse.json(
        { error: 'Failed to update live session' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      session: data
    })

  } catch (error) {
    console.error('Live session update error:', error)
    return NextResponse.json(
      { error: 'Failed to update live session' },
      { status: 500 }
    )
  }
}

