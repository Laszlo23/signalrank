import { OpenAI } from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export interface ProjectAnalysisInput {
  title: string;
  description: string;
  category: string;
  website_url?: string;
  github_url?: string;
  token_symbol?: string;
}

export interface AIAnalysisResult {
  market_analyst_score: number;
  market_analyst_confidence: number;
  market_analyst_reasoning: string;
  tokenomics_score: number;
  tokenomics_confidence: number;
  tokenomics_reasoning: string;
  execution_risk_score: number;
  execution_risk_confidence: number;
  execution_risk_reasoning: string;
  aggregate_score: number;
}

async function marketAnalystAgent(project: ProjectAnalysisInput): Promise<{
  score: number;
  confidence: number;
  reasoning: string;
}> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [
      {
        role: 'system',
        content: `You are a market analyst AI agent for a Web3 startup evaluation platform. 
        Analyze the provided startup for market viability, competitive advantage, and market fit.
        Return a JSON object with: score (0-100), confidence (0-100), and reasoning (2-3 sentences).`,
      },
      {
        role: 'user',
        content: `Project: ${project.title}
        Description: ${project.description}
        Category: ${project.category}
        Website: ${project.website_url || 'N/A'}
        
        Evaluate market viability and provide detailed reasoning.`,
      },
    ],
    temperature: 0.7,
  })

  const content = response.choices[0].message.content || '{}'
  try {
    const parsed = JSON.parse(content)
    return {
      score: Math.min(100, Math.max(0, parsed.score || 50)),
      confidence: Math.min(100, Math.max(0, parsed.confidence || 50)),
      reasoning: parsed.reasoning || 'Unable to analyze at this time.',
    }
  } catch {
    return {
      score: 50,
      confidence: 40,
      reasoning: 'Initial assessment: Market viability requires more data.',
    }
  }
}

async function tokenomicsAgent(project: ProjectAnalysisInput): Promise<{
  score: number;
  confidence: number;
  reasoning: string;
}> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [
      {
        role: 'system',
        content: `You are a tokenomics analyst AI agent for a Web3 startup evaluation platform.
        Analyze token design, distribution, and economic sustainability.
        Return a JSON object with: score (0-100), confidence (0-100), and reasoning (2-3 sentences).`,
      },
      {
        role: 'user',
        content: `Project: ${project.title}
        Description: ${project.description}
        Token Symbol: ${project.token_symbol || 'Not specified'}
        
        Evaluate tokenomics design and sustainability.`,
      },
    ],
    temperature: 0.7,
  })

  const content = response.choices[0].message.content || '{}'
  try {
    const parsed = JSON.parse(content)
    return {
      score: Math.min(100, Math.max(0, parsed.score || 50)),
      confidence: Math.min(100, Math.max(0, parsed.confidence || 50)),
      reasoning: parsed.reasoning || 'Unable to analyze at this time.',
    }
  } catch {
    return {
      score: 50,
      confidence: 40,
      reasoning: 'Tokenomics evaluation pending additional data.',
    }
  }
}

async function executionRiskAgent(project: ProjectAnalysisInput): Promise<{
  score: number;
  confidence: number;
  reasoning: string;
}> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [
      {
        role: 'system',
        content: `You are an execution risk analyst AI agent for a Web3 startup evaluation platform.
        Analyze technical feasibility, team capability signals, and execution probability.
        Return a JSON object with: score (0-100 where 100=low risk), confidence (0-100), and reasoning (2-3 sentences).`,
      },
      {
        role: 'user',
        content: `Project: ${project.title}
        Description: ${project.description}
        GitHub: ${project.github_url || 'Not provided'}
        
        Evaluate execution risk and feasibility.`,
      },
    ],
    temperature: 0.7,
  })

  const content = response.choices[0].message.content || '{}'
  try {
    const parsed = JSON.parse(content)
    return {
      score: Math.min(100, Math.max(0, parsed.score || 50)),
      confidence: Math.min(100, Math.max(0, parsed.confidence || 50)),
      reasoning: parsed.reasoning || 'Unable to analyze at this time.',
    }
  } catch {
    return {
      score: 50,
      confidence: 40,
      reasoning: 'Execution risk requires code repository analysis.',
    }
  }
}

export async function orchestrateAIAnalysis(project: ProjectAnalysisInput): Promise<AIAnalysisResult> {
  const [marketAnalysis, tokenomicsAnalysis, executionAnalysis] = await Promise.all([
    marketAnalystAgent(project),
    tokenomicsAgent(project),
    executionRiskAgent(project),
  ])

  const aggregateScore = Math.round(
    (marketAnalysis.score * 0.35 + tokenomicsAnalysis.score * 0.35 + executionAnalysis.score * 0.3) / 1
  )

  return {
    market_analyst_score: marketAnalysis.score,
    market_analyst_confidence: marketAnalysis.confidence,
    market_analyst_reasoning: marketAnalysis.reasoning,
    tokenomics_score: tokenomicsAnalysis.score,
    tokenomics_confidence: tokenomicsAnalysis.confidence,
    tokenomics_reasoning: tokenomicsAnalysis.reasoning,
    execution_risk_score: executionAnalysis.score,
    execution_risk_confidence: executionAnalysis.confidence,
    execution_risk_reasoning: executionAnalysis.reasoning,
    aggregate_score: aggregateScore,
  }
}