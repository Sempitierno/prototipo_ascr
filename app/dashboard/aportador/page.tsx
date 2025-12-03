"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, Heart, TrendingUp, Calendar } from "lucide-react"
import { MOCK_APORTADORES, formatCurrency, formatDate } from "@/lib/mock-data"

export default function AportadorDashboardPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()
  const [aportador, setAportador] = useState(MOCK_APORTADORES[0])

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "Aportador") {
      router.push("/auth/login")
    }
  }, [user, isAuthenticated, router])

  if (!user) return null

  const totalAportado = aportador.aportes.reduce((sum, a) => sum + a.monto, 0)

  return (
    <DashboardLayout title="Mi Panel de Aportador">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Aporte Mensual</CardTitle>
            <DollarSign className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{formatCurrency(aportador.mandato.monto)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Aportado</CardTitle>
            <TrendingUp className="h-5 w-5 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{formatCurrency(totalAportado)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Aportes Realizados</CardTitle>
            <Calendar className="h-5 w-5 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{aportador.aportes.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Estado</CardTitle>
            <Heart className="h-5 w-5 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-green-600">Activo</div>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Mi Mandato de Aporte</CardTitle>
          <CardDescription>Información de tu compromiso mensual</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b">
              <span className="text-muted-foreground">Nombre:</span>
              <span className="font-semibold">{aportador.nombre}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-muted-foreground">RUT:</span>
              <span className="font-semibold">{aportador.rut}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-muted-foreground">Monto Mensual:</span>
              <span className="font-semibold text-primary">{formatCurrency(aportador.mandato.monto)}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-muted-foreground">Tarjeta:</span>
              <span className="font-semibold">{aportador.mandato.tarjeta}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-muted-foreground">Fecha de Inicio:</span>
              <span className="font-semibold">{formatDate(aportador.mandato.fechaInicio)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Historial de Aportes</CardTitle>
          <CardDescription>Tus contribuciones a la fundación</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {aportador.aportes.map((aporte, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-semibold text-foreground">{formatDate(aporte.fecha)}</p>
                  <p className="text-sm text-muted-foreground">Aporte mensual</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary">{formatCurrency(aporte.monto)}</p>
                  <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded">{aporte.estado}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  )
}
