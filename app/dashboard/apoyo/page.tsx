"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, CheckCircle } from "lucide-react"
import { MOCK_RESIDENTES, calcularEdad } from "@/lib/mock-data"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function ApoyoDashboardPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "Personal de Apoyo") {
      router.push("/auth/login")
    }
  }, [user, isAuthenticated, router])

  if (!user) return null

  const residentesActivos = MOCK_RESIDENTES.filter((r) => r.activo)

  return (
    <DashboardLayout title="Panel de Personal de Apoyo">
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Residentes Activos</CardTitle>
            <Users className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{residentesActivos.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Tareas del Día</CardTitle>
            <CheckCircle className="h-5 w-5 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">8</div>
            <p className="text-xs text-muted-foreground mt-1">Actividades programadas</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Residentes</CardTitle>
          <CardDescription>Información general para asistencia diaria</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {residentesActivos.map((residente) => (
              <div key={residente.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-semibold text-foreground">
                    {residente.nombre} {residente.apellido}
                  </h4>
                  <p className="text-sm text-muted-foreground">{calcularEdad(residente.fechaNacimiento)} años</p>
                  {residente.cuidadosEspeciales && (
                    <p className="text-sm text-accent mt-1">ℹ️ {residente.cuidadosEspeciales}</p>
                  )}
                </div>
                <Button asChild size="sm" variant="outline">
                  <Link href={`/dashboard/apoyo/residentes/${residente.id}`}>Ver Información</Link>
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  )
}
