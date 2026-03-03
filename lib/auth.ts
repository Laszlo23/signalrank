import { supabase } from './supabase'

export async function signUpWithEmail(email: string, password: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  })

  if (error) return { data: null, error }

  if (data.user) {
    await supabase.from('users').insert({
      id: data.user.id,
      email,
      username: email.split('@')[0],
      reputation_score: 1000,
    })
  }

  return { data, error }
}

export async function signInWithEmail(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  return { data, error }
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  return { error }
}

export async function getCurrentUser() {
  const { data, error } = await supabase.auth.getUser()
  return { data: data?.user, error }
}

export async function signInWithWallet(walletAddress: string) {
  const email = `${walletAddress.toLowerCase()}@wallet.signalrank.io`
  
  const { data: existingUser } = await supabase
    .from('users')
    .select('id')
    .eq('wallet_address', walletAddress)
    .single()

  if (existingUser) {
    return { data: { user: existingUser }, error: null }
  }

  const { data, error } = await supabase
    .from('users')
    .insert({
      email,
      wallet_address: walletAddress,
      username: walletAddress.slice(0, 10).toLowerCase(),
      reputation_score: 1000,
    })
    .select()
    .single()

  return { data, error }
}