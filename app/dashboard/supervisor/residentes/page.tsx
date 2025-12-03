"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { MOCK_RESIDENTES, calcularEdad, type Residente } from "@/lib/mock-data"
import { Plus, Search, Eye } from "lucide-react"

export default function ResidentesPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()
  const [residentes, setResidentes] = useState(MOCK_RESIDENTES)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedResidente, setSelectedResidente] = useState<Residente | null>(null)
  const [showNewForm, setShowNewForm] = useState(false)

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "Supervisor") {
      router.push("/auth/login")
    }
  }, [user, isAuthenticated, router])

  const filteredResidentes = residentes.filter(
    (r) =>
      r.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.apellido.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.rut.includes(searchTerm),
  )

  if (!user) return null

  return (
    <DashboardLayout title="Gestión de Residentes">
      <div className="space-y-6">
        {/* Barra de búsqueda y agregar */}
        <div className="flex gap-4 items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre, apellido o RUT..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Dialog open={showNewForm} onOpenChange={setShowNewForm}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90">
                <Plus className="h-4 w-4 mr-2" />
                Nuevo Residente
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Registrar Nuevo Residente</DialogTitle>
                <DialogDescription>Ingresa los datos del nuevo residente de la casa de reposo</DialogDescription>
              </DialogHeader>
              <form className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>Nombre *</Label>
                    <Input required />
                  </div>
                  <div>
                    <Label>Apellido *</Label>
                    <Input required />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>RUT *</Label>
                    <Input required placeholder="12.345.678-9" />
                  </div>
                  <div>
                    <Label>Fecha de Nacimiento *</Label>
                    <Input type="date" required />
                  </div>
                </div>
                <div>
                  <Label>Estado de Salud</Label>
                  <Input placeholder="Ej: Estable, Hipertensión controlada" />
                </div>
                <div>
                  <Label>Alergias</Label>
                  <Input placeholder="Ej: Penicilina, Ninguna" />
                </div>
                <div>
                  <Label>Cuidados Especiales</Label>
                  <Textarea placeholder="Descripción de cuidados especiales requeridos" />
                </div>
                <div className="border-t pt-4">
                  <h4 className="font-semibold mb-3">Datos del Familiar</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Nombre Familiar *</Label>
                      <Input required />
                    </div>
                    <div>
                      <Label>Relación *</Label>
                      <Input required placeholder="Ej: Hijo/a, Sobrina/o" />
                    </div>
                  </div>
                  <div className="mt-4">
                    <Label>Teléfono Familiar *</Label>
                    <Input required placeholder="+56 9 1234 5678" />
                  </div>
                </div>
                <div className="flex gap-3 justify-end">
                  <Button type="button" variant="outline" onClick={() => setShowNewForm(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit" className="bg-primary hover:bg-primary/90">
                    Registrar Residente
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Lista de residentes */}
        <div className="grid gap-4">
          {filteredResidentes.map((residente) => (
            <Card key={residente.id} className={!residente.activo ? "opacity-50" : ""}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold">
                        {residente.nombre} {residente.apellido}
                      </h3>
                      <span className="text-sm text-muted-foreground">
                        {calcularEdad(residente.fechaNacimiento)} años
                      </span>
                    </div>
                    <div className="grid md:grid-cols-2 gap-x-6 gap-y-2 text-sm">
                      <div>
                        <span className="text-muted-foreground">RUT:</span> {residente.rut}
                      </div>
                      <div>
                        <span className="text-muted-foreground">Ingreso:</span>{" "}
                        {new Date(residente.fechaIngreso).toLocaleDateString("es-CL")}
                      </div>
                      <div>
                        <span className="text-muted-foreground">Estado:</span> {residente.estadoSalud}
                      </div>
                      <div>
                        <span className="text-muted-foreground">Alergias:</span> {residente.alergias}
                      </div>
                      <div className="md:col-span-2">
                        <span className="text-muted-foreground">Familiar:</span> {residente.familiar.nombre} (
                        {residente.familiar.relacion}) - {residente.familiar.telefono}
                      </div>
                    </div>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" onClick={() => setSelectedResidente(residente)}>
                        <Eye className="h-4 w-4 mr-2" />
                        Ver Ficha
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>
                          Ficha de {residente.nombre} {residente.apellido}
                        </DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <Label>Nombre Completo</Label>
                            <p className="text-sm font-medium">
                              {residente.nombre} {residente.apellido}
                            </p>
                          </div>
                          <div>
                            <Label>RUT</Label>
                            <p className="text-sm font-medium">{residente.rut}</p>
                          </div>
                        </div>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <Label>Edad</Label>
                            <p className="text-sm font-medium">{calcularEdad(residente.fechaNacimiento)} años</p>
                          </div>
                          <div>
                            <Label>Fecha de Ingreso</Label>
                            <p className="text-sm font-medium">
                              {new Date(residente.fechaIngreso).toLocaleDateString("es-CL")}
                            </p>
                          </div>
                        </div>
                        <div>
                          <Label>Estado de Salud</Label>
                          <p className="text-sm">{residente.estadoSalud}</p>
                        </div>
                        <div>
                          <Label>Alergias</Label>
                          <p className="text-sm">{residente.alergias}</p>
                        </div>
                        <div>
                          <Label>Medicamentos</Label>
                          <ul className="text-sm list-disc list-inside">
                            {residente.medicamentos.map((med, i) => (
                              <li key={i}>{med}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <Label>Cuidados Especiales</Label>
                          <p className="text-sm">{residente.cuidadosEspeciales}</p>
                        </div>
                        <div className="border-t pt-4">
                          <Label>Familiar Responsable</Label>
                          <p className="text-sm">
                            <strong>{residente.familiar.nombre}</strong> ({residente.familiar.relacion})
                          </p>
                          <p className="text-sm text-muted-foreground">{residente.familiar.telefono}</p>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredResidentes.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No se encontraron residentes</p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
