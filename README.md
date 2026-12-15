# JuliFor3D — Sitio Web Oficial y Panel Administrativo

Sitio web oficial de **JuliFor3D** (*IDEAS · DISEÑO · IMPRESIÓN 3D*) en Bogotá, Colombia.

- **Sitio en producción:** https://julifor3d.web.app
- **Panel administrativo:** https://julifor3d.web.app/admin

## Estructura del proyecto

- `index.html` — Página pública responsive (Hero con Lobo JF, barra de confianza, Servicios, Catálogo real con 13 productos, buscador, ordenamiento, galería multifoto y pedido directo por WhatsApp, Formulario "Mi idea", Cómo funciona, Reglas de cotización y entregas, Contacto y Footer).
- `admin.html` — Panel privado protegido con Supabase Auth (gestión de Productos, Categorías e Ideas de clientes).
- `productos/` — Fotografía real de cada producto (portada y galería de ángulos adicionales).
- `config.js` — Archivo de credenciales de Supabase (`SUPABASE_URL` y `SUPABASE_ANON_KEY`).
- `supabase_schema.sql` — Script SQL con tablas (`categories`, `products`, `ideas`), buckets de Storage (`productos`, `ideas-clientes`) y políticas RLS listas para ejecutar.
- `firebase.json` / `.firebaserc` — Configuración de Firebase Hosting para `https://julifor3d.web.app`.

## Actualizar y desplegar en Firebase Hosting (`julifor3d.web.app`)

```bash
firebase deploy --only hosting
```

## Conectar con Supabase (opcional para gestión en la nube)

1. Crea un proyecto gratuito en [supabase.com](https://supabase.com).
2. Ve a **SQL Editor**, pega todo el contenido de `supabase_schema.sql` y ejecútalo.
3. Crea tu usuario administrador en **Authentication > Users > Add user** (correo y contraseña).
4. Ve a **Project Settings > API**, copia tu **Project URL** y tu clave **anon public**, y pégalas en `config.js`.
5. Ejecuta `firebase deploy --only hosting` (y `git push`) para publicar los cambios.
