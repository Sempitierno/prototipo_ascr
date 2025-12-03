"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, ClipboardList, Activity } from "lucide-react"
import { MOCK_RESIDENTES, MOCK_ANOTACIONES, calcularEdad } from "@/lib/mock-data"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function MedicoDashboardPage() {
  const { user, isAuthenticated, medicalSubRole } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "Personal Medico y Salud") {
      router.push("/auth/login")
      return
    }

    if (!medicalSubRole) {
      router.push("/dashboard/medico/seleccionar-rol")
    }
  }, [user, isAuthenticated, medicalSubRole, router])

  if (!user || !medicalSubRole) return null

  const residentesActivos = MOCK_RESIDENTES.filter((r) => r.activo)
  const anotacionesHoy = MOCK_ANOTACIONES.filter((a) => a.fecha === new Date().toISOString().split("T")[0]).length

  return (
    <DashboardLayout title="Panel Médico">
      <div className="mb-6 p-4 bg-gradient-to-r from-teal-500/10 to-blue-500/10 rounded-lg border border-teal-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Rol actual</p>
            <h2 className="text-2xl font-bold text-foreground">{medicalSubRole}</h2>
          </div>
          <Button variant="outline" size="sm" onClick={() => router.push("/dashboard/medico/seleccionar-rol")}>
            Cambiar Rol
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pacientes Activos</CardTitle>
            <Users className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{residentesActivos.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Anotaciones Hoy</CardTitle>
            <ClipboardList className="h-5 w-5 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{anotacionesHoy}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Cuidados Especiales</CardTitle>
            <Activity className="h-5 w-5 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">
              {residentesActivos.filter((r) => r.cuidadosEspeciales).length}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Lista de Residentes</CardTitle>
          <CardDescription>Pacientes bajo cuidado médico</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {residentesActivos.map((residente) => (
              <div
                key={residente.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div>
                  <h4 className="font-semibold text-foreground">
                    {residente.nombre} {residente.apellido}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {calcularEdad(residente.fechaNacimiento)} años • {residente.estadoSalud}
                  </p>
                  {residente.alergias !== "Ninguna" && (
                    <p className="text-xs text-destructive mt-1">⚠️ Alergias: {residente.alergias}</p>
                  )}
                </div>
                <Button asChild size="sm" variant="outline">
                  <Link href={`/dashboard/medico/residentes/${residente.id}`}>Ver Ficha</Link>
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  )
}
