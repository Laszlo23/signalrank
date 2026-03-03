import { NextRequest, NextResponse } from 'next/server'
import { createProject, getAllProjects } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '20', 10)
    const offset = parseInt(searchParams.get('offset') || '0', 10)

    const { data, error } = await getAllProjects(limit, offset)

    if (error) {
      return NextResponse.json(
        { error: 'Failed to fetch projects' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      projects: data,
      count: data?.length || 0,
    })
  } catch (error) {
    console.error('Error fetching projects:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { creator_id, title, description, category, website_url, github_url, token_symbol } = body

    if (!creator_id || !title || !description || !category) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const { data, error } = await createProject({
      creator_id,
      title,
      description,
      category,
      website_url,
      github_url,
      token_symbol,
      risk_score: 50,
      market_viability_score: 0,
      tokenomics_score: 0,
      execution_risk_score: 0,
      prediction_count: 0,
      total_reputation_bet: 0,
      status: 'ACTIVE',
    })

    if (error) {
      return NextResponse.json(
        { error: 'Failed to create project' },
        { status: 500 }
      )
    }

    return NextResponse.json(
      {
        success: true,
        project: data,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error creating project:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}