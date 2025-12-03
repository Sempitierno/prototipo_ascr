"use client"

import { use, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MOCK_RESIDENTES, MOCK_FICHAS_MEDICAS, calcularEdad } from "@/lib/mock-data"
import { User, Heart, Phone, MapPin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

export default function VerFichaMedicaPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "Personal Medico y Salud") {
      router.push("/auth/login")
    }
  }, [user, isAuthenticated, router])

  if (!user) return null

  const residente = MOCK_RESIDENTES.find((r) => r.id === resolvedParams.id)
  const ficha = MOCK_FICHAS_MEDICAS.find((f) => f.residenteId === resolvedParams.id)

  if (!residente || !ficha) {
    return <DashboardLayout title="Ficha No Encontrada">Residente no encontrado</DashboardLayout>
  }

  return (
    <DashboardLayout title={`Ficha de ${residente.nombre} ${residente.apellido}`}>
      <div className="space-y-6">
        {/* Información del Residente */}
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Información del Residente
                </CardTitle>
                <CardDescription>Datos personales básicos</CardDescription>
              </div>
              <Button asChild>
                <Link href={`/dashboard/medico/fichas/${residente.id}/editar`}>Editar Ficha</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Nombre Completo</p>
                <p className="text-base">
                  {residente.nombre} {residente.apellido}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">RUT</p>
                <p className="text-base">{residente.rut}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Fecha de Nacimiento</p>
                <p className="text-base">
                  {residente.fechaNacimiento} ({calcularEdad(residente.fechaNacimiento)} años)
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Fecha de Ingreso</p>
                <p className="text-base">{residente.fechaIngreso}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm font-medium text-muted-foreground">Estado de Salud</p>
                <p className="text-base">{residente.estadoSalud}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Información Médica */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="h-5 w-5" />
              Información Médica
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Grupo Sanguíneo</p>
                <p className="text-base font-semibold">{ficha.grupoSanguineo}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Presión Arterial</p>
                <p className="text-base">{ficha.presionArterial}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Frecuencia Cardíaca</p>
                <p className="text-base">{ficha.frecuenciaCardiaca}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Temperatura</p>
                <p className="text-base">{ficha.temperatura}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Peso</p>
                <p className="text-base">{ficha.peso}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Altura</p>
                <p className="text-base">{ficha.altura}</p>
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Diagnósticos</p>
              <div className="flex flex-wrap gap-2">
                {ficha.diagnosticos.map((diag, i) => (
                  <Badge key={i} variant="destructive">
                    {diag}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Tratamientos Activos</p>
              <ul className="list-disc list-inside space-y-1">
                {ficha.tratamientos.map((trat, i) => (
                  <li key={i} className="text-sm">
                    {trat}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Alergias</p>
              <Badge variant="outline" className="bg-yellow-50">
                {residente.alergias}
              </Badge>
            </div>

            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Cuidados Especiales</p>
              <p className="text-sm">{residente.cuidadosEspeciales}</p>
            </div>

            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Observaciones Médicas</p>
              <p className="text-sm">{ficha.observaciones}</p>
            </div>

            <div className="pt-2 border-t">
              <p className="text-xs text-muted-foreground">
                Última actualización: {ficha.ultimaActualizacion} por {ficha.actualizadoPor}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Información del Tutor */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Información del Tutor / Familiar Responsable
            </CardTitle>
            <CardDescription>Contacto de emergencia y responsable legal</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Nombre Completo</p>
                <p className="text-base font-medium">
                  {residente.tutor.nombre} {residente.tutor.apellido}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">RUT</p>
                <p className="text-base">{residente.tutor.rut}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Relación</p>
                <Badge>{residente.tutor.relacion}</Badge>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                  <Phone className="h-4 w-4" />
                  Teléfono Principal
                </p>
                <p className="text-base">{residente.tutor.telefono}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                  <Phone className="h-4 w-4" />
                  Contacto de Emergencia
                </p>
                <p className="text-base">{residente.tutor.emergenciaContacto}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                  <Mail className="h-4 w-4" />
                  Email
                </p>
                <p className="text-base">{residente.tutor.email}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  Dirección
                </p>
                <p className="text-base">{residente.tutor.direccion}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button asChild variant="outline">
            <Link href="/dashboard/medico/fichas">Volver a la Lista</Link>
          </Button>
        </div>
      </div>
    </DashboardLayout>
  )
}
