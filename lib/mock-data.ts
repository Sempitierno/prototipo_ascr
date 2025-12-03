// Mock data para el prototipo - simula una base de datos

export type MedicalSubRole = "Enfermera" | "Paramedico" | "Medico"

export type UserRole =
  | "Personal De Alimentación Colectiva"
  | "Personal Medico y Salud"
  | "Supervisor"
  | "Aportador"
  | "Personal de Apoyo"

export interface User {
  id: string
  email: string
  password: string
  name: string
  role: UserRole
  subRole?: MedicalSubRole // Solo para Personal Medico y Salud
}

export interface Tutor {
  nombre: string
  apellido: string
  rut: string
  telefono: string
  email: string
  direccion: string
  relacion: string
  emergenciaContacto: string
}

export interface Residente {
  id: string
  nombre: string
  apellido: string
  rut: string
  fechaNacimiento: string
  fechaIngreso: string
  estadoSalud: string
  alergias: string
  medicamentos: string[]
  cuidadosEspeciales: string
  tutor: Tutor
  activo: boolean
}

export interface FichaMedica {
  id: string
  residenteId: string
  grupoSanguineo: string
  presionArterial: string
  frecuenciaCardiaca: string
  temperatura: string
  peso: string
  altura: string
  diagnosticos: string[]
  tratamientos: string[]
  observaciones: string
  ultimaActualizacion: string
  actualizadoPor: string
}

export interface Marcaje {
  id: string
  tipo: "trabajador" | "residente"
  personaId: string
  personaNombre: string
  accion: "entrada" | "salida"
  fecha: string
  hora: string
  motivo?: string // Solo para residentes (ej: "Paseo con tutor")
  acompanante?: string // Solo para residentes
  registradoPor: string
}

export interface Informe {
  id: string
  titulo: string
  tipo: "mensual" | "trimestral" | "anual" | "especial"
  fecha: string
  descripcion: string
  residentesAtendidos: number
  totalAportes: number
  gastosOperacionales: number
  incidentes: number
  creadoPor: string
}

export interface Anotacion {
  id: string
  residenteId: string
  fecha: string
  hora: string
  personal: string
  tipo: "Médica" | "Alimentación" | "General" | "Medicamento"
  descripcion: string
}

export interface Aportador {
  id: string
  rut: string
  nombre: string
  email: string
  telefono: string
  mandato: {
    monto: number
    tarjeta: string
    fechaInicio: string
    activo: boolean
  }
  aportes: Array<{
    fecha: string
    monto: number
    estado: "Procesado" | "Pendiente" | "Rechazado"
  }>
}

export interface Insumo {
  id: string
  nombre: string
  categoria: "Medicamento" | "Alimento" | "Higiene" | "Otro"
  stock: number
  stockMinimo: number
  unidad: string
  ultimaCompra: string
}

export const MOCK_USERS: User[] = [
  {
    id: "1",
    email: "supervisor@fundacion.cl",
    password: "12345",
    name: "María González",
    role: "Supervisor",
  },
  {
    id: "2",
    email: "medico@fundacion.cl",
    password: "12345",
    name: "Dr. Carlos Pérez",
    role: "Personal Medico y Salud",
    subRole: "Medico",
  },
  {
    id: "6",
    email: "enfermera@fundacion.cl",
    password: "12345",
    name: "Rosa Muñoz",
    role: "Personal Medico y Salud",
    subRole: "Enfermera",
  },
  {
    id: "7",
    email: "paramedico@fundacion.cl",
    password: "12345",
    name: "Luis Morales",
    role: "Personal Medico y Salud",
    subRole: "Paramedico",
  },
  {
    id: "3",
    email: "alimentacion@fundacion.cl",
    password: "12345",
    name: "Ana Martínez",
    role: "Personal De Alimentación Colectiva",
  },
  {
    id: "4",
    email: "aportador@ejemplo.cl",
    password: "12345",
    name: "Juan Silva",
    role: "Aportador",
  },
  {
    id: "5",
    email: "apoyo@fundacion.cl",
    password: "12345",
    name: "Pedro Torres",
    role: "Personal de Apoyo",
  },
]

