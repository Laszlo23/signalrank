import { NextRequest, NextResponse } from 'next/server'
import { createPrediction, getPredictionsByProject, getPredictionsByUser } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const projectId = searchParams.get('project_id')
    const userId = searchParams.get('user_id')

    if (projectId) {
      const { data, error } = await getPredictionsByProject(projectId)
      if (error) {
        return NextResponse.json(
          { error: 'Failed to fetch predictions' },
          { status: 500 }
        )
      }

      return NextResponse.json({
        predictions: data,
      })
    }

    if (userId) {
      const { data, error } = await getPredictionsByUser(userId)
      if (error) {
        return NextResponse.json(
          { error: 'Failed to fetch predictions' },
          { status: 500 }
        )
      }

      return NextResponse.json({
        predictions: data,
      })
    }

    return NextResponse.json(
      { error: 'project_id or user_id required' },
      { status: 400 }
    )
  } catch (error) {
    console.error('Error fetching predictions:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { project_id, user_id, milestone, confidence, reputation_stake, resolution_date } = body

    if (!project_id || !user_id || !milestone || confidence === undefined || !reputation_stake || !resolution_date) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const { data, error } = await createPrediction({
      project_id,
      user_id,
      milestone,
      outcome: null,
      confidence,
      reputation_stake,
      resolution_date,
    })

    if (error) {
      return NextResponse.json(
        { error: 'Failed to create prediction' },
        { status: 500 }
      )
    }

    return NextResponse.json(
      {
        success: true,
        prediction: data,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error creating prediction:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}