"use client"

import type React from "react"

import { createContext, useContext, useState, useEffect } from "react"
import { MOCK_USERS, type User } from "./mock-data"

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => boolean
  logout: () => void
  isAuthenticated: boolean
  medicalSubRole: "Médico" | "Enfermera" | "Paramédico" | null
  setMedicalSubRole: (subRole: "Médico" | "Enfermera" | "Paramédico") => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [medicalSubRole, setMedicalSubRoleState] = useState<"Médico" | "Enfermera" | "Paramédico" | null>(null)

  useEffect(() => {
    // Cargar usuario desde localStorage al iniciar
    const savedUser = localStorage.getItem("currentUser")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }

    const savedSubRole = localStorage.getItem("medicalSubRole")
    if (savedSubRole) {
      setMedicalSubRoleState(savedSubRole as "Médico" | "Enfermera" | "Paramédico")
    }
  }, [])

  const login = (email: string, password: string): boolean => {
    const foundUser = MOCK_USERS.find((u) => u.email === email && u.password === password)

    if (foundUser) {
      setUser(foundUser)
      localStorage.setItem("currentUser", JSON.stringify(foundUser))
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    setMedicalSubRoleState(null)
    localStorage.removeItem("currentUser")
    localStorage.removeItem("medicalSubRole")
  }

  const setMedicalSubRole = (subRole: "Médico" | "Enfermera" | "Paramédico") => {
    setMedicalSubRoleState(subRole)
    localStorage.setItem("medicalSubRole", subRole)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user, medicalSubRole, setMedicalSubRole }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