export const MOCK_RESIDENTES: Residente[] = [
  {
    id: "1",
    nombre: "Roberto",
    apellido: "Sánchez",
    rut: "5.234.567-8",
    fechaNacimiento: "1938-05-15",
    fechaIngreso: "2020-03-10",
    estadoSalud: "Estable - Hipertensión controlada",
    alergias: "Penicilina",
    medicamentos: ["Enalapril 10mg", "Aspirina 100mg"],
    cuidadosEspeciales: "Requiere ayuda para movilizarse",
    tutor: {
      nombre: "Carmen",
      apellido: "Sánchez López",
      rut: "10.234.567-8",
      telefono: "+56 9 8765 4321",
      email: "carmen.sanchez@email.cl",
      direccion: "Av. Providencia 1234, Santiago",
      relacion: "Hija",
      emergenciaContacto: "+56 9 8765 4322",
    },
    activo: true,
  },
  {
    id: "2",
    nombre: "Elena",
    apellido: "Rojas",
    rut: "4.987.654-3",
    fechaNacimiento: "1935-11-22",
    fechaIngreso: "2019-08-15",
    estadoSalud: "Delicada - Diabetes tipo 2",
    alergias: "Ninguna",
    medicamentos: ["Metformina 850mg", "Insulina glargina"],
    cuidadosEspeciales: "Dieta sin azúcar, control glucosa 3 veces al día",
    tutor: {
      nombre: "Luis",
      apellido: "Rojas Fuentes",
      rut: "9.987.654-3",
      telefono: "+56 9 7654 3210",
      email: "luis.rojas@email.cl",
      direccion: "Calle Los Álamos 567, La Florida",
      relacion: "Hijo",
      emergenciaContacto: "+56 9 7654 3211",
    },
    activo: true,
  },
  {
    id: "3",
    nombre: "Andrés",
    apellido: "Muñoz",
    rut: "6.123.456-7",
    fechaNacimiento: "1942-08-30",
    fechaIngreso: "2021-01-20",
    estadoSalud: "Estable",
    alergias: "Lactosa",
    medicamentos: ["Omeprazol 20mg"],
    cuidadosEspeciales: "Dieta sin lactosa",
    tutor: {
      nombre: "Patricia",
      apellido: "Muñoz Castillo",
      rut: "11.123.456-7",
      telefono: "+56 9 6543 2109",
      email: "patricia.munoz@email.cl",
      direccion: "Pasaje Los Pinos 89, Ñuñoa",
      relacion: "Sobrina",
      emergenciaContacto: "+56 9 6543 2110",
    },
    activo: true,
  },
]

export const MOCK_FICHAS_MEDICAS: FichaMedica[] = [
  {
    id: "1",
    residenteId: "1",
    grupoSanguineo: "O+",
    presionArterial: "130/85 mmHg",
    frecuenciaCardiaca: "72 bpm",
    temperatura: "36.5°C",
    peso: "68 kg",
    altura: "1.70 m",
    diagnosticos: ["Hipertensión arterial", "Artritis reumatoide"],
    tratamientos: ["Enalapril 10mg 1 vez al día", "Aspirina 100mg 1 vez al día"],
    observaciones: "Paciente estable. Requiere control mensual de presión arterial.",
    ultimaActualizacion: "2025-01-15",
    actualizadoPor: "Dr. Carlos Pérez",
  },
  {
    id: "2",
    residenteId: "2",
    grupoSanguineo: "A+",
    presionArterial: "125/80 mmHg",
    frecuenciaCardiaca: "68 bpm",
    temperatura: "36.3°C",
    peso: "55 kg",
    altura: "1.58 m",
    diagnosticos: ["Diabetes Mellitus tipo 2", "Neuropatía diabética"],
    tratamientos: [
      "Metformina 850mg 2 veces al día",
      "Insulina glargina 20 UI antes de dormir",
      "Control glucosa 3 veces al día",
    ],
    observaciones:
      "Paciente requiere estricto control glucémico. Dieta especial sin azúcar. Revisar niveles de glucosa regularmente.",
    ultimaActualizacion: "2025-01-18",
    actualizadoPor: "Dr. Carlos Pérez",
  },
  {
    id: "3",
    residenteId: "3",
    grupoSanguineo: "B+",
    presionArterial: "120/75 mmHg",
    frecuenciaCardiaca: "70 bpm",
    temperatura: "36.4°C",
    peso: "72 kg",
    altura: "1.75 m",
    diagnosticos: ["Intolerancia a la lactosa", "Reflujo gastroesofágico"],
    tratamientos: ["Omeprazol 20mg 1 vez al día en ayunas", "Dieta sin lactosa"],
    observaciones: "Paciente en buen estado general. Responde bien al tratamiento.",
    ultimaActualizacion: "2025-01-10",
    actualizadoPor: "Rosa Muñoz",
  },
]

