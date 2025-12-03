-- Habilitar extensión UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Tabla de perfiles de usuarios con roles
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('Personal De Alimentación Colectiva', 'Personal Medico y Salud', 'Supervisor', 'Aportador', 'Personal de Apoyo')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de residentes (ancianos)
CREATE TABLE IF NOT EXISTS public.residentes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nombre TEXT NOT NULL,
  apellido TEXT NOT NULL,
  rut TEXT UNIQUE NOT NULL,
  fecha_nacimiento DATE NOT NULL,
  fecha_ingreso DATE NOT NULL,
  fecha_salida DATE,
  estado TEXT NOT NULL DEFAULT 'activo' CHECK (estado IN ('activo', 'inactivo')),
  situacion_salud TEXT,
  cuidados_especiales TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de familiares de residentes
CREATE TABLE IF NOT EXISTS public.familiares (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  residente_id UUID NOT NULL REFERENCES public.residentes(id) ON DELETE CASCADE,
  nombre TEXT NOT NULL,
  apellido TEXT NOT NULL,
  parentesco TEXT NOT NULL,
  telefono TEXT NOT NULL,
  email TEXT,
  direccion TEXT,
  es_contacto_principal BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de contratos con familiares
CREATE TABLE IF NOT EXISTS public.contratos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  residente_id UUID NOT NULL REFERENCES public.residentes(id) ON DELETE CASCADE,
  familiar_id UUID NOT NULL REFERENCES public.familiares(id) ON DELETE CASCADE,
  fecha_inicio DATE NOT NULL,
  fecha_termino DATE,
  monto_mensual DECIMAL(10, 2) NOT NULL,
  servicios_incluidos TEXT NOT NULL,
  condiciones TEXT,
  estado TEXT NOT NULL DEFAULT 'vigente' CHECK (estado IN ('vigente', 'terminado')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de medicamentos de residentes
CREATE TABLE IF NOT EXISTS public.medicamentos_residente (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  residente_id UUID NOT NULL REFERENCES public.residentes(id) ON DELETE CASCADE,
  nombre_medicamento TEXT NOT NULL,
  dosis TEXT NOT NULL,
  frecuencia TEXT NOT NULL,
  via_administracion TEXT NOT NULL,
  fecha_inicio DATE NOT NULL,
  fecha_fin DATE,
  observaciones TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de anotaciones médicas (ficha del residente)
CREATE TABLE IF NOT EXISTS public.anotaciones_medicas (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  residente_id UUID NOT NULL REFERENCES public.residentes(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  tipo TEXT NOT NULL CHECK (tipo IN ('observacion', 'administracion_medicamento', 'procedimiento', 'incidente')),
  descripcion TEXT NOT NULL,
  fecha_hora TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de insumos (farmacia y otros)
CREATE TABLE IF NOT EXISTS public.insumos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nombre TEXT NOT NULL,
  categoria TEXT NOT NULL CHECK (categoria IN ('medicamento', 'material_medico', 'alimentacion', 'limpieza', 'otro')),
  descripcion TEXT,
  unidad_medida TEXT NOT NULL,
  stock_actual INTEGER NOT NULL DEFAULT 0,
  stock_minimo INTEGER NOT NULL DEFAULT 0,
  precio_unitario DECIMAL(10, 2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de movimientos de insumos (compras y entregas)
CREATE TABLE IF NOT EXISTS public.movimientos_insumos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  insumo_id UUID NOT NULL REFERENCES public.insumos(id) ON DELETE CASCADE,
  tipo_movimiento TEXT NOT NULL CHECK (tipo_movimiento IN ('entrada', 'salida')),
  cantidad INTEGER NOT NULL,
  motivo TEXT NOT NULL,
  residente_id UUID REFERENCES public.residentes(id) ON DELETE SET NULL,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  fecha_hora TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  observaciones TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de aportadores (donantes)
CREATE TABLE IF NOT EXISTS public.aportadores (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  rut TEXT UNIQUE NOT NULL,
  nombre TEXT NOT NULL,
  apellido TEXT NOT NULL,
  email TEXT NOT NULL,
  telefono TEXT,
  direccion TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de mandatos de aporte (donaciones recurrentes)
CREATE TABLE IF NOT EXISTS public.mandatos_aporte (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  aportador_id UUID NOT NULL REFERENCES public.aportadores(id) ON DELETE CASCADE,
  monto_mensual DECIMAL(10, 2) NOT NULL,
  numero_tarjeta_retail TEXT NOT NULL,
  fecha_inicio DATE NOT NULL,
  fecha_termino DATE,
  estado TEXT NOT NULL DEFAULT 'activo' CHECK (estado IN ('activo', 'pausado', 'cancelado')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de aportes/donaciones realizadas
CREATE TABLE IF NOT EXISTS public.aportes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  aportador_id UUID NOT NULL REFERENCES public.aportadores(id) ON DELETE CASCADE,
  mandato_id UUID REFERENCES public.mandatos_aporte(id) ON DELETE SET NULL,
  monto DECIMAL(10, 2) NOT NULL,
  tipo_aporte TEXT NOT NULL CHECK (tipo_aporte IN ('transferencia', 'mandato_retail', 'efectivo', 'otro')),
  fecha_aporte DATE NOT NULL,
  comprobante TEXT,
  estado TEXT NOT NULL DEFAULT 'recibido' CHECK (estado IN ('pendiente', 'recibido', 'rechazado')),
  observaciones TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar Row Level Security en todas las tablas
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.residentes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.familiares ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contratos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.medicamentos_residente ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.anotaciones_medicas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.insumos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.movimientos_insumos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.aportadores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mandatos_aporte ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.aportes ENABLE ROW LEVEL SECURITY;

-- Políticas RLS para profiles
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Supervisors can view all profiles" ON public.profiles FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'Supervisor')
);

-- Políticas RLS para residentes
CREATE POLICY "Staff can view all residentes" ON public.residentes FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('Personal Medico y Salud', 'Supervisor', 'Personal De Alimentación Colectiva', 'Personal de Apoyo'))
);
CREATE POLICY "Supervisors can manage residentes" ON public.residentes FOR ALL USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'Supervisor')
);

-- Políticas RLS para familiares
CREATE POLICY "Staff can view all familiares" ON public.familiares FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('Personal Medico y Salud', 'Supervisor', 'Personal De Alimentación Colectiva', 'Personal de Apoyo'))
);
CREATE POLICY "Supervisors can manage familiares" ON public.familiares FOR ALL USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'Supervisor')
);

