"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Stethoscope, Heart, Activity } from "lucide-react"

export default function SeleccionarRolMedicoPage() {
  const { user, isAuthenticated, setMedicalSubRole } = useAuth()
  const router = useRouter()
  const [selectedRole, setSelectedRole] = useState<"Médico" | "Enfermera" | "Paramédico" | null>(null)

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "Personal Medico y Salud") {
      router.push("/auth/login")
    }
  }, [user, isAuthenticated, router])

  const handleSelectRole = (role: "Médico" | "Enfermera" | "Paramédico") => {
    setSelectedRole(role)
    setMedicalSubRole(role)
    // Redirigir al dashboard médico después de seleccionar
    setTimeout(() => {
      router.push("/dashboard/medico")
    }, 500)
  }

  if (!user) return null

  const roles = [
    {
      id: "medico",
      name: "Médico",
      icon: Stethoscope,
      description: "Responsable del diagnóstico y tratamiento médico de los residentes",
      color: "from-teal-500 to-teal-600",
    },
    {
      id: "enfermera",
      name: "Enfermera",
      icon: Heart,
      description: "Encargada del cuidado directo y seguimiento de los pacientes",
      color: "from-rose-500 to-rose-600",
    },
    {
      id: "paramedico",
      name: "Paramédico",
      icon: Activity,
      description: "Apoyo en atención de emergencias y cuidados básicos",
      color: "from-blue-500 to-blue-600",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-amber-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Área Médica</h1>
          <p className="text-muted-foreground">Selecciona tu rol para continuar</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {roles.map((role) => {
            const Icon = role.icon
            const isSelected = selectedRole === role.name

            return (
              <Card
                key={role.id}
                className={`cursor-pointer transition-all hover:shadow-xl hover:-translate-y-1 ${
                  isSelected ? "ring-2 ring-primary shadow-lg" : ""
                }`}
                onClick={() => handleSelectRole(role.name as "Médico" | "Enfermera" | "Paramédico")}
              >
                <CardHeader className="text-center">
                  <div
                    className={`w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br ${role.color} flex items-center justify-center`}
                  >
                    <Icon className="h-10 w-10 text-white" />
                  </div>
                  <CardTitle className="text-2xl">{role.name}</CardTitle>
                  <CardDescription className="text-sm mt-2">{role.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    className="w-full"
                    variant={isSelected ? "default" : "outline"}
                    onClick={(e) => {
                      e.stopPropagation()
                      handleSelectRole(role.name as "Médico" | "Enfermera" | "Paramédico")
                    }}
                  >
                    {isSelected ? "Seleccionado" : "Seleccionar"}
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center mt-8">
          <Button variant="ghost" onClick={() => router.push("/auth/login")}>
            Volver al inicio de sesión
          </Button>
        </div>
      </div>
    </div>
  )
}
