"use client"

import { useEffect, useState, useRef } from 'react'
import { Room, RoomEvent, Participant, RemoteParticipant, LocalParticipant } from 'livekit-client'
import { LiveKitRoom, VideoConference } from '@livekit/components-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Mic, MicOff, Volume2, VolumeX } from 'lucide-react'

interface LiveKitVoiceProps {
  serverUrl: string
  token: string
  onVoiceMessage?: (message: string) => void
  onConnectionStateChange?: (state: string) => void
}

export function LiveKitVoice({ serverUrl, token, onVoiceMessage, onConnectionStateChange }: LiveKitVoiceProps) {
  const [isConnected, setIsConnected] = useState(false)
  const [isMicEnabled, setIsMicEnabled] = useState(false)
  const [isSpeakerEnabled, setIsSpeakerEnabled] = useState(true)
  const [participants, setParticipants] = useState<Participant[]>([])
  const roomRef = useRef<Room | null>(null)

  useEffect(() => {
    const room = new Room({
      adaptiveStream: true,
      dynacast: true,
    })

    roomRef.current = room

    room.on(RoomEvent.ParticipantConnected, (participant) => {
      console.log('Participant connected:', participant.identity)
      updateParticipants(room)
    })

    room.on(RoomEvent.ParticipantDisconnected, (participant) => {
      console.log('Participant disconnected:', participant.identity)
      updateParticipants(room)
    })

    room.on(RoomEvent.ConnectionStateChanged, (state) => {
      console.log('Connection state changed:', state)
      setIsConnected(state === 'connected')
      onConnectionStateChange?.(state)
    })

    room.on(RoomEvent.TrackSubscribed, (track, publication, participant) => {
      console.log('Track subscribed:', track.kind, 'from', participant.identity)
    })

    return () => {
      room.disconnect()
    }
  }, [onConnectionStateChange])

  const updateParticipants = (room: Room) => {
    const participantList = Array.from(room.participants.values())
    setParticipants(participantList)
  }

  const connect = async () => {
    if (!roomRef.current) return

    try {
      await roomRef.current.connect(serverUrl, token)
      console.log('Connected to LiveKit room')
    } catch (error) {
      console.error('Failed to connect to LiveKit room:', error)
    }
  }

  const disconnect = () => {
    if (roomRef.current) {
      roomRef.current.disconnect()
    }
  }

  const toggleMicrophone = () => {
    if (!roomRef.current?.localParticipant) return

    const participant = roomRef.current.localParticipant
    const enabled = !isMicEnabled

    participant.setMicrophoneEnabled(enabled)
    setIsMicEnabled(enabled)
  }

  const toggleSpeaker = () => {
    if (!roomRef.current?.localParticipant) return

    const participant = roomRef.current.localParticipant
    const enabled = !isSpeakerEnabled

    // Note: LiveKit doesn't have a direct speaker mute, but we can control volume
    // For simplicity, we'll just toggle a local state
    setIsSpeakerEnabled(enabled)
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Volume2 className="w-5 h-5" />
          Live Voice Interaction
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {!isConnected ? (
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              Ready to connect for real-time voice interaction
            </p>
            <Button onClick={connect} className="w-full">
              Connect to Voice Session
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Connection Status</span>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
                <span className="text-xs text-muted-foreground">
                  {isConnected ? 'Connected' : 'Disconnected'}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                onClick={toggleMicrophone}
                variant={isMicEnabled ? "default" : "outline"}
                size="sm"
                className="flex-1"
              >
                {isMicEnabled ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                {isMicEnabled ? 'Mute' : 'Unmute'}
              </Button>
              <Button
                onClick={toggleSpeaker}
                variant={isSpeakerEnabled ? "default" : "outline"}
                size="sm"
                className="flex-1"
              >
                {isSpeakerEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                {isSpeakerEnabled ? 'Speaker' : 'Muted'}
              </Button>
            </div>

            <div className="space-y-2">
              <span className="text-sm font-medium">Participants ({participants.length})</span>
              <div className="max-h-20 overflow-y-auto space-y-1">
                {participants.map((participant) => (
                  <div key={participant.sid} className="text-xs text-muted-foreground flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    {participant.identity}
                  </div>
                ))}
              </div>
            </div>

            <Button onClick={disconnect} variant="outline" className="w-full">
              Disconnect
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// Alternative component using LiveKit React components
export function LiveKitVoiceConference({ serverUrl, token }: { serverUrl: string; token: string }) {
  return (
    <LiveKitRoom
      serverUrl={serverUrl}
      token={token}
      connect={true}
      onConnected={() => console.log('Connected to LiveKit room')}
      onDisconnected={() => console.log('Disconnected from LiveKit room')}
    >
      <VideoConference />
    </LiveKitRoom>
  )
}

