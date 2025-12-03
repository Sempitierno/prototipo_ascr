-- Datos de ejemplo para insumos
INSERT INTO public.insumos (nombre, categoria, descripcion, unidad_medida, stock_actual, stock_minimo, precio_unitario) VALUES
  ('Paracetamol 500mg', 'medicamento', 'Analgésico y antipirético', 'tabletas', 100, 50, 0.50),
  ('Ibuprofeno 400mg', 'medicamento', 'Antiinflamatorio no esteroideo', 'tabletas', 80, 40, 0.75),
  ('Omeprazol 20mg', 'medicamento', 'Inhibidor de la bomba de protones', 'cápsulas', 60, 30, 1.20),
  ('Gasas estériles', 'material_medico', 'Gasas para curaciones', 'unidades', 200, 100, 0.30),
  ('Guantes desechables', 'material_medico', 'Guantes de nitrilo talla M', 'pares', 500, 200, 0.25),
  ('Alcohol 70%', 'material_medico', 'Alcohol para desinfección', 'litros', 20, 10, 3.50),
  ('Arroz', 'alimentacion', 'Arroz grado 1', 'kilogramos', 50, 20, 1.80),
  ('Pollo', 'alimentacion', 'Carne de pollo', 'kilogramos', 30, 15, 4.50),
  ('Verduras', 'alimentacion', 'Verduras frescas variadas', 'kilogramos', 25, 10, 2.00),
  ('Cloro', 'limpieza', 'Cloro para desinfección', 'litros', 15, 8, 2.50)
ON CONFLICT DO NOTHING;
