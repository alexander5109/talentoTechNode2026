# API REST — Gestión de productos y categorías

Proyecto final del curso de **Node.js — Talento Tech**, Diciembre 2026. API REST desarrollada con Express y Firebase Firestore para administrar productos y categorías.

## Acceso

- **API desplegada:** https://talentotechnode2026.vercel.app
- **Ejecución local:** http://localhost:3000

## Servicios utilizados

- **Node.js** y **Express 5**: servidor y rutas HTTP.
- **Firebase Firestore**: persistencia de productos y categorías.
- **Firebase Authentication**: validación de las credenciales durante el login.
- **JSON Web Token**: autenticación propia de las operaciones de escritura.
- **dotenv**: configuración mediante variables de entorno.
- **Vercel**: despliegue de la API.
- **CORS** y `body-parser`: acceso externo y recepción de JSON.

## Instalación local

```bash
npm install
Copy-Item .env.example .env
npm run start
```

En Linux o macOS, copie el ejemplo con `cp .env.example .env`. Complete los valores en `.env` usando `.env.example` como referencia.

Las variables incluyen la configuración de Firebase, `JWT_SECRET_KEY` y las credenciales del usuario de prueba: `TEST_EMAIL` y `TEST_PASSWORD`.

El servidor quedará disponible en `http://localhost:3000`.

## Autenticación

El único usuario disponible por el momento tiene las credenciales compartidas por el campus en el espacio de entrega del proyecto.

Todas las rutas `GET` son públicas.

Estas rutas requieren `Authorization: Bearer <accessToken>`:

- `POST /api/productos`
- `PUT`, `PATCH` y `DELETE` de productos.
- `POST /api/categorias`
- `PUT`, `PATCH` y `DELETE` de categorías.

### Login

```http
POST /auth/login
Content-Type: application/json

{
  "email": "<email>",
  "password": "<password>"
}
```

Respuesta:

```json
{
  "tokenType": "Bearer",
  "accessToken": "<jwt>",
  "expiresIn": 7200,
  "user": {
    "id": "<firebase_uid>",
    "email": "<email>"
  }
}
```

## Endpoints

### Productos

| Método | Endpoint | Acceso |
|---|---|---|
| `GET` | `/api/productos` | Público |
| `GET` | `/api/productos/:id` | Público |
| `POST` | `/api/productos` | Requiere JWT |
| `PUT` | `/api/productos/:id` | Requiere JWT |
| `PATCH` | `/api/productos/:id` | Requiere JWT |
| `DELETE` | `/api/productos/:id` | Requiere JWT |

### Categorías

| Método | Endpoint | Acceso |
|---|---|---|
| `GET` | `/api/categorias` | Público |
| `GET` | `/api/categorias/codigo/:codigo` | Público |
| `GET` | `/api/categorias/:id` | Público |
| `POST` | `/api/categorias` | Requiere JWT |
| `PUT` | `/api/categorias/:id` | Requiere JWT |
| `PATCH` | `/api/categorias/:id` | Requiere JWT |
| `DELETE` | `/api/categorias/:id` | Requiere JWT |

### Sistema

| Método | Endpoint | Descripción |
|---|---|---|
| `GET` | `/` | Mensaje de estado |
| `POST` | `/auth/login` | Obtener JWT |

## Modelos

### Producto

```json
{
  "id": "<firestore_id>",
  "nombre": "Hamburguesa Clásica",
  "precio": 6500,
  "stock": 20,
  "categoriaCodigo": 0
}
```

- `id`: generado por Firestore; no puede modificarse desde el cliente.
- `nombre`: texto obligatorio y único.
- `precio`: número mayor a cero.
- `stock`: entero mayor o igual a cero.
- `categoriaCodigo`: entero que referencia una categoría existente.

Ejemplo para crear o reemplazar:

```json
{
  "nombre": "Hamburguesa Clásica",
  "precio": 6500,
  "stock": 20,
  "categoriaCodigo": 0
}
```

### Categoría

```json
{
  "id": "<firestore_id>",
  "codigo": 0,
  "nombre": "Hamburguesas"
}
```

- `id`: generado por Firestore; no puede modificarse desde el cliente.
- `codigo`: entero único mayor o igual a cero.
- `nombre`: texto obligatorio y único.

Ejemplo para crear o reemplazar:

```json
{
  "codigo": 0,
  "nombre": "Hamburguesas"
}
```

## Relación entre productos y categorías

El producto referencia una categoría mediante `categoriaCodigo`; no guarda el identificador Firestore ni duplica el nombre.

Antes de crear o modificar un producto, la API verifica que exista la categoría correspondiente.

Un producto con `categoriaCodigo: 0` pertenece a la categoría cuyo campo `codigo` sea `0`. Por ejemplo:

```text
Categoría: codigo = 0, nombre = "Hamburguesas"
Producto:  categoriaCodigo = 0
```

No se puede eliminar una categoría que tenga productos asociados.

## Carga inicial

```bash
npm run seed
```

Carga datos de prueba en Firestore. Ejecutarlo varias veces puede generar registros duplicados.

## Requisitos del entregable

| Requerimiento | Estado |
|---|---|
| Servidor Express con `index.js` | Cumplido |
| ES Modules y script `npm run start` | Cumplido |
| Dependencias principales configuradas | Cumplido |
| CORS y middleware JSON | Cumplido |
| Ruta 404 para recursos inexistentes | Cumplido |
| Variables de entorno mediante `.env` | Cumplido |
| CRUD de productos | Cumplido |
| Operaciones PUT y PATCH | Cumplido |
| CRUD de categorías como extensión | Cumplido |
| Login y token Bearer | Cumplido |
| Rutas protegidas con JWT | Cumplido |
| Controladores, servicios y repositorios | Cumplido |
| Modelos de productos y categorías | Cumplido |
| Conexión con Firebase Firestore | Cumplido |
| Validaciones y errores HTTP | Cumplido |
| Pruebas documentadas en `.http` | Cumplido |
| Despliegue disponible | Cumplido |