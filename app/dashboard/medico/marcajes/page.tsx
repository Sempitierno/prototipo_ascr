"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, LogIn, LogOut, Calendar } from "lucide-react"
import { MOCK_MARCAJES, type Marcaje } from "@/lib/mock-data"

export default function MedicoMarcajesPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()
  const [marcajes, setMarcajes] = useState<Marcaje[]>([])
  const [ultimoMarcaje, setUltimoMarcaje] = useState<Marcaje | null>(null)

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "Personal Medico y Salud") {
      router.push("/auth/login")
    }
  }, [user, isAuthenticated, router])

  useEffect(() => {
    // Filtrar marcajes del usuario actual
    const misMarcajes = MOCK_MARCAJES.filter((m) => m.tipo === "trabajador" && m.personaNombre === user?.name).sort(
      (a, b) => new Date(b.fecha + " " + b.hora).getTime() - new Date(a.fecha + " " + a.hora).getTime(),
    )

    setMarcajes(misMarcajes)
    setUltimoMarcaje(misMarcajes[0] || null)
  }, [user])

  if (!user) return null

  const registrarMarcaje = (accion: "entrada" | "salida") => {
    const ahora = new Date()
    const nuevoMarcaje: Marcaje = {
      id: Date.now().toString(),
      tipo: "trabajador",
      personaId: user.id,
      personaNombre: user.name,
      accion,
      fecha: ahora.toISOString().split("T")[0],
      hora: ahora.toTimeString().split(" ")[0].substring(0, 5),
      registradoPor: "Sistema automático",
    }

    setMarcajes([nuevoMarcaje, ...marcajes])
    setUltimoMarcaje(nuevoMarcaje)
  }

  const puedeMarcarSalida = ultimoMarcaje?.accion === "entrada"
  const puedeMarcarEntrada = !ultimoMarcaje || ultimoMarcaje.accion === "salida"

  return (
    <DashboardLayout title="Mi Marcaje">
      <div className="space-y-6">
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Registrar Asistencia
            </CardTitle>
            <CardDescription>Registra tu entrada o salida del establecimiento</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Button
                size="lg"
                onClick={() => registrarMarcaje("entrada")}
                disabled={!puedeMarcarEntrada}
                className="flex-1 gap-2"
              >
                <LogIn className="h-5 w-5" />
                Marcar Entrada
              </Button>
              <Button
                size="lg"
                variant="secondary"
                onClick={() => registrarMarcaje("salida")}
                disabled={!puedeMarcarSalida}
                className="flex-1 gap-2"
              >
                <LogOut className="h-5 w-5" />
                Marcar Salida
              </Button>
            </div>

            {ultimoMarcaje && (
              <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground mb-2">Último marcaje:</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-foreground">
                      {ultimoMarcaje.accion === "entrada" ? "Entrada" : "Salida"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {ultimoMarcaje.fecha} a las {ultimoMarcaje.hora}
                    </p>
                  </div>
                  <Badge variant={ultimoMarcaje.accion === "entrada" ? "default" : "secondary"}>
                    {ultimoMarcaje.accion === "entrada" ? "Dentro" : "Fuera"}
                  </Badge>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Historial de Marcajes
            </CardTitle>
            <CardDescription>Tus registros de asistencia recientes</CardDescription>
          </CardHeader>
          <CardContent>
            {marcajes.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No hay marcajes registrados</p>
            ) : (
              <div className="space-y-3">
                {marcajes.map((marcaje) => (
                  <div
                    key={marcaje.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/30 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`h-10 w-10 rounded-full flex items-center justify-center ${
                          marcaje.accion === "entrada" ? "bg-primary/10" : "bg-secondary/30"
                        }`}
                      >
                        {marcaje.accion === "entrada" ? (
                          <LogIn className="h-5 w-5 text-primary" />
                        ) : (
                          <LogOut className="h-5 w-5 text-secondary-foreground" />
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground capitalize">{marcaje.accion}</p>
                        <p className="text-sm text-muted-foreground">
                          {marcaje.fecha} - {marcaje.hora}
                        </p>
                      </div>
                    </div>
                    <Badge variant={marcaje.accion === "entrada" ? "default" : "outline"}>{marcaje.accion}</Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
