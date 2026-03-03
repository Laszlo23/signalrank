import { NextRequest, NextResponse } from 'next/server'
import { orchestrateAIAnalysis, ProjectAnalysisInput } from '@/lib/ai-agents'
import { createAIAnalysis, updateProject } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { projectId, title, description, category, website_url, github_url, token_symbol } = body

    if (!projectId || !title || !description) {
      return NextResponse.json(
        { error: 'Missing required fields: projectId, title, description' },
        { status: 400 }
      )
    }

    const projectData: ProjectAnalysisInput = {
      title,
      description,
      category,
      website_url,
      github_url,
      token_symbol,
    }

    // Run AI analysis
    const analysisResult = await orchestrateAIAnalysis(projectData)

    // Save to database
    const { data: aiAnalysis, error: analysisError } = await createAIAnalysis({
      project_id: projectId,
      market_analyst_score: analysisResult.market_analyst_score,
      market_analyst_confidence: analysisResult.market_analyst_confidence,
      market_analyst_reasoning: analysisResult.market_analyst_reasoning,
      tokenomics_score: analysisResult.tokenomics_score,
      tokenomics_confidence: analysisResult.tokenomics_confidence,
      tokenomics_reasoning: analysisResult.tokenomics_reasoning,
      execution_risk_score: analysisResult.execution_risk_score,
      execution_risk_confidence: analysisResult.execution_risk_confidence,
      execution_risk_reasoning: analysisResult.execution_risk_reasoning,
      aggregate_score: analysisResult.aggregate_score,
    })

    if (analysisError) {
      return NextResponse.json(
        { error: 'Failed to save analysis to database' },
        { status: 500 }
      )
    }

    // Update project with analysis ID and scores
    await updateProject(projectId, {
      ai_analysis_id: aiAnalysis?.id,
      risk_score: 100 - analysisResult.aggregate_score, // Lower aggregate score = lower risk
      market_viability_score: analysisResult.market_analyst_score,
      tokenomics_score: analysisResult.tokenomics_score,
      execution_risk_score: analysisResult.execution_risk_score,
    })

    return NextResponse.json(
      {
        success: true,
        analysis: analysisResult,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Analysis error:', error)
    return NextResponse.json(
      { error: 'Internal server error during analysis' },
      { status: 500 }
    )
  }
}