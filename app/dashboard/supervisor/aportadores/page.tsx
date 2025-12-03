"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MOCK_APORTADORES, formatCurrency, formatDate } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, XCircle } from "lucide-react"

export default function AportadoresPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "Supervisor") {
      router.push("/auth/login")
    }
  }, [user, isAuthenticated, router])

  if (!user) return null

  const totalAportes = MOCK_APORTADORES.reduce(
    (sum, a) => sum + a.aportes.filter((ap) => ap.estado === "Procesado").reduce((s, ap) => s + ap.monto, 0),
    0,
  )

  return (
    <DashboardLayout title="Gestión de Aportadores">
      <div className="space-y-6">
        {/* Resumen */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Aportadores</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{MOCK_APORTADORES.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Ingresos Mensuales</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatCurrency(MOCK_APORTADORES.reduce((sum, a) => sum + a.mandato.monto, 0))}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Histórico</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(totalAportes)}</div>
            </CardContent>
          </Card>
        </div>

        {/* Lista de aportadores */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Lista de Aportadores</h3>
          {MOCK_APORTADORES.map((aportador) => (
            <Card key={aportador.id}>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-lg font-semibold">{aportador.nombre}</h4>
                      <p className="text-sm text-muted-foreground">RUT: {aportador.rut}</p>
                      <p className="text-sm text-muted-foreground">{aportador.email}</p>
                      <p className="text-sm text-muted-foreground">{aportador.telefono}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">{formatCurrency(aportador.mandato.monto)}</div>
                      <p className="text-xs text-muted-foreground">mensual</p>
                      <Badge variant={aportador.mandato.activo ? "default" : "secondary"} className="mt-2">
                        {aportador.mandato.activo ? "Activo" : "Inactivo"}
                      </Badge>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <h5 className="text-sm font-semibold mb-3">Últimos Aportes</h5>
                    <div className="space-y-2">
                      {aportador.aportes.slice(0, 3).map((aporte, i) => (
                        <div key={i} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            {aporte.estado === "Procesado" && <CheckCircle className="h-4 w-4 text-green-600" />}
                            {aporte.estado === "Pendiente" && <Clock className="h-4 w-4 text-yellow-600" />}
                            {aporte.estado === "Rechazado" && <XCircle className="h-4 w-4 text-red-600" />}
                            <span>{formatDate(aporte.fecha)}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{formatCurrency(aporte.monto)}</span>
                            <Badge
                              variant={
                                aporte.estado === "Procesado"
                                  ? "default"
                                  : aporte.estado === "Pendiente"
                                    ? "secondary"
                                    : "destructive"
                              }
                              className="text-xs"
                            >
                              {aporte.estado}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