-- Políticas RLS para contratos
CREATE POLICY "Staff can view all contratos" ON public.contratos FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('Supervisor'))
);
CREATE POLICY "Supervisors can manage contratos" ON public.contratos FOR ALL USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'Supervisor')
);

-- Políticas RLS para medicamentos_residente
CREATE POLICY "Medical staff can view all medicamentos" ON public.medicamentos_residente FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('Personal Medico y Salud', 'Supervisor'))
);
CREATE POLICY "Medical staff can manage medicamentos" ON public.medicamentos_residente FOR ALL USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('Personal Medico y Salud', 'Supervisor'))
);

-- Políticas RLS para anotaciones_medicas
CREATE POLICY "Medical staff can view all anotaciones" ON public.anotaciones_medicas FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('Personal Medico y Salud', 'Supervisor', 'Personal de Apoyo'))
);
CREATE POLICY "Medical staff can create anotaciones" ON public.anotaciones_medicas FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('Personal Medico y Salud', 'Supervisor', 'Personal de Apoyo'))
);
CREATE POLICY "Users can update own anotaciones" ON public.anotaciones_medicas FOR UPDATE USING (auth.uid() = user_id);

-- Políticas RLS para insumos
CREATE POLICY "Staff can view all insumos" ON public.insumos FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('Personal Medico y Salud', 'Supervisor', 'Personal De Alimentación Colectiva', 'Personal de Apoyo'))
);
CREATE POLICY "Supervisors can manage insumos" ON public.insumos FOR ALL USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'Supervisor')
);

-- Políticas RLS para movimientos_insumos
CREATE POLICY "Staff can view all movimientos" ON public.movimientos_insumos FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('Personal Medico y Salud', 'Supervisor', 'Personal De Alimentación Colectiva', 'Personal de Apoyo'))
);
CREATE POLICY "Staff can create movimientos" ON public.movimientos_insumos FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('Personal Medico y Salud', 'Supervisor', 'Personal De Alimentación Colectiva', 'Personal de Apoyo'))
);

-- Políticas RLS para aportadores (públicas para registro)
CREATE POLICY "Anyone can view own aportador" ON public.aportadores FOR SELECT USING (
  user_id = auth.uid() OR user_id IS NULL
);
CREATE POLICY "Anyone can create aportador" ON public.aportadores FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can update own aportador" ON public.aportadores FOR UPDATE USING (user_id = auth.uid());
CREATE POLICY "Supervisors can view all aportadores" ON public.aportadores FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'Supervisor')
);

-- Políticas RLS para mandatos_aporte
CREATE POLICY "Aportadores can view own mandatos" ON public.mandatos_aporte FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.aportadores WHERE id = aportador_id AND user_id = auth.uid())
);
CREATE POLICY "Aportadores can create mandatos" ON public.mandatos_aporte FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.aportadores WHERE id = aportador_id AND user_id = auth.uid())
);
CREATE POLICY "Aportadores can update own mandatos" ON public.mandatos_aporte FOR UPDATE USING (
  EXISTS (SELECT 1 FROM public.aportadores WHERE id = aportador_id AND user_id = auth.uid())
);
CREATE POLICY "Supervisors can view all mandatos" ON public.mandatos_aporte FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'Supervisor')
);

-- Políticas RLS para aportes
CREATE POLICY "Aportadores can view own aportes" ON public.aportes FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.aportadores WHERE id = aportador_id AND user_id = auth.uid())
);
CREATE POLICY "Supervisors can view all aportes" ON public.aportes FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'Supervisor')
);
CREATE POLICY "Supervisors can manage aportes" ON public.aportes FOR ALL USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'Supervisor')
);

-- Trigger para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_residentes_updated_at BEFORE UPDATE ON public.residentes
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_insumos_updated_at BEFORE UPDATE ON public.insumos
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_aportadores_updated_at BEFORE UPDATE ON public.aportadores
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_mandatos_updated_at BEFORE UPDATE ON public.mandatos_aporte
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
