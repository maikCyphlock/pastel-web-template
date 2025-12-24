# Todo List

## Tareas

- [x] Arreglar error de connection timeout en Notion API
  - [x] Agregar timeout configurable a las peticiones fetch
  - [x] Usar AbortController para manejar timeouts correctamente
  - [x] Mejorar manejo de errores para mostrar mensajes más claros

- [x] Usar librería oficial de Notion (@notionhq/client)
  - [x] Reemplazar fetch manual por Client de Notion
  - [x] Actualizar getProducts para usar notion.dataSources.query (en lugar de databases.query)
  - [x] Obtener data_source_id desde databases.retrieve antes de hacer query
  - [x] Actualizar createOrder para usar notion.pages.create
  - [x] Mantener las mismas interfaces públicas
  - [x] Corregir error "notion.databases.query is not a function"

- [x] Migrar de Notion a Turso
  - [x] Instalar @libsql/client
  - [x] Eliminar @notionhq/client
  - [x] Crear configuración de Turso (src/lib/db.ts)
  - [x] Crear esquema de base de datos (tablas products y orders)
  - [x] Migrar getProducts() a usar Turso
  - [x] Migrar createOrder() a usar Turso
  - [x] Actualizar importaciones en ProductGrid.tsx
  - [x] Actualizar importaciones en ProductCard.tsx
  - [x] Actualizar importaciones en actions.ts
  - [x] Documentar variables de entorno necesarias

- [x] Mejorar diseño general de la aplicación
  - [x] Mejorar Hero con gradientes y mejor layout
  - [x] Mejorar ProductCard con efectos hover y animaciones
  - [x] Mejorar ProductGrid con mejor presentación y headers
  - [x] Mejorar OrderForm con mejor diseño y UX
  - [x] Mejorar Footer con más información y mejor diseño
  - [x] Agregar animaciones CSS personalizadas

- [x] Crear panel de administrador con autenticación
  - [x] Instalar bcryptjs para autenticación
  - [x] Agregar tabla de usuarios admin en la base de datos
  - [x] Crear funciones de autenticación (login, logout, verify)
  - [x] Crear sistema de sesiones con cookies
  - [x] Crear página de login (/admin/login)
  - [x] Crear dashboard de admin (/admin)
  - [x] Crear página de gestión de productos (/admin/products)
  - [x] Crear página de gestión de pedidos (/admin/orders)
  - [x] Agregar funciones CRUD para productos (crear, actualizar, eliminar)
  - [x] Agregar funciones para gestionar pedidos (cambiar estado)
  - [x] Crear navbar de administrador
  - [x] Proteger rutas de admin con autenticación

