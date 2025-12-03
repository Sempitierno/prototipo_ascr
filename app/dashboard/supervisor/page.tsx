"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Package, DollarSign, AlertTriangle, Clock } from "lucide-react"
import { MOCK_RESIDENTES, MOCK_APORTADORES, MOCK_INSUMOS, formatCurrency } from "@/lib/mock-data"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function SupervisorDashboardPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "Supervisor") {
      router.push("/auth/login")
    }
  }, [user, isAuthenticated, router])

  if (!user) return null

  const residentesActivos = MOCK_RESIDENTES.filter((r) => r.activo).length
  const totalAportadores = MOCK_APORTADORES.length
  const ingresosMensuales = MOCK_APORTADORES.reduce((sum, a) => sum + a.mandato.monto, 0)
  const insumosStockBajo = MOCK_INSUMOS.filter((i) => i.stock < i.stockMinimo).length

  return (
    <DashboardLayout title="Panel de Supervisor">
      {/* Estadísticas principales */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Residentes Activos</CardTitle>
            <Users className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{residentesActivos}</div>
            <p className="text-xs text-muted-foreground mt-1">Total en la casa de reposo</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Aportadores</CardTitle>
            <DollarSign className="h-5 w-5 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{totalAportadores}</div>
            <p className="text-xs text-muted-foreground mt-1">Con mandatos activos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Ingresos Mensuales</CardTitle>
            <DollarSign className="h-5 w-5 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{formatCurrency(ingresosMensuales)}</div>
            <p className="text-xs text-muted-foreground mt-1">Desde aportes</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Alertas de Stock</CardTitle>
            <AlertTriangle className="h-5 w-5 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-destructive">{insumosStockBajo}</div>
            <p className="text-xs text-muted-foreground mt-1">Insumos bajo mínimo</p>
          </CardContent>
        </Card>
      </div>

      {/* Acciones rápidas */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Acciones Rápidas</CardTitle>
          <CardDescription>Gestión principal de la casa de reposo</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-3">
            <Button asChild variant="outline" className="h-auto py-4 flex-col gap-2 bg-transparent">
              <Link href="/dashboard/supervisor/residentes">
                <Users className="h-6 w-6" />
                <span>Gestionar Residentes</span>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-auto py-4 flex-col gap-2 bg-transparent">
              <Link href="/dashboard/supervisor/insumos">
                <Package className="h-6 w-6" />
                <span>Control de Insumos</span>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-auto py-4 flex-col gap-2 bg-transparent">
              <Link href="/dashboard/supervisor/aportadores">
                <DollarSign className="h-6 w-6" />
                <span>Ver Aportadores</span>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-auto py-4 flex-col gap-2 bg-transparent">
              <Link href="/dashboard/supervisor/marcajes">
                <Clock className="h-6 w-6" />
                <span>Marcajes</span>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-auto py-4 flex-col gap-2 bg-transparent">
              <Link href="/dashboard/supervisor/informes">
                <AlertTriangle className="h-6 w-6" />
                <span>Informes</span>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Alertas importantes */}
      {insumosStockBajo > 0 && (
        <Card className="border-destructive">
          <CardHeader>
            <CardTitle className="text-destructive flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Atención: Stock Bajo
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">
              Hay {insumosStockBajo} insumo(s) por debajo del stock mínimo que requieren reposición.
            </p>
            <Button asChild size="sm" variant="destructive">
              <Link href="/dashboard/supervisor/insumos">Ver Insumos</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </DashboardLayout>
  )
}
