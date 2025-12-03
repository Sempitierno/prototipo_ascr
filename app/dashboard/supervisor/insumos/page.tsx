"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { MOCK_INSUMOS, type Insumo } from "@/lib/mock-data"
import { Plus, Package, AlertTriangle } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function InsumosPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()
  const [insumos, setInsumos] = useState(MOCK_INSUMOS)
  const [filterCategoria, setFilterCategoria] = useState<string>("all")
  const [showNewForm, setShowNewForm] = useState(false)
  const [showCompraForm, setShowCompraForm] = useState(false)
  const [selectedInsumo, setSelectedInsumo] = useState<Insumo | null>(null)

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "Supervisor") {
      router.push("/auth/login")
    }
  }, [user, isAuthenticated, router])

  const filteredInsumos = filterCategoria === "all" ? insumos : insumos.filter((i) => i.categoria === filterCategoria)

  if (!user) return null

  return (
    <DashboardLayout title="Control de Insumos">
      <div className="space-y-6">
        {/* Filtros y agregar */}
        <div className="flex gap-4 items-center">
          <Select value={filterCategoria} onValueChange={setFilterCategoria}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Categoría" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas las categorías</SelectItem>
              <SelectItem value="Medicamento">Medicamentos</SelectItem>
              <SelectItem value="Alimento">Alimentos</SelectItem>
              <SelectItem value="Higiene">Higiene</SelectItem>
              <SelectItem value="Otro">Otros</SelectItem>
            </SelectContent>
          </Select>
          <Dialog open={showNewForm} onOpenChange={setShowNewForm}>
            <DialogTrigger asChild>
              <Button className="ml-auto bg-primary hover:bg-primary/90">
                <Plus className="h-4 w-4 mr-2" />
                Registrar Compra
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Registrar Compra de Insumo</DialogTitle>
                <DialogDescription>Ingresa los detalles de la compra realizada</DialogDescription>
              </DialogHeader>
              <form className="space-y-4">
                <div>
                  <Label>Nombre del Insumo *</Label>
                  <Input required placeholder="Ej: Enalapril 10mg" />
                </div>
                <div>
                  <Label>Categoría *</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Medicamento">Medicamento</SelectItem>
                      <SelectItem value="Alimento">Alimento</SelectItem>
                      <SelectItem value="Higiene">Higiene</SelectItem>
                      <SelectItem value="Otro">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>Cantidad *</Label>
                    <Input type="number" required min="1" />
                  </div>
                  <div>
                    <Label>Unidad *</Label>
                    <Input required placeholder="Ej: unidades, kg, litros" />
                  </div>
                </div>
                <div>
                  <Label>Stock Mínimo *</Label>
                  <Input type="number" required min="0" />
                </div>
                <div className="flex gap-3 justify-end">
                  <Button type="button" variant="outline" onClick={() => setShowNewForm(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit" className="bg-primary hover:bg-primary/90">
                    Registrar
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Lista de insumos */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredInsumos.map((insumo) => {
            const stockBajo = insumo.stock < insumo.stockMinimo
            return (
              <Card key={insumo.id} className={stockBajo ? "border-destructive" : ""}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-base">{insumo.nombre}</CardTitle>
                    {stockBajo && <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0" />}
                  </div>
                  <Badge variant="outline" className="w-fit">
                    {insumo.categoria}
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Stock actual:</span>
                    <span className={`font-semibold ${stockBajo ? "text-destructive" : ""}`}>
                      {insumo.stock} {insumo.unidad}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Stock mínimo:</span>
                    <span className="text-sm">
                      {insumo.stockMinimo} {insumo.unidad}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Última compra:</span>
                    <span className="text-sm">{new Date(insumo.ultimaCompra).toLocaleDateString("es-CL")}</span>
                  </div>
                  {stockBajo && (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          size="sm"
                          variant="destructive"
                          className="w-full mt-2"
                          onClick={() => setSelectedInsumo(insumo)}
                        >
                          <Package className="h-4 w-4 mr-2" />
                          Reponer Stock
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Reponer Stock</DialogTitle>
                          <DialogDescription>Registrar compra para {insumo.nombre}</DialogDescription>
                        </DialogHeader>
                        <form className="space-y-4">
                          <div>
                            <Label>Cantidad a Agregar *</Label>
                            <Input type="number" required min="1" placeholder="0" />
                          </div>
                          <div>
                            <Label>Fecha de Compra *</Label>
                            <Input type="date" required defaultValue={new Date().toISOString().split("T")[0]} />
                          </div>
                          <div className="flex gap-3 justify-end">
                            <Button type="button" variant="outline">
                              Cancelar
                            </Button>
                            <Button type="submit" className="bg-primary hover:bg-primary/90">
                              Registrar Compra
                            </Button>
                          </div>
                        </form>
                      </DialogContent>
                    </Dialog>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>

        {filteredInsumos.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No hay insumos en esta categoría</p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