export const MOCK_MARCAJES: Marcaje[] = [
  {
    id: "1",
    tipo: "trabajador",
    personaId: "2",
    personaNombre: "Dr. Carlos Pérez",
    accion: "entrada",
    fecha: "2025-01-21",
    hora: "08:00",
    registradoPor: "Sistema automático",
  },
  {
    id: "2",
    tipo: "trabajador",
    personaId: "3",
    personaNombre: "Ana Martínez",
    accion: "entrada",
    fecha: "2025-01-21",
    hora: "08:15",
    registradoPor: "Sistema automático",
  },
  {
    id: "3",
    tipo: "residente",
    personaId: "1",
    personaNombre: "Roberto Sánchez",
    accion: "salida",
    fecha: "2025-01-21",
    hora: "10:30",
    motivo: "Paseo con tutor al parque",
    acompanante: "Carmen Sánchez López",
    registradoPor: "María González",
  },
  {
    id: "4",
    tipo: "residente",
    personaId: "1",
    personaNombre: "Roberto Sánchez",
    accion: "entrada",
    fecha: "2025-01-21",
    hora: "12:00",
    motivo: "Regreso de paseo",
    acompanante: "Carmen Sánchez López",
    registradoPor: "María González",
  },
  {
    id: "5",
    tipo: "trabajador",
    personaId: "6",
    personaNombre: "Rosa Muñoz",
    accion: "entrada",
    fecha: "2025-01-21",
    hora: "14:00",
    registradoPor: "Sistema automático",
  },
]

export const MOCK_INFORMES: Informe[] = [
  {
    id: "1",
    titulo: "Informe Mensual - Diciembre 2024",
    tipo: "mensual",
    fecha: "2024-12-31",
    descripcion: "Resumen de actividades del mes de diciembre. Todos los residentes mantienen estado de salud estable.",
    residentesAtendidos: 3,
    totalAportes: 180000,
    gastosOperacionales: 150000,
    incidentes: 0,
    creadoPor: "María González",
  },
  {
    id: "2",
    titulo: "Informe Trimestral Q4 2024",
    tipo: "trimestral",
    fecha: "2024-12-31",
    descripcion: "Balance trimestral positivo. Aumento en aportes y mejora en atención médica.",
    residentesAtendidos: 3,
    totalAportes: 540000,
    gastosOperacionales: 450000,
    incidentes: 1,
    creadoPor: "María González",
  },
  {
    id: "3",
    titulo: "Informe Especial - Implementación Nutrición",
    tipo: "especial",
    fecha: "2025-01-15",
    descripcion: "Nuevo sistema de control nutricional implementado exitosamente.",
    residentesAtendidos: 3,
    totalAportes: 0,
    gastosOperacionales: 20000,
    incidentes: 0,
    creadoPor: "María González",
  },
]

export const MOCK_ANOTACIONES: Anotacion[] = [
  {
    id: "1",
    residenteId: "1",
    fecha: "2025-01-20",
    hora: "08:30",
    personal: "Dr. Carlos Pérez",
    tipo: "Medicamento",
    descripcion: "Administración de Enalapril 10mg y Aspirina 100mg",
  },
  {
    id: "2",
    residenteId: "1",
    fecha: "2025-01-20",
    hora: "12:00",
    personal: "Ana Martínez",
    tipo: "Alimentación",
    descripcion: "Almuerzo completo, buena aceptación",
  },
  {
    id: "3",
    residenteId: "2",
    fecha: "2025-01-20",
    hora: "07:00",
    personal: "Dr. Carlos Pérez",
    tipo: "Médica",
    descripcion: "Control glucosa: 120 mg/dL - En rango normal",
  },
]

