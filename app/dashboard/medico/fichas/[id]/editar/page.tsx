"use client"

import { use, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MOCK_RESIDENTES, MOCK_FICHAS_MEDICAS, type Residente, type FichaMedica } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Save, X } from "lucide-react"
import Link from "next/link"

export default function EditarFichaMedicaPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  const [residente, setResidente] = useState<Residente | null>(null)
  const [ficha, setFicha] = useState<FichaMedica | null>(null)

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "Personal Medico y Salud") {
      router.push("/auth/login")
    } else {
      const r = MOCK_RESIDENTES.find((r) => r.id === resolvedParams.id)
      const f = MOCK_FICHAS_MEDICAS.find((f) => f.residenteId === resolvedParams.id)
      if (r) setResidente(r)
      if (f) setFicha(f)
    }
  }, [user, isAuthenticated, router, resolvedParams.id])

  if (!user || !residente || !ficha) return null

  const handleGuardar = () => {
    toast({
      title: "Cambios guardados",
      description: "La ficha médica se ha actualizado correctamente.",
    })
    router.push(`/dashboard/medico/fichas/${residente.id}`)
  }

  return (
    <DashboardLayout title={`Editar Ficha de ${residente.nombre} ${residente.apellido}`}>
      <div className="space-y-6">
        {/* Información del Residente */}
        <Card>
          <CardHeader>
            <CardTitle>Información del Residente</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nombre">Nombre</Label>
                <Input
                  id="nombre"
                  value={residente.nombre}
                  onChange={(e) => setResidente({ ...residente, nombre: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="apellido">Apellido</Label>
                <Input
                  id="apellido"
                  value={residente.apellido}
                  onChange={(e) => setResidente({ ...residente, apellido: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="rut">RUT</Label>
                <Input
                  id="rut"
                  value={residente.rut}
                  onChange={(e) => setResidente({ ...residente, rut: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fechaNacimiento">Fecha de Nacimiento</Label>
                <Input
                  id="fechaNacimiento"
                  type="date"
                  value={residente.fechaNacimiento}
                  onChange={(e) => setResidente({ ...residente, fechaNacimiento: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="estadoSalud">Estado de Salud</Label>
                <Input
                  id="estadoSalud"
                  value={residente.estadoSalud}
                  onChange={(e) => setResidente({ ...residente, estadoSalud: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="alergias">Alergias</Label>
                <Input
                  id="alergias"
                  value={residente.alergias}
                  onChange={(e) => setResidente({ ...residente, alergias: e.target.value })}
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="cuidados">Cuidados Especiales</Label>
                <Textarea
                  id="cuidados"
                  value={residente.cuidadosEspeciales}
                  onChange={(e) => setResidente({ ...residente, cuidadosEspeciales: e.target.value })}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Información Médica */}
        <Card>
          <CardHeader>
            <CardTitle>Información Médica</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="grupoSanguineo">Grupo Sanguíneo</Label>
                <Input
                  id="grupoSanguineo"
                  value={ficha.grupoSanguineo}
                  onChange={(e) => setFicha({ ...ficha, grupoSanguineo: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="presion">Presión Arterial</Label>
                <Input
                  id="presion"
                  value={ficha.presionArterial}
                  onChange={(e) => setFicha({ ...ficha, presionArterial: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="frecuencia">Frecuencia Cardíaca</Label>
                <Input
                  id="frecuencia"
                  value={ficha.frecuenciaCardiaca}
                  onChange={(e) => setFicha({ ...ficha, frecuenciaCardiaca: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="temperatura">Temperatura</Label>
                <Input
                  id="temperatura"
                  value={ficha.temperatura}
                  onChange={(e) => setFicha({ ...ficha, temperatura: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="peso">Peso</Label>
                <Input id="peso" value={ficha.peso} onChange={(e) => setFicha({ ...ficha, peso: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="altura">Altura</Label>
                <Input
                  id="altura"
                  value={ficha.altura}
                  onChange={(e) => setFicha({ ...ficha, altura: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="diagnosticos">Diagnósticos (separados por comas)</Label>
              <Textarea
                id="diagnosticos"
                value={ficha.diagnosticos.join(", ")}
                onChange={(e) => setFicha({ ...ficha, diagnosticos: e.target.value.split(", ") })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tratamientos">Tratamientos (uno por línea)</Label>
              <Textarea
                id="tratamientos"
                rows={4}
                value={ficha.tratamientos.join("\n")}
                onChange={(e) => setFicha({ ...ficha, tratamientos: e.target.value.split("\n") })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="observaciones">Observaciones Médicas</Label>
              <Textarea
                id="observaciones"
                rows={3}
                value={ficha.observaciones}
                onChange={(e) => setFicha({ ...ficha, observaciones: e.target.value })}
              />
            </div>
          </CardContent>
        </Card>

        {/* Información del Tutor */}
        <Card>
          <CardHeader>
            <CardTitle>Información del Tutor / Familiar Responsable</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="tutorNombre">Nombre del Tutor</Label>
                <Input
                  id="tutorNombre"
                  value={residente.tutor.nombre}
                  onChange={(e) =>
                    setResidente({
                      ...residente,
                      tutor: { ...residente.tutor, nombre: e.target.value },
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tutorApellido">Apellido del Tutor</Label>
                <Input
                  id="tutorApellido"
                  value={residente.tutor.apellido}
                  onChange={(e) =>
                    setResidente({
                      ...residente,
                      tutor: { ...residente.tutor, apellido: e.target.value },
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tutorRut">RUT del Tutor</Label>
                <Input
                  id="tutorRut"
                  value={residente.tutor.rut}
                  onChange={(e) =>
                    setResidente({
                      ...residente,
                      tutor: { ...residente.tutor, rut: e.target.value },
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tutorRelacion">Relación con el Residente</Label>
                <Input
                  id="tutorRelacion"
                  value={residente.tutor.relacion}
                  onChange={(e) =>
                    setResidente({
                      ...residente,
                      tutor: { ...residente.tutor, relacion: e.target.value },
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tutorTelefono">Teléfono Principal</Label>
                <Input
                  id="tutorTelefono"
                  value={residente.tutor.telefono}
                  onChange={(e) =>
                    setResidente({
                      ...residente,
                      tutor: { ...residente.tutor, telefono: e.target.value },
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tutorEmergencia">Contacto de Emergencia</Label>
                <Input
                  id="tutorEmergencia"
                  value={residente.tutor.emergenciaContacto}
                  onChange={(e) =>
                    setResidente({
                      ...residente,
                      tutor: { ...residente.tutor, emergenciaContacto: e.target.value },
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tutorEmail">Email</Label>
                <Input
                  id="tutorEmail"
                  type="email"
                  value={residente.tutor.email}
                  onChange={(e) =>
                    setResidente({
                      ...residente,
                      tutor: { ...residente.tutor, email: e.target.value },
                    })
                  }
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="tutorDireccion">Dirección</Label>
                <Input
                  id="tutorDireccion"
                  value={residente.tutor.direccion}
                  onChange={(e) =>
                    setResidente({
                      ...residente,
                      tutor: { ...residente.tutor, direccion: e.target.value },
                    })
                  }
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Botones de acción */}
        <div className="flex justify-end gap-3">
          <Button variant="outline" asChild>
            <Link href={`/dashboard/medico/fichas/${residente.id}`}>
              <X className="h-4 w-4 mr-2" />
              Cancelar
            </Link>
          </Button>
          <Button onClick={handleGuardar}>
            <Save className="h-4 w-4 mr-2" />
            Guardar Cambios
          </Button>
        </div>
      </div>
    </DashboardLayout>
  )
}
