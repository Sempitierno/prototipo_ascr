"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MOCK_MARCAJES, MOCK_RESIDENTES, MOCK_USERS, type Marcaje } from "@/lib/mock-data"
import { Clock, LogIn, LogOut, Plus, User, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"

export default function MarcajesPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()
  const [marcajes, setMarcajes] = useState<Marcaje[]>(MOCK_MARCAJES)
  const [openDialog, setOpenDialog] = useState(false)
  const [tipo, setTipo] = useState<"trabajador" | "residente">("trabajador")
  const [accion, setAccion] = useState<"entrada" | "salida">("entrada")
  const [personaId, setPersonaId] = useState("")
  const [motivo, setMotivo] = useState("")
  const [acompanante, setAcompanante] = useState("")

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "Supervisor") {
      router.push("/auth/login")
    }
  }, [user, isAuthenticated, router])

  if (!user) return null

  const handleRegistrarMarcaje = () => {
    if (!personaId) return

    const persona =
      tipo === "trabajador"
        ? MOCK_USERS.find((u) => u.id === personaId)
        : MOCK_RESIDENTES.find((r) => r.id === personaId)

    if (!persona) return

    const nuevoMarcaje: Marcaje = {
      id: String(marcajes.length + 1),
      tipo,
      personaId,
      personaNombre: "name" in persona ? persona.name : `${persona.nombre} ${persona.apellido}`,
      accion,
      fecha: new Date().toISOString().split("T")[0],
      hora: new Date().toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit" }),
      motivo: tipo === "residente" ? motivo : undefined,
      acompanante: tipo === "residente" ? acompanante : undefined,
      registradoPor: user.name,
    }

    setMarcajes([nuevoMarcaje, ...marcajes])
    setOpenDialog(false)
    setPersonaId("")
    setMotivo("")
    setAcompanante("")
  }

  const marcajesHoy = marcajes.filter((m) => m.fecha === new Date().toISOString().split("T")[0])
  const trabajadoresPresentes = marcajesHoy.filter((m) => m.tipo === "trabajador" && m.accion === "entrada").length
  const residentesFuera = marcajesHoy.filter((m) => m.tipo === "residente" && m.accion === "salida").length

  return (
    <DashboardLayout title="Control de Marcajes">
      <div className="space-y-6">
        {/* Estadísticas del día */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Trabajadores Presentes</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{trabajadoresPresentes}</div>
              <p className="text-xs text-muted-foreground mt-1">En la fundación ahora</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Residentes Fuera</CardTitle>
              <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">{residentesFuera}</div>
              <p className="text-xs text-muted-foreground mt-1">De paseo con tutores</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Marcajes Hoy</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{marcajesHoy.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Registros del día</p>
            </CardContent>
          </Card>
        </div>

        {/* Botón para registrar nuevo marcaje */}
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <DialogTrigger asChild>
            <Button className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Registrar Nuevo Marcaje
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Registrar Marcaje</DialogTitle>
              <DialogDescription>Registra entrada o salida de trabajadores y residentes</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="tipo">Tipo de Persona</Label>
                <Select value={tipo} onValueChange={(v) => setTipo(v as "trabajador" | "residente")}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="trabajador">Trabajador</SelectItem>
                    <SelectItem value="residente">Residente</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="accion">Acción</Label>
                <Select value={accion} onValueChange={(v) => setAccion(v as "entrada" | "salida")}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="entrada">Entrada</SelectItem>
                    <SelectItem value="salida">Salida</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="persona">{tipo === "trabajador" ? "Trabajador" : "Residente"}</Label>
                <Select value={personaId} onValueChange={setPersonaId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar..." />
                  </SelectTrigger>
                  <SelectContent>
                    {tipo === "trabajador"
                      ? MOCK_USERS.filter((u) => u.role !== "Aportador").map((u) => (
                          <SelectItem key={u.id} value={u.id}>
                            {u.name}
                          </SelectItem>
                        ))
                      : MOCK_RESIDENTES.map((r) => (
                          <SelectItem key={r.id} value={r.id}>
                            {r.nombre} {r.apellido}
                          </SelectItem>
                        ))}
                  </SelectContent>
                </Select>
              </div>

              {tipo === "residente" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="motivo">Motivo</Label>
                    <Input
                      id="motivo"
                      placeholder="Ej: Paseo al parque"
                      value={motivo}
                      onChange={(e) => setMotivo(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="acompanante">Acompañante (Tutor/Familiar)</Label>
                    <Input
                      id="acompanante"
                      placeholder="Nombre del acompañante"
                      value={acompanante}
                      onChange={(e) => setAcompanante(e.target.value)}
                    />
                  </div>
                </>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpenDialog(false)}>
                Cancelar
              </Button>
              <Button onClick={handleRegistrarMarcaje}>Registrar</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Historial de marcajes */}
        <Card>
          <CardHeader>
            <CardTitle>Historial de Marcajes</CardTitle>
            <CardDescription>Registro de entradas y salidas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {marcajes.map((marcaje) => (
                <div key={marcaje.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    {marcaje.accion === "entrada" ? (
                      <LogIn className="h-5 w-5 text-green-600" />
                    ) : (
                      <LogOut className="h-5 w-5 text-red-600" />
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{marcaje.personaNombre}</p>
                        <Badge variant={marcaje.tipo === "trabajador" ? "default" : "secondary"}>
                          {marcaje.tipo === "trabajador" ? "Trabajador" : "Residente"}
                        </Badge>
                        <Badge variant={marcaje.accion === "entrada" ? "default" : "destructive"}>
                          {marcaje.accion === "entrada" ? "Entrada" : "Salida"}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {marcaje.fecha} a las {marcaje.hora}
                      </p>
                      {marcaje.motivo && <p className="text-sm text-muted-foreground">Motivo: {marcaje.motivo}</p>}
                      {marcaje.acompanante && (
                        <p className="text-sm text-muted-foreground">Con: {marcaje.acompanante}</p>
                      )}
                      <p className="text-xs text-muted-foreground">Registrado por: {marcaje.registradoPor}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
