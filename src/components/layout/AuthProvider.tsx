import { createContext, useEffect, useState, type ReactNode } from 'react'
import { supabase } from '@/lib/supabase'
import type { Session } from '@supabase/supabase-js'
import type { User, UserRole, Portal } from '@/types'

interface AuthState {
  session: Session | null
  user: User | null
  role: UserRole | null
  portal: Portal | null
  loading: boolean
}

interface AuthContextValue extends AuthState {
  signOut: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)

function roleToPortal(role: UserRole): Portal {
  if (role === 'resident') return 'resident'
  if (role === 'contractor') return 'contractor'
  if (['fm_engineer', 'asset_manager'].includes(role)) return 'fm'
  return 'operations'
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    session: null, user: null, role: null, portal: null, loading: true,
  })

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) loadUser(session)
      else setState(s => ({ ...s, loading: false }))
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) loadUser(session)
      else setState({ session: null, user: null, role: null, portal: null, loading: false })
    })

    return () => subscription.unsubscribe()
  }, [])

  async function loadUser(session: Session) {
    const { data } = await supabase
      .from('users' as never)
      .select('*')
      .eq('id', session.user.id)
      .single()

    if (data) {
      const role = (data as { role: UserRole }).role
      setState({
        session,
        user: data as unknown as User,
        role,
        portal: roleToPortal(role),
        loading: false,
      })
    } else {
      setState({ session, user: null, role: null, portal: null, loading: false })
    }
  }

  const signOut = async () => {
    await supabase.auth.signOut()
  }

  return (
    <AuthContext.Provider value={{ ...state, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}
