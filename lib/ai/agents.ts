import OpenAI from "openai";
import type { AgentAnalysis } from "@/types";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface ProjectInput {
  title: string;
  description: string;
  category: string;
  stage: string;
}

export class MarketAnalystAgent {
  async analyze(project: ProjectInput): Promise<AgentAnalysis> {
    const prompt = `You are a market analyst agent evaluating a ${project.category} startup in ${project.stage} stage.

Project: ${project.title}
Description: ${project.description}

Analyze:
1. Market size and TAM
2. Competitive landscape
3. Market timing
4. Product-market fit signals

Respond with JSON:
{
  "score": <0-100>,
  "confidence": <0-100>,
  "reasoning": "<brief analysis>",
  "key_metrics": {
    "tam": "<estimated>",
    "competition": "<high/medium/low>",
    "timing": "<early/perfect/late>"
  }
}`;

    const response = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const content = response.choices[0].message.content || "{}";
    const parsed = JSON.parse(content);

    return {
      agent_name: "Market Analyst",
      score: parsed.score || 0,
      confidence: parsed.confidence || 0,
      reasoning: parsed.reasoning || "",
      key_metrics: parsed.key_metrics || {},
    };
  }
}

export class TokenomicsAnalystAgent {
  async analyze(project: ProjectInput): Promise<AgentAnalysis> {
    const prompt = `You are a tokenomics specialist evaluating a ${project.category} project.

Project: ${project.title}
Description: ${project.description}

Analyze (if applicable):
1. Token utility and value accrual
2. Emission schedule and inflation
3. Distribution fairness
4. Sustainability of economics

Respond with JSON:
{
  "score": <0-100>,
  "confidence": <0-100>,
  "reasoning": "<analysis>",
  "key_metrics": {
    "utility": "<essential/useful/questionable>",
    "emission": "<healthy/concerning>",
    "distribution": "<fair/centralized>"
  }
}`;

    const response = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const content = response.choices[0].message.content || "{}";
    const parsed = JSON.parse(content);

    return {
      agent_name: "Tokenomics Analyst",
      score: parsed.score || 0,
      confidence: parsed.confidence || 0,
      reasoning: parsed.reasoning || "",
      key_metrics: parsed.key_metrics || {},
    };
  }
}

export class ExecutionRiskAgent {
  async analyze(project: ProjectInput): Promise<AgentAnalysis> {
    const prompt = `You are an execution risk analyst evaluating a ${project.category} startup.

Project: ${project.title}
Description: ${project.description}

Evaluate:
1. Technical complexity and feasibility
2. Team and resources needed
3. Timeline realism
4. Regulatory and adoption risks

Respond with JSON:
{
  "score": <0-100>,
  "confidence": <0-100>,
  "reasoning": "<assessment>",
  "key_metrics": {
    "technical_risk": "<low/medium/high>",
    "timeline": "<days/months/years>",
    "regulatory": "<low/medium/high>"
  }
}`;

    const response = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const content = response.choices[0].message.content || "{}";
    const parsed = JSON.parse(content);

    return {
      agent_name: "Execution Risk Analyst",
      score: parsed.score || 0,
      confidence: parsed.confidence || 0,
      reasoning: parsed.reasoning || "",
      key_metrics: parsed.key_metrics || {},
    };
  }
}

export class AIOrchestrator {
  private marketAnalyst = new MarketAnalystAgent();
  private tokenomicsAnalyst = new TokenomicsAnalystAgent();
  private executionRiskAnalyst = new ExecutionRiskAgent();

  async analyzeProject(project: ProjectInput) {
    try {
      const [marketAnalysis, tokenomicsAnalysis, executionAnalysis] =
        await Promise.all([
          this.marketAnalyst.analyze(project),
          this.tokenomicsAnalyst.analyze(project),
          this.executionRiskAnalyst.analyze(project),
        ]);

      const aggregateScore =
        (marketAnalysis.score +
          tokenomicsAnalysis.score +
          executionAnalysis.score) /
        3;
      const aggregateConfidence =
        (marketAnalysis.confidence +
          tokenomicsAnalysis.confidence +
          executionAnalysis.confidence) /
        3;

      return {
        market_analyst: marketAnalysis,
        tokenomics_analyst: tokenomicsAnalysis,
        execution_risk_analyst: executionAnalysis,
        aggregate_score: Math.round(aggregateScore),
        aggregate_confidence: Math.round(aggregateConfidence),
      };
    } catch (error) {
      console.error("Error analyzing project:", error);
      throw error;
    }
  }
}