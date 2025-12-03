"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"

export default function DashboardPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/auth/login")
      return
    }

    switch (user?.role) {
      case "Supervisor":
        router.push("/dashboard/supervisor")
        break
      case "Personal Medico y Salud":
        router.push("/dashboard/medico")
        break
      case "Personal De Alimentación Colectiva":
        router.push("/dashboard/alimentacion")
        break
      case "Personal de Apoyo":
        router.push("/dashboard/apoyo")
        break
      case "Aportador":
        router.push("/dashboard/aportador")
        break
      default:
        router.push("/auth/login")
    }
  }, [user, isAuthenticated, router])

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-muted-foreground">Redirigiendo...</p>
    </div>
  )
}
