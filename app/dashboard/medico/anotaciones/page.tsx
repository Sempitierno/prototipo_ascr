"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { MOCK_RESIDENTES, MOCK_ANOTACIONES } from "@/lib/mock-data"
import { Plus } from "lucide-react"

export default function MedicoAnotacionesPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()
  const [showNewForm, setShowNewForm] = useState(false)

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "Personal Medico y Salud") {
      router.push("/auth/login")
    }
  }, [user, isAuthenticated, router])

  if (!user) return null

  const anotacionesRecientes = MOCK_ANOTACIONES.slice().sort(
    (a, b) => new Date(b.fecha + " " + b.hora).getTime() - new Date(a.fecha + " " + a.hora).getTime(),
  )

  return (
    <DashboardLayout title="Registro de Anotaciones">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <p className="text-sm text-muted-foreground">Historial de anotaciones médicas y de cuidados</p>
          <Dialog open={showNewForm} onOpenChange={setShowNewForm}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90">
                <Plus className="h-4 w-4 mr-2" />
                Nueva Anotación
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Registrar Nueva Anotación</DialogTitle>
                <DialogDescription>Registra atención médica o administración de medicamentos</DialogDescription>
              </DialogHeader>
              <form className="space-y-4">
                <div>
                  <Label>Residente *</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar residente" />
                    </SelectTrigger>
                    <SelectContent>
                      {MOCK_RESIDENTES.filter((r) => r.activo).map((residente) => (
                        <SelectItem key={residente.id} value={residente.id}>
                          {residente.nombre} {residente.apellido}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Tipo de Anotación *</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Médica">Médica</SelectItem>
                      <SelectItem value="Medicamento">Administración de Medicamento</SelectItem>
                      <SelectItem value="General">General</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>Fecha *</Label>
                    <Input type="date" required defaultValue={new Date().toISOString().split("T")[0]} />
                  </div>
                  <div>
                    <Label>Hora *</Label>
                    <Input type="time" required defaultValue={new Date().toTimeString().slice(0, 5)} />
                  </div>
                </div>
                <div>
                  <Label>Descripción *</Label>
                  <Textarea
                    required
                    placeholder="Describe la atención médica, medicamento administrado, observaciones, etc."
                    rows={4}
                  />
                </div>
                <div className="flex gap-3 justify-end">
                  <Button type="button" variant="outline" onClick={() => setShowNewForm(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit" className="bg-primary hover:bg-primary/90">
                    Guardar Anotación
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="space-y-4">
          {anotacionesRecientes.map((anotacion) => {
            const residente = MOCK_RESIDENTES.find((r) => r.id === anotacion.residenteId)
            return (
              <Card key={anotacion.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-base">
                        {residente?.nombre} {residente?.apellido}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        {new Date(anotacion.fecha).toLocaleDateString("es-CL")} • {anotacion.hora}
                      </p>
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary">
                      {anotacion.tipo}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground mb-2">{anotacion.descripcion}</p>
                  <p className="text-xs text-muted-foreground">Registrado por: {anotacion.personal}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </DashboardLayout>
  )
}
