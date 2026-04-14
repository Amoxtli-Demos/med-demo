-- Step 1: Create tables
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  specialty TEXT,
  price NUMERIC NOT NULL,
  file_url TEXT DEFAULT '#',
  preview_url TEXT DEFAULT '#',
  pages INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE purchases (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID REFERENCES products(id),
  buyer_email TEXT NOT NULL,
  buyer_name TEXT NOT NULL,
  amount NUMERIC NOT NULL,
  status TEXT DEFAULT 'completed',
  download_token TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Step 2: Seed products
INSERT INTO products (title, description, specialty, price, pages) VALUES
('Interpretación del ECG en Urgencias', 'Guía completa para la lectura e interpretación del electrocardiograma en el contexto de urgencias médicas. Incluye casos clínicos reales y algoritmos de decisión.', 'Cardiología', 299, 48),
('Diabetes Mellitus Tipo 2: Manejo Actualizado 2024', 'Protocolo actualizado para el manejo integral del paciente diabético. Farmacología, metas terapéuticas y seguimiento a largo plazo.', 'Endocrinología', 249, 62),
('Lectura de Radiografía de Tórax', 'Método sistemático para interpretar la radiografía de tórax. Patologías frecuentes, hallazgos normales y casos de práctica incluidos.', 'Radiología', 349, 55),
('Sepsis: Criterios y Protocolo de Manejo', 'Criterios diagnósticos actualizados según Sepsis-3. Bundle de manejo, antibioticoterapia empírica y monitoreo hemodinámico.', 'Medicina de Urgencias', 299, 44),
('Hipertensión Arterial: Guía Clínica Completa', 'Clasificación, diagnóstico y tratamiento farmacológico y no farmacológico de la hipertensión arterial sistémica.', 'Cardiología', 249, 38),
('Farmacología de Antibióticos Esenciales', 'Mecanismos de acción, espectro, dosificación y resistencias de los antibióticos más utilizados en la práctica clínica diaria.', 'Infectología', 199, 72),
('Anemia: Diagnóstico Diferencial', 'Abordaje diagnóstico sistemático de las anemias más frecuentes. Algoritmos, valores de laboratorio y orientación terapéutica.', 'Hematología', 229, 41),
('Neurología del Dolor Crónico', 'Fisiopatología, clasificación y manejo multimodal del dolor crónico. Enfoque actualizado con medicina basada en evidencia.', 'Neurología', 319, 58);

-- Step 3: Verify
SELECT COUNT(*) FROM products;
