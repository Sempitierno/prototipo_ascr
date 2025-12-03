"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { MOCK_RESIDENTES, MOCK_ANOTACIONES, calcularEdad } from "@/lib/mock-data"
import { Search, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

export default function MedicoResidentesPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "Personal Medico y Salud") {
      router.push("/auth/login")
    }
  }, [user, isAuthenticated, router])

  const filteredResidentes = MOCK_RESIDENTES.filter(
    (r) =>
      r.activo &&
      (r.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.apellido.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  if (!user) return null

  return (
    <DashboardLayout title="Fichas de Residentes">
      <div className="space-y-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar residente..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="grid gap-4">
          {filteredResidentes.map((residente) => {
            const anotaciones = MOCK_ANOTACIONES.filter((a) => a.residenteId === residente.id)
            return (
              <Card key={residente.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">
                        {residente.nombre} {residente.apellido}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {calcularEdad(residente.fechaNacimiento)} años • RUT: {residente.rut}
                      </p>
                    </div>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <FileText className="h-4 w-4 mr-2" />
                          Ver Ficha Completa
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>
                            Ficha Médica - {residente.nombre} {residente.apellido}
                          </DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <Label>Edad</Label>
                              <p className="text-sm">{calcularEdad(residente.fechaNacimiento)} años</p>
                            </div>
                            <div>
                              <Label>Fecha de Ingreso</Label>
                              <p className="text-sm">{new Date(residente.fechaIngreso).toLocaleDateString("es-CL")}</p>
                            </div>
                          </div>
                          <div>
                            <Label>Estado de Salud</Label>
                            <p className="text-sm">{residente.estadoSalud}</p>
                          </div>
                          <div>
                            <Label>Alergias</Label>
                            <p
                              className={`text-sm ${residente.alergias !== "Ninguna" ? "text-destructive font-semibold" : ""}`}
                            >
                              {residente.alergias}
                            </p>
                          </div>
                          <div>
                            <Label>Medicamentos Actuales</Label>
                            <ul className="text-sm list-disc list-inside space-y-1">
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
                            <Label>Últimas Anotaciones</Label>
                            <div className="space-y-2 mt-2">
                              {anotaciones.slice(0, 5).map((anotacion) => (
                                <div key={anotacion.id} className="text-sm bg-muted p-3 rounded">
                                  <div className="flex justify-between mb-1">
                                    <span className="font-semibold">{anotacion.tipo}</span>
                                    <span className="text-muted-foreground">
                                      {new Date(anotacion.fecha).toLocaleDateString("es-CL")} - {anotacion.hora}
                                    </span>
                                  </div>
                                  <p>{anotacion.descripcion}</p>
                                  <p className="text-xs text-muted-foreground mt-1">Por: {anotacion.personal}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Estado:</span> {residente.estadoSalud}
                    </div>
                    <div>
                      <span className="text-muted-foreground">Alergias:</span>{" "}
                      <span className={residente.alergias !== "Ninguna" ? "text-destructive font-semibold" : ""}>
                        {residente.alergias}
                      </span>
                    </div>
                    <div className="md:col-span-2">
                      <span className="text-muted-foreground">Medicamentos:</span> {residente.medicamentos.join(", ")}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </DashboardLayout>
  )
}
