# JuliFor3D — Sitio Web Oficial y Panel Administrativo

Sitio web oficial de **JuliFor3D** (*IDEAS · DISEÑO · IMPRESIÓN 3D*) en Bogotá, Colombia.

- **Sitio público para clientes:** https://julifor3d.web.app
- **Panel privado (uso exclusivo del administrador):** https://julifor3d-panel.web.app

## Características principales

- Catálogo real con 13 productos, galería multifoto optimizada (`assets/opt/`, miniaturas de ~27 KB para carga ultrarrápida en celular) y pedido directo a Solo WhatsApp (`350 657 4615`).
- Paleta interactiva con los **12 colores disponibles** (PLA, Rapid PLA+, PLA Silk y PETG) tanto en la sección **Colores y Tamaño** como dentro de cada producto y del formulario **Mi idea**.
- Indicación clara de personalización de tamaño y variación de precio según tamaño y colores.
- Aislamiento total de seguridad: `julifor3d.web.app` no expone ni enlaza el panel administrativo; el panel vive por separado en `julifor3d-panel.web.app` y exige autenticación real con **Supabase Auth**.

## Desplegar cambios en Firebase Hosting

```bash
firebase deploy --only hosting
```

## Conectar Supabase Auth y Base de Datos

1. Crea un proyecto gratuito en [supabase.com](https://supabase.com).
2. Ejecuta `supabase_schema.sql` en el **SQL Editor**.
3. Crea tu usuario administrador en **Authentication > Users > Add user** (correo y contraseña).
4. Copia tu `Project URL` y tu clave `anon public` en `config.js`.
5. Ejecuta `firebase deploy --only hosting` (y `git push`) para habilitar el acceso al panel privado en `https://julifor3d-panel.web.app`.
