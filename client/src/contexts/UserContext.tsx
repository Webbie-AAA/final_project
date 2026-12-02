import { createContext, useState } from 'react'
import * as SecureStore from 'expo-secure-store'
import { loginUser, registerUser } from '@/services/authService'

export const UserContext = createContext<any>(null)

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null)

  const login = async (username: string, password: string) => {
    const data = await loginUser(username, password)
    await SecureStore.setItemAsync('token', data.token)
    setUser(data.user)
  }

  const register = async (username: string, password: string) => {
    await registerUser(username, password)
    await login(username, password)
  }

  const logout = async () => {
    await SecureStore.deleteItemAsync('token')
    setUser(null)
  }

  return (
    <UserContext.Provider value={{ user, login, register, logout }}>
      {children}
    </UserContext.Provider>
  )
}