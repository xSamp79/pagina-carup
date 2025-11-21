# Carupanadas - Setup Instructions

## Configuración de Base de Datos Supabase

Para configurar la base de datos, ejecuta el siguiente SQL en el SQL Editor de Supabase:

```sql
-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text,
  phone text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  items jsonb NOT NULL DEFAULT '[]'::jsonb,
  total_amount decimal(10,2) NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'pending',
  delivery_address text,
  phone text NOT NULL,
  notes text,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Orders policies
CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create orders"
  ON orders FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for profiles
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
```

## Configuración de Variables de Entorno

1. Crea un proyecto en [Supabase](https://supabase.com)
2. Ve a Settings > API
3. Copia las credenciales y actualiza el archivo `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=tu-url-de-supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key-de-supabase
```

## Configuración de Autenticación

1. Ve a Authentication > Providers en tu dashboard de Supabase
2. Asegúrate de que Email/Password esté habilitado
3. Configura la URL de redirección: `http://localhost:3000/auth/callback`

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

## Configuración de WhatsApp

Para cambiar el número de WhatsApp:

1. Abre `app/order/page.tsx`
2. Busca la línea:
```typescript
const whatsappUrl = `https://wa.me/584241234567?text=${encodeURIComponent(message)}`;
```
3. Reemplaza `584241234567` con el número de WhatsApp de Carupanadas (incluye código de país)

## Características

- Sistema de autenticación completo con Supabase
- Registro e inicio de sesión de usuarios
- Menú completo con todas las categorías de empanadas
- Sistema de pedidos con carrito de compras
- Integración con WhatsApp para envío de pedidos
- Diseño responsive (móvil, tablet, PC)
- Horarios de atención
- Enlaces a apps de delivery (Yummy, PedidosYa)
- Link a Instagram (@carupanadas)
- Ubicación con mapa integrado
- Diseño amarillo y blanco con estilo playero
