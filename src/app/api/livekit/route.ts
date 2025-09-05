import { NextRequest, NextResponse } from 'next/server'
import { AccessToken } from 'livekit-server-sdk'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { roomName, participantName, identity } = body

    if (!roomName || !participantName) {
      return NextResponse.json(
        { error: 'Missing required fields: roomName, participantName' },
        { status: 400 }
      )
    }

    // Create an access token for LiveKit
    const token = new AccessToken(
      process.env.LIVEKIT_API_KEY,
      process.env.LIVEKIT_API_SECRET
    )

    token.identity = identity || participantName
    token.name = participantName

    // Add permissions for the participant
    token.addGrant({
      roomJoin: true,
      room: roomName,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true,
    })

    const jwt = await token.toJwt()

    return NextResponse.json({
      token: jwt,
      serverUrl: process.env.NEXT_PUBLIC_LIVEKIT_URL
    })

  } catch (error) {
    console.error('LiveKit token generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate LiveKit token' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Use POST to generate LiveKit tokens',
    required_fields: ['roomName', 'participantName'],
    optional_fields: ['identity']
  })
}

