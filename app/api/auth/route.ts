import { NextRequest, NextResponse } from 'next/server'
import { signUpWithEmail, signInWithEmail, signInWithWallet } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, email, password, walletAddress } = body

    if (action === 'signup') {
      if (!email || !password) {
        return NextResponse.json(
          { error: 'Email and password required' },
          { status: 400 }
        )
      }

      const { data, error } = await signUpWithEmail(email, password)
      if (error) {
        return NextResponse.json(
          { error: error.message },
          { status: 400 }
        )
      }

      return NextResponse.json(
        { success: true, user: data.user },
        { status: 201 }
      )
    }

    if (action === 'signin') {
      if (!email || !password) {
        return NextResponse.json(
          { error: 'Email and password required' },
          { status: 400 }
        )
      }

      const { data, error } = await signInWithEmail(email, password)
      if (error) {
        return NextResponse.json(
          { error: error.message },
          { status: 401 }
        )
      }

      return NextResponse.json(
        { success: true, user: data.user, session: data.session },
        { status: 200 }
      )
    }

    if (action === 'wallet') {
      if (!walletAddress) {
        return NextResponse.json(
          { error: 'Wallet address required' },
          { status: 400 }
        )
      }

      const { data, error } = await signInWithWallet(walletAddress)
      if (error) {
        return NextResponse.json(
          { error: error.message },
          { status: 400 }
        )
      }

      return NextResponse.json(
        { success: true, user: data },
        { status: 200 }
      )
    }

    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    )
  } catch (error) {
    console.error('Auth error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}