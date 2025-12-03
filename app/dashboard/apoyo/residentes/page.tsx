"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Phone, Mail, MapPin, AlertCircle } from "lucide-react"
import { MOCK_RESIDENTES, calcularEdad, formatDate } from "@/lib/mock-data"

export default function ApoyoResidentesPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "Personal de Apoyo") {
      router.push("/auth/login")
    }
  }, [user, isAuthenticated, router])

  if (!user) return null

  const residentesActivos = MOCK_RESIDENTES.filter((r) => r.activo)

  return (
    <DashboardLayout title="Información de Residentes">
      <div className="space-y-6">
        {residentesActivos.map((residente) => (
          <Card key={residente.id} className="overflow-hidden">
            <CardHeader className="bg-primary/5 border-b">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl">
                    {residente.nombre} {residente.apellido}
                  </CardTitle>
                  <CardDescription className="text-base mt-1">
                    {calcularEdad(residente.fechaNacimiento)} años • RUT: {residente.rut}
                  </CardDescription>
                </div>
                <Badge variant="secondary" className="text-sm">
                  <Users className="h-3 w-3 mr-1" />
                  Activo
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Información del Residente */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg text-foreground flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    Información del Residente
                  </h3>
                  <div className="space-y-3 pl-7">
                    <div>
                      <p className="text-sm text-muted-foreground">Fecha de Nacimiento</p>
                      <p className="font-medium">{formatDate(residente.fechaNacimiento)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Fecha de Ingreso</p>
                      <p className="font-medium">{formatDate(residente.fechaIngreso)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Estado de Salud</p>
                      <p className="font-medium">{residente.estadoSalud}</p>
                    </div>
                    {residente.alergias !== "Ninguna" && (
                      <div className="p-3 bg-destructive/10 rounded-lg border border-destructive/20">
                        <p className="text-sm font-semibold text-destructive flex items-center gap-2">
                          <AlertCircle className="h-4 w-4" />
                          Alergias
                        </p>
                        <p className="text-sm text-foreground mt-1">{residente.alergias}</p>
                      </div>
                    )}
                    {residente.cuidadosEspeciales && (
                      <div className="p-3 bg-accent/10 rounded-lg border border-accent/20">
                        <p className="text-sm font-semibold text-accent-foreground">Cuidados Especiales</p>
                        <p className="text-sm text-foreground mt-1">{residente.cuidadosEspeciales}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Información del Tutor */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg text-foreground flex items-center gap-2">
                    <Phone className="h-5 w-5 text-primary" />
                    Información del Tutor
                  </h3>
                  <div className="space-y-3 pl-7">
                    <div>
                      <p className="text-sm text-muted-foreground">Nombre Completo</p>
                      <p className="font-medium">
                        {residente.tutor.nombre} {residente.tutor.apellido}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">RUT</p>
                      <p className="font-medium">{residente.tutor.rut}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Relación</p>
                      <Badge variant="outline">{residente.tutor.relacion}</Badge>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        Teléfono
                      </p>
                      <p className="font-medium">{residente.tutor.telefono}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        Email
                      </p>
                      <p className="font-medium text-sm">{residente.tutor.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        Dirección
                      </p>
                      <p className="font-medium text-sm">{residente.tutor.direccion}</p>
                    </div>
                    <div className="p-3 bg-primary/5 rounded-lg border border-primary/20 mt-4">
                      <p className="text-sm font-semibold text-primary">Contacto de Emergencia</p>
                      <p className="font-medium mt-1">{residente.tutor.emergenciaContacto}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  )
}