export const MOCK_APORTADORES: Aportador[] = [
  {
    id: "1",
    rut: "12.345.678-9",
    nombre: "Juan Silva",
    email: "aportador@ejemplo.cl",
    telefono: "+56 9 8888 8888",
    mandato: {
      monto: 50000,
      tarjeta: "XXXX-XXXX-XXXX-1234",
      fechaInicio: "2024-01-01",
      activo: true,
    },
    aportes: [
      { fecha: "2025-01-01", monto: 50000, estado: "Procesado" },
      { fecha: "2024-12-01", monto: 50000, estado: "Procesado" },
      { fecha: "2024-11-01", monto: 50000, estado: "Procesado" },
    ],
  },
  {
    id: "2",
    rut: "11.222.333-4",
    nombre: "María Torres",
    email: "maria.torres@ejemplo.cl",
    telefono: "+56 9 7777 7777",
    mandato: {
      monto: 30000,
      tarjeta: "XXXX-XXXX-XXXX-5678",
      fechaInicio: "2024-06-01",
      activo: true,
    },
    aportes: [
      { fecha: "2025-01-01", monto: 30000, estado: "Procesado" },
      { fecha: "2024-12-01", monto: 30000, estado: "Procesado" },
    ],
  },
  {
    id: "3",
    rut: "13.444.555-6",
    nombre: "Pedro Gómez",
    email: "pedro.gomez@ejemplo.cl",
    telefono: "+56 9 6666 6666",
    mandato: {
      monto: 100000,
      tarjeta: "XXXX-XXXX-XXXX-9012",
      fechaInicio: "2023-03-01",
      activo: true,
    },
    aportes: [
      { fecha: "2025-01-01", monto: 100000, estado: "Procesado" },
      { fecha: "2024-12-01", monto: 100000, estado: "Procesado" },
      { fecha: "2024-11-01", monto: 100000, estado: "Procesado" },
    ],
  },
]

export const MOCK_INSUMOS: Insumo[] = [
  {
    id: "1",
    nombre: "Enalapril 10mg",
    categoria: "Medicamento",
    stock: 450,
    stockMinimo: 200,
    unidad: "comprimidos",
    ultimaCompra: "2025-01-10",
  },
  {
    id: "2",
    nombre: "Insulina glargina",
    categoria: "Medicamento",
    stock: 15,
    stockMinimo: 10,
    unidad: "frascos",
    ultimaCompra: "2025-01-15",
  },
  {
    id: "3",
    nombre: "Arroz",
    categoria: "Alimento",
    stock: 25,
    stockMinimo: 15,
    unidad: "kg",
    ultimaCompra: "2025-01-18",
  },
  {
    id: "4",
    nombre: "Pañales adulto talla M",
    categoria: "Higiene",
    stock: 120,
    stockMinimo: 50,
    unidad: "unidades",
    ultimaCompra: "2025-01-12",
  },
  {
    id: "5",
    nombre: "Metformina 850mg",
    categoria: "Medicamento",
    stock: 180,
    stockMinimo: 100,
    unidad: "comprimidos",
    ultimaCompra: "2025-01-08",
  },
  {
    id: "6",
    nombre: "Leche sin lactosa",
    categoria: "Alimento",
    stock: 8,
    stockMinimo: 12,
    unidad: "litros",
    ultimaCompra: "2025-01-05",
  },
]

// Funciones de utilidad
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
  }).format(amount)
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("es-CL", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export function calcularEdad(fechaNacimiento: string): number {
  const hoy = new Date()
  const nacimiento = new Date(fechaNacimiento)
  let edad = hoy.getFullYear() - nacimiento.getFullYear()
  const mes = hoy.getMonth() - nacimiento.getMonth()
  if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
    edad--
  }
  return edad
}
