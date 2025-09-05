import { NextRequest, NextResponse } from 'next/server'
import { virtualAvatarEducator } from '@/lib/elevenlabs'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const teacherId = formData.get('teacherId') as string
    const voiceName = formData.get('voiceName') as string
    const audioFiles = formData.getAll('audioFiles') as File[]

    if (!teacherId || !voiceName || audioFiles.length === 0) {
      return NextResponse.json(
        { error: 'Missing required fields: teacherId, voiceName, audioFiles' },
        { status: 400 }
      )
    }

    // Clone the voice using ElevenLabs
    const voiceResult = await virtualAvatarEducator.cloneTeacherVoice(
      teacherId,
      audioFiles,
      voiceName
    )

    // Store voice information in Supabase
    const { data, error } = await supabase
      .from('teacher_voices')
      .insert({
        teacher_id: teacherId,
        voice_id: voiceResult.voiceId,
        voice_name: voiceName,
        status: 'training',
        created_at: new Date().toISOString()
      })
      .select()
      .single()

    if (error) {
      console.error('Error storing voice in database:', error)
      return NextResponse.json(
        { error: 'Failed to store voice information' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      voice: voiceResult,
      databaseRecord: data
    })

  } catch (error) {
    console.error('Voice cloning error:', error)
    return NextResponse.json(
      { error: 'Failed to clone voice' },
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

    // Get teacher's voices from database
    const { data, error } = await supabase
      .from('teacher_voices')
      .select('*')
      .eq('teacher_id', teacherId)

    if (error) {
      console.error('Error fetching voices:', error)
      return NextResponse.json(
        { error: 'Failed to fetch voices' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      voices: data
    })

  } catch (error) {
    console.error('Error in voice GET:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
