"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MOCK_RESIDENTES, MOCK_FICHAS_MEDICAS } from "@/lib/mock-data"
import { Edit, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

export default function FichasMedicasPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "Personal Medico y Salud") {
      router.push("/auth/login")
    }
  }, [user, isAuthenticated, router])

  if (!user) return null

  return (
    <DashboardLayout title="Fichas Médicas">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Gestión de Fichas Médicas</CardTitle>
            <CardDescription>Ver y editar información médica de residentes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_RESIDENTES.map((residente) => {
                const ficha = MOCK_FICHAS_MEDICAS.find((f) => f.residenteId === residente.id)
                return (
                  <div key={residente.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium">
                          {residente.nombre} {residente.apellido}
                        </h4>
                        <Badge variant="outline">{residente.rut}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{residente.estadoSalud}</p>
                      {ficha && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Última actualización: {ficha.ultimaActualizacion} por {ficha.actualizadoPor}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button asChild variant="outline" size="sm">
                        <Link href={`/dashboard/medico/fichas/${residente.id}`}>
                          <Eye className="h-4 w-4 mr-2" />
                          Ver Ficha
                        </Link>
                      </Button>
                      <Button asChild size="sm">
                        <Link href={`/dashboard/medico/fichas/${residente.id}/editar`}>
                          <Edit className="h-4 w-4 mr-2" />
                          Editar
                        </Link>
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
