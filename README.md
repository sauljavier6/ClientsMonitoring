# ClientsMonitoring

React, TypeScript, Vite. Arquitectura por capas y roles siguiendo FinanzaPro V2.

Copiar `.env.example` a `.env`, configurar URLs, ejecutar `npm install`, `npm run build`. Publicar `dist` en IIS bajo `/portalVisitas/`. Configurar proxy de `/api` y `/public` en el sitio IIS hacia el backend; confirmar destino y puerto antes de publicar.

Rutas existentes: `/portalVisitas/` y `/portalVisitas/cargaimagen`. La segunda aún requiere autenticación real antes de publicación pública.
