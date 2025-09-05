import { NextResponse } from 'next/server'
import { seedDemoData } from '@/lib/seed-data'

export async function POST() {
  try {
    console.log('🌱 Starting database seeding...')

    const result = await seedDemoData()

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: result.message,
        timestamp: new Date().toISOString()
      })
    } else {
      return NextResponse.json(
        {
          success: false,
          error: result.error
        },
        { status: 500 }
      )
    }

  } catch (error) {
    console.error('❌ Seeding error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to seed database'
      },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Use POST to seed the database with demo data',
    endpoint: '/api/seed',
    method: 'POST'
  })
}
