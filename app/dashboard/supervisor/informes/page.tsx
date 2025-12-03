"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  MOCK_APORTADORES,
  MOCK_RESIDENTES,
  MOCK_INSUMOS,
  MOCK_INFORMES,
  formatCurrency,
  formatDate,
} from "@/lib/mock-data"
import { FileText, Download, TrendingUp, DollarSign, Users, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

export default function InformesPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "Supervisor") {
      router.push("/auth/login")
    }
  }, [user, isAuthenticated, router])

  if (!user) return null

  const ingresosMensuales = MOCK_APORTADORES.reduce((sum, a) => sum + a.mandato.monto, 0)
  const totalHistorico = MOCK_APORTADORES.reduce(
    (sum, a) => sum + a.aportes.filter((ap) => ap.estado === "Procesado").reduce((s, ap) => s + ap.monto, 0),
    0,
  )
  const residentesActivos = MOCK_RESIDENTES.filter((r) => r.activo).length

  const aportesChart = [
    { mes: "Sep", monto: 165000 },
    { mes: "Oct", monto: 180000 },
    { mes: "Nov", monto: 180000 },
    { mes: "Dic", monto: 180000 },
    { mes: "Ene", monto: 180000 },
  ]

  const gastosChart = [
    { nombre: "Alimentación", valor: 45, color: "#10b981" },
    { nombre: "Medicamentos", valor: 30, color: "#3b82f6" },
    { nombre: "Personal", valor: 15, color: "#f59e0b" },
    { nombre: "Servicios", valor: 10, color: "#8b5cf6" },
  ]

  const aportadoresChart = MOCK_APORTADORES.map((a) => ({
    nombre: a.nombre.split(" ")[0],
    monto: a.mandato.monto,
  }))

  return (
    <DashboardLayout title="Informes y Reportes">
      <div className="space-y-6">
        <div className="grid md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Ingresos Mensuales</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{formatCurrency(ingresosMensuales)}</div>
              <p className="text-xs text-muted-foreground mt-1">{MOCK_APORTADORES.length} aportadores activos</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Histórico</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(totalHistorico)}</div>
              <p className="text-xs text-muted-foreground mt-1">Aportes procesados</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Residentes</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{residentesActivos}</div>
              <p className="text-xs text-muted-foreground mt-1">Ocupación 15%</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Alertas Stock</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">
                {MOCK_INSUMOS.filter((i) => i.stock < i.stockMinimo).length}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Insumos bajo mínimo</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Evolución de Aportes Mensuales</CardTitle>
            <CardDescription>Ingresos de los últimos 5 meses</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={aportesChart}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mes" />
                <YAxis />
                <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                <Legend />
                <Line type="monotone" dataKey="monto" stroke="#10b981" strokeWidth={2} name="Aportes Mensuales" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Aportes por Aportador</CardTitle>
              <CardDescription>Comparación de montos mensuales</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={aportadoresChart}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="nombre" />
                  <YAxis />
                  <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                  <Bar dataKey="monto" fill="#3b82f6" name="Monto Mensual" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Distribución de Gastos</CardTitle>
              <CardDescription>Porcentaje por categoría</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={gastosChart}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ nombre, valor }) => `${nombre} ${valor}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="valor"
                  >
                    {gastosChart.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Informes Guardados</CardTitle>
            <CardDescription>Histórico de informes generados</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {MOCK_INFORMES.map((informe) => (
                <div key={informe.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium">{informe.titulo}</h4>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(informe.fecha)} • {informe.tipo} • Por {informe.creadoPor}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{informe.descripcion}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Descargar
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Generar Nuevo Informe</CardTitle>
            <CardDescription>Crear informe personalizado</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">
              <FileText className="h-4 w-4 mr-2" />
              Crear Informe Personalizado
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
