import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database initialization
export async function initializeDatabase() {
  // Users table
  await supabase.rpc('init_users_table')
  
  // Projects table
  await supabase.rpc('init_projects_table')
  
  // Predictions table
  await supabase.rpc('init_predictions_table')
  
  // AI Analysis table
  await supabase.rpc('init_ai_analysis_table')
  
  // Reputation table
  await supabase.rpc('init_reputation_table')
}

// User operations
export async function getOrCreateUser(email: string, walletAddress?: string) {
  const { data, error } = await supabase
    .from('users')
    .upsert({
      email,
      wallet_address: walletAddress,
      reputation_score: 1000,
      total_predictions: 0,
      accurate_predictions: 0,
      accuracy_rate: 0,
    })
    .select()
    .single()

  return { data, error }
}

export async function getUserProfile(userId: string) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single()

  return { data, error }
}

export async function updateUserProfile(userId: string, updates: any) {
  const { data, error } = await supabase
    .from('users')
    .update(updates)
    .eq('id', userId)
    .select()
    .single()

  return { data, error }
}

// Project operations
export async function createProject(projectData: any) {
  const { data, error } = await supabase
    .from('projects')
    .insert([projectData])
    .select()
    .single()

  return { data, error }
}

export async function getProject(projectId: string) {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', projectId)
    .single()

  return { data, error }
}

export async function getAllProjects(limit = 20, offset = 0) {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)

  return { data, error }
}

export async function updateProject(projectId: string, updates: any) {
  const { data, error } = await supabase
    .from('projects')
    .update(updates)
    .eq('id', projectId)
    .select()
    .single()

  return { data, error }
}

// Prediction operations
export async function createPrediction(predictionData: any) {
  const { data, error } = await supabase
    .from('predictions')
    .insert([predictionData])
    .select()
    .single()

  return { data, error }
}

export async function getPredictionsByProject(projectId: string) {
  const { data, error } = await supabase
    .from('predictions')
    .select('*')
    .eq('project_id', projectId)

  return { data, error }
}

export async function getPredictionsByUser(userId: string) {
  const { data, error } = await supabase
    .from('predictions')
    .select('*')
    .eq('user_id', userId)

  return { data, error }
}

// AI Analysis operations
export async function createAIAnalysis(analysisData: any) {
  const { data, error } = await supabase
    .from('ai_analysis')
    .insert([analysisData])
    .select()
    .single()

  return { data, error }
}

export async function getAIAnalysis(projectId: string) {
  const { data, error } = await supabase
    .from('ai_analysis')
    .select('*')
    .eq('project_id', projectId)
    .order('created_at', { ascending: false })
    .limit(1)
    .single()

  return { data, error }
}

// Reputation operations
export async function getReputation(userId: string) {
  const { data, error } = await supabase
    .from('reputation')
    .select('*')
    .eq('user_id', userId)
    .single()

  return { data, error }
}

export async function getLeaderboard(limit = 100) {
  const { data, error } = await supabase
    .from('reputation')
    .select('*, users(username, avatar_url)')
    .order('rank', { ascending: true })
    .limit(limit)

  return { data, error }
}