export type UserRole =
  | "Personal De Alimentación Colectiva"
  | "Personal Medico y Salud"
  | "Supervisor"
  | "Aportador"
  | "Personal de Apoyo"

export interface Profile {
  id: string
  email: string
  full_name: string
  role: UserRole
  created_at: string
  updated_at: string
}

export interface Residente {
  id: string
  nombre: string
  apellido: string
  rut: string
  fecha_nacimiento: string
  fecha_ingreso: string
  fecha_salida?: string
  estado: "activo" | "inactivo"
  situacion_salud?: string
  cuidados_especiales?: string
  created_at: string
  updated_at: string
}

export interface Familiar {
  id: string
  residente_id: string
  nombre: string
  apellido: string
  parentesco: string
  telefono: string
  email?: string
  direccion?: string
  es_contacto_principal: boolean
  created_at: string
}

export interface MedicamentoResidente {
  id: string
  residente_id: string
  nombre_medicamento: string
  dosis: string
  frecuencia: string
  via_administracion: string
  fecha_inicio: string
  fecha_fin?: string
  observaciones?: string
  created_at: string
}

export interface AnotacionMedica {
  id: string
  residente_id: string
  user_id: string
  tipo: "observacion" | "administracion_medicamento" | "procedimiento" | "incidente"
  descripcion: string
  fecha_hora: string
  created_at: string
  profile?: Profile
}

export interface Insumo {
  id: string
  nombre: string
  categoria: "medicamento" | "material_medico" | "alimentacion" | "limpieza" | "otro"
  descripcion?: string
  unidad_medida: string
  stock_actual: number
  stock_minimo: number
  precio_unitario?: number
  created_at: string
  updated_at: string
}

export interface MovimientoInsumo {
  id: string
  insumo_id: string
  tipo_movimiento: "entrada" | "salida"
  cantidad: number
  motivo: string
  residente_id?: string
  user_id: string
  fecha_hora: string
  observaciones?: string
  created_at: string
  insumo?: Insumo
  profile?: Profile
}

export interface Aportador {
  id: string
  user_id?: string
  rut: string
  nombre: string
  apellido: string
  email: string
  telefono?: string
  direccion?: string
  created_at: string
  updated_at: string
}

export interface MandatoAporte {
  id: string
  aportador_id: string
  monto_mensual: number
  numero_tarjeta_retail: string
  fecha_inicio: string
  fecha_termino?: string
  estado: "activo" | "pausado" | "cancelado"
  created_at: string
  updated_at: string
}

export interface Aporte {
  id: string
  aportador_id: string
  mandato_id?: string
  monto: number
  tipo_aporte: "transferencia" | "mandato_retail" | "efectivo" | "otro"
  fecha_aporte: string
  comprobante?: string
  estado: "pendiente" | "recibido" | "rechazado"
  observaciones?: string
  created_at: string
  aportador?: Aportador
}
