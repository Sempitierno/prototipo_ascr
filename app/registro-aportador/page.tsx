"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Heart, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function RegistroAportadorPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    nombre: "",
    rut: "",
    email: "",
    telefono: "",
    monto: "",
    tarjeta: "",
    fechaInicio: "",
  })
  const router = useRouter()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step === 1) {
      setStep(2)
    } else {
      // Guardar en localStorage (simulación)
      const aportadores = JSON.parse(localStorage.getItem("aportadores") || "[]")
      aportadores.push({
        ...formData,
        id: Date.now().toString(),
        fechaRegistro: new Date().toISOString(),
      })
      localStorage.setItem("aportadores", JSON.stringify(aportadores))
      setStep(3)
    }
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10 bg-background">
      <div className="w-full max-w-2xl">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="h-10 w-10 text-primary" />
            <span className="text-2xl font-bold text-primary font-serif">Fundación Apoyo</span>
          </div>

          {step === 3 ? (
            <Card>
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <CheckCircle className="h-16 w-16 text-green-600" />
                </div>
                <CardTitle className="text-2xl">¡Registro Exitoso!</CardTitle>
                <CardDescription>Tu mandato de aporte ha sido creado correctamente</CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <p className="text-muted-foreground">
                  Gracias por tu generosidad. Tu aporte de{" "}
                  <strong>${Number.parseInt(formData.monto).toLocaleString("es-CL")}</strong> mensuales será procesado a
                  partir del {new Date(formData.fechaInicio).toLocaleDateString("es-CL")}.
                </p>
                <div className="flex gap-3 justify-center">
                  <Button asChild className="bg-primary hover:bg-primary/90">
                    <Link href="/auth/login">Iniciar Sesión</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href="/">Volver al Inicio</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">{step === 1 ? "Registro de Aportador" : "Mandato de Aporte"}</CardTitle>
                <CardDescription>
                  {step === 1 ? "Ingresa tus datos personales" : "Configura tu aporte mensual"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit}>
                  {step === 1 ? (
                    <div className="flex flex-col gap-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="nombre">Nombre Completo *</Label>
                          <Input
                            id="nombre"
                            name="nombre"
                            type="text"
                            required
                            value={formData.nombre}
                            onChange={handleChange}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="rut">RUT *</Label>
                          <Input
                            id="rut"
                            name="rut"
                            type="text"
                            placeholder="12.345.678-9"
                            required
                            value={formData.rut}
                            onChange={handleChange}
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="email">Correo Electrónico *</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="correo@ejemplo.com"
                            required
                            value={formData.email}
                            onChange={handleChange}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="telefono">Teléfono *</Label>
                          <Input
                            id="telefono"
                            name="telefono"
                            type="tel"
                            placeholder="+56 9 1234 5678"
                            required
                            value={formData.telefono}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="monto">Monto Mensual a Aportar (CLP) *</Label>
                        <Input
                          id="monto"
                          name="monto"
                          type="number"
                          placeholder="50000"
                          required
                          min="1000"
                          value={formData.monto}
                          onChange={handleChange}
                        />
                        <p className="text-xs text-muted-foreground">Monto mínimo: $1.000</p>
                      </div>

                      <div className="grid gap-2">
                        <Label htmlFor="tarjeta">Número de Tarjeta Retail *</Label>
                        <Input
                          id="tarjeta"
                          name="tarjeta"
                          type="text"
                          placeholder="XXXX-XXXX-XXXX-1234"
                          required
                          value={formData.tarjeta}
                          onChange={handleChange}
                        />
                        <p className="text-xs text-muted-foreground">
                          Tarjetas aceptadas: Falabella, Ripley, Paris, etc.
                        </p>
                      </div>

                      <div className="grid gap-2">
                        <Label htmlFor="fechaInicio">Fecha de Inicio del Aporte *</Label>
                        <Input
                          id="fechaInicio"
                          name="fechaInicio"
                          type="date"
                          required
                          value={formData.fechaInicio}
                          onChange={handleChange}
                          min={new Date().toISOString().split("T")[0]}
                        />
                      </div>

                      <div className="bg-muted p-4 rounded-lg text-sm text-muted-foreground">
                        <p className="font-semibold mb-2">Información importante:</p>
                        <ul className="list-disc list-inside space-y-1">
                          <li>El cargo se realizará mensualmente el día 1</li>
                          <li>Puedes modificar o cancelar tu mandato en cualquier momento</li>
                          <li>Recibirás comprobantes de tus aportes por correo</li>
                        </ul>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3 mt-6">
                    {step === 2 && (
                      <Button type="button" variant="outline" onClick={() => setStep(1)}>
                        Anterior
                      </Button>
                    )}
                    <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90">
                      {step === 1 ? "Siguiente" : "Crear Mandato"}
                    </Button>
                  </div>
                </form>

                <div className="mt-4 text-center text-sm">
                  ¿Ya tienes cuenta?{" "}
                  <Link href="/auth/login" className="underline underline-offset-4 text-primary">
                    Inicia sesión
                  </Link>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
