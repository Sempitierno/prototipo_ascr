"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, UtensilsCrossed } from "lucide-react"
import { MOCK_RESIDENTES, calcularEdad } from "@/lib/mock-data"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function AlimentacionDashboardPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "Personal De Alimentación Colectiva") {
      router.push("/auth/login")
    }
  }, [user, isAuthenticated, router])

  if (!user) return null

  const residentesActivos = MOCK_RESIDENTES.filter((r) => r.activo)
  const dietasEspeciales = residentesActivos.filter((r) => r.cuidadosEspeciales?.toLowerCase().includes("dieta")).length

  return (
    <DashboardLayout title="Panel de Alimentación">
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Residentes a Alimentar</CardTitle>
            <Users className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{residentesActivos.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Dietas Especiales</CardTitle>
            <UtensilsCrossed className="h-5 w-5 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{dietasEspeciales}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Residentes y Dietas</CardTitle>
          <CardDescription>Información nutricional de cada residente</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {residentesActivos.map((residente) => (
              <div key={residente.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">
                    {residente.nombre} {residente.apellido}
                  </h4>
                  <p className="text-sm text-muted-foreground">{calcularEdad(residente.fechaNacimiento)} años</p>
                  {residente.cuidadosEspeciales && (
                    <p className="text-sm text-accent mt-1">📋 {residente.cuidadosEspeciales}</p>
                  )}
                  {residente.alergias !== "Ninguna" && (
                    <p className="text-sm text-destructive mt-1">⚠️ Alergias: {residente.alergias}</p>
                  )}
                </div>
                <Button asChild size="sm" variant="outline">
                  <Link href={`/dashboard/alimentacion/residentes/${residente.id}`}>Ver Detalles</Link>
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  )
}
