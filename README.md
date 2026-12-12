# API REST — Gestión de productos y categorías

Proyecto correspondiente al **Proyecto Final Obligatorio del curso de Node.js de Talento Tech**.

## Acceso a la API

- **Despliegue:** https://talentotechnode2026.vercel.app
- **Ejecución local:** http://localhost:3000

Para probar el despliegue, puede utilizarse Postman o REST Client indicando la URL completa. Para ejecutar el proyecto localmente, consulte la sección [Configuración e instalación](#configuración-e-instalación).

## Descripción

API REST para administrar el catálogo de productos y categorías de una tienda online. Utiliza Firebase Firestore como persistencia remota y Express como framework HTTP.

Incluye operaciones públicas de consulta, operaciones protegidas de escritura mediante JWT y carga inicial de datos mediante scripts de seed.

## Tecnologías utilizadas

- **Node.js** y **ES Modules**.
- **Express 5** para el servidor HTTP.
- **CORS** y **body-parser** para solicitudes JSON y acceso cruzado.
- **Firebase SDK** y **Firestore** para persistencia en la nube.
- **jsonwebtoken** para login, generación y validación de JWT.
- **dotenv** para variables de entorno.
- **REST Client** para pruebas mediante `api-tests.http`.

## Arquitectura del proyecto

La estructura sigue separación por rutas, controladores, servicios, repositorios y modelos:

```text
.
├── index.js
├── data/
│   └── data.js
├── datos_iniciales/
│   ├── productos.js
│   ├── categorias.js
│   └── seed.js
├── modelos/
│   ├── productos.model.js
│   └── categorias.model.js
├── repositorios/
│   ├── productos.repositorio.js
│   └── categorias.repositorio.js
├── servicios/
│   ├── productos.service.js
│   └── categorias.service.js
├── controllers/
│   ├── productos.controller.js
│   ├── categorias.controller.js
│   └── auth.controller.js
├── rutas/
│   ├── productos.rutas.js
│   ├── categorias.rutas.js
│   └── auth.rutas.js
├── middlewares/
│   └── authentication.js
└── api-tests.http
```

### Responsabilidades de cada capa

**Rutas (Routes)**

Definen los endpoints disponibles y vinculan cada solicitud HTTP con el controlador correspondiente.

**Controladores (Controllers)**

Reciben las solicitudes, invocan los servicios y construyen las respuestas HTTP, incluyendo los códigos de estado correspondientes.

**Servicios (Services)**

Contienen las reglas de negocio y las validaciones de la aplicación. No interactúan directamente con Firebase: delegan las operaciones de persistencia a los repositorios.

**Repositorios (Repositories)**

Encapsulan las operaciones de acceso a datos. Son responsables de comunicarse con Firestore y abstraer los detalles de persistencia.

**Modelos (Models)**

Se mantienen archivos que documentan la estructura conceptual de las entidades del sistema.

Actualmente no se utilizan clases para instanciar los objetos recuperados o enviados a Firestore. Se prioriza el uso de objetos JavaScript simples y validaciones explícitas en los servicios.

**Middlewares**

Contienen funcionalidades transversales que intervienen en el procesamiento de las solicitudes, como la autenticación y el manejo de rutas desconocidas.

**Configuración (Config / Data)**

Centraliza la configuración y conexión con servicios externos, incluyendo Firebase y las variables de entorno.

---

## Decisiones de diseño

### 1. Separación entre servicios y repositorios

Se decidió separar las reglas de negocio de las operaciones de persistencia.

Por ejemplo, al crear un producto:

1. El controller recibe la solicitud HTTP.
2. El servicio valida los datos recibidos.
3. El servicio verifica que la categoría asociada exista.
4. El servicio solicita al repositorio que guarde el producto.
5. El repositorio realiza la operación correspondiente en Firestore.
6. El resultado vuelve al controller, que construye la respuesta HTTP.

Esta separación permite modificar la tecnología de persistencia sin tener que reescribir las reglas de negocio.

### 2. Identificadores de productos

Los productos utilizan identificadores autogenerados por Firestore mediante `addDoc()`.

Se eligió esta alternativa para evitar la generación manual de identificadores y posibles colisiones.

El identificador del documento no se almacena como un campo adicional dentro del documento. En su lugar, los repositorios lo incorporan al objeto cuando recuperan los datos.

Ejemplo de documento:

```json
{
    "nombre": "Hamburguesa Clásica",
    "precio": 6500,
    "stock": 20,
    "categoriaCodigo": 0
}
```

Ejemplo de respuesta de la API:

```json
{
    "id": "Xk82jF...",
    "nombre": "Hamburguesa Clásica",
    "precio": 6500,
    "stock": 20,
    "categoriaCodigo": 0
}
```

### 3. Identificadores de categorías

Las categorías utilizan un código numérico entero mayor o igual a cero. El identificador del documento también es administrado por Firestore mediante `addDoc()`.

Ejemplo:

```text
codigo: 0 -> Hamburguesas
codigo: 1 -> Pizzas
codigo: 2 -> Acompañamientos
codigo: 3 -> Bebidas
codigo: 4 -> Postres
```

Cada documento contiene sus respectivos atributos.

Esta decisión permite que los productos referencien categorías mediante `categoriaCodigo`, sin depender del nombre visible de la categoría.

También permite modificar el nombre de una categoría sin tener que actualizar todos los productos asociados.

### 4. Relaciones entre productos y categorías

Los productos almacenan una referencia a su categoría mediante el campo `categoriaCodigo`.

No se duplica la información de la categoría dentro del producto.

Antes de crear o modificar un producto, el servicio verifica que la categoría referenciada exista.

También se contempla impedir la eliminación de categorías que tengan productos asociados, para evitar referencias inválidas.

### 5. Uso de modelos en JavaScript

Se mantienen archivos de modelos como referencia conceptual de las entidades.

Sin embargo, actualmente no se utilizan clases para representar los objetos recuperados o enviados a Firestore.

La decisión responde a que el proyecto utiliza JavaScript y no TypeScript.

JavaScript permite utilizar clases, pero no cuenta con un sistema de tipos estáticos como el de TypeScript. Por eso, se priorizan los objetos simples y las validaciones explícitas en los servicios, evitando introducir una abstracción que actualmente no aporta una ventaja significativa.

### 6. Operaciones asíncronas

Las operaciones de persistencia utilizan `async` / `await`, ya que la comunicación con Firestore es asíncrona.

Por este motivo, los métodos de los repositorios y servicios devuelven promesas, y los controladores deben esperar sus resultados.

---

## Recursos de la API

### Productos

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/productos` | Obtener todos los productos |
| GET | `/api/productos/:id` | Obtener un producto por ID |
| POST | `/api/productos` | Crear un producto |
| PUT | `/api/productos/:id` | Reemplazar un producto |
| PATCH | `/api/productos/:id` | Modificar parcialmente un producto |
| DELETE | `/api/productos/:id` | Eliminar un producto |

### Categorías

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/categorias` | Obtener todas las categorías |
| GET | `/api/categorias/codigo/:codigo` | Obtener una categoría por código numérico |
| GET | `/api/categorias/:id` | Obtener una categoría por ID |
| POST | `/api/categorias` | Crear una categoría |
| PUT | `/api/categorias/:id` | Reemplazar una categoría |
| PATCH | `/api/categorias/:id` | Modificar parcialmente una categoría |
| DELETE | `/api/categorias/:id` | Eliminar una categoría |

### Autenticación

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/auth/login` | Validar credenciales y generar el token Bearer |

La autenticación utiliza un JWT propio firmado con `JWT_SECRET_KEY`.

- Todas las rutas `GET` son públicas y no requieren autenticación.
- Las rutas protegidas son `POST`, `PUT`, `PATCH` y `DELETE` de productos y categorías.
- Las solicitudes protegidas deben incluir:

```http
Authorization: Bearer <accessToken>
```

Por el momento existe un solo usuario de prueba autorizado. El correo y la contraseña de ese usuario serán compartidos por el campus en el espacio de entrega de este proyecto y no se publican aquí.

El login recibe las credenciales en el cuerpo de la solicitud, las valida mediante Firebase Authentication y devuelve un JWT local como `accessToken`:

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

Las variables `TEST_EMAIL` y `TEST_PASSWORD` se utilizan únicamente para facilitar las pruebas locales desde `api-tests.http`.

---

## Estructura de los recursos

### Producto

Un documento almacenado en Firestore contiene los siguientes datos:

| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `id` | string | Sí, generado por Firestore | Identificador único del documento en las respuestas |
| `nombre` | string | Sí | Nombre único del producto |
| `precio` | number | Sí | Precio mayor a cero |
| `stock` | number entero | Sí | Cantidad disponible, mayor o igual a cero |
| `categoriaCodigo` | number entero | Sí | Código de una categoría existente |

Ejemplo de creación o reemplazo:

```json
{
  "nombre": "Hamburguesa Clásica",
  "precio": 6500,
  "stock": 20,
  "categoriaCodigo": 0
}
```

Ejemplo de respuesta:

```json
{
  "id": "Xk82jF...",
  "nombre": "Hamburguesa Clásica",
  "precio": 6500,
  "stock": 20,
  "categoriaCodigo": 0
}
```

El cliente no puede crear ni modificar el campo `id`.

### Categoría

| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `id` | string | Sí, generado por Firestore | Identificador único del documento en las respuestas |
| `codigo` | number entero | Sí | Código único mayor o igual a cero |
| `nombre` | string | Sí | Nombre único de la categoría |

Ejemplo de creación o reemplazo:

```json
{
  "codigo": 0,
  "nombre": "Hamburguesas"
}
```

Ejemplo de respuesta:

```json
{
  "id": "vx0SQeZXIhvfnWMOFvgy",
  "codigo": 0,
  "nombre": "Hamburguesas"
}
```

El campo `id` es administrado por Firestore. El campo `codigo` identifica a una categoría dentro de los productos.

---

## Validaciones de negocio

### Productos

- El nombre es obligatorio.
- El nombre debe ser único.
- El precio debe ser un número mayor a cero.
- El stock debe ser un entero no negativo.
- La categoría es obligatoria y debe ser un entero igual o mayor a cero.
- La categoría referenciada debe existir.
- El ID del producto es administrado por Firestore y no puede modificarse desde el cliente.

### Categorías

- El nombre es obligatorio.
- El nombre debe ser único.
- El código debe ser un entero igual o mayor a cero.
- El código y el ID no pueden modificarse desde el cliente.
- No se puede eliminar una categoría que tenga productos asociados.

---

## Manejo de errores

La API contempla el manejo de errores mediante códigos de estado HTTP.

| Código | Descripción |
|---|---|
| 200 | Solicitud procesada correctamente |
| 201 | Recurso creado correctamente |
| 204 | Operación exitosa sin contenido de respuesta |
| 400 | Datos inválidos o solicitud incorrecta |
| 401 | Usuario no autenticado o token inválido |
| 403 | Usuario autenticado sin permisos suficientes |
| 404 | Recurso o ruta no encontrados |
| 500 | Error interno del servidor o fallo inesperado de un servicio externo |

Las respuestas de error se devuelven en formato JSON, proporcionando información sobre el problema ocurrido.

---

## Carga inicial de datos (Seed)

Se implementaron funciones para cargar datos iniciales en Firestore a partir de arrays de objetos JavaScript.

- **Productos:** se utiliza `addDoc()` y Firestore genera automáticamente los identificadores.
- **Categorías:** se utiliza `addDoc()` y se almacenan el código numérico y el nombre.

El script se puede ejecutar con:

```bash
npm run seed
```

Estos seeds no forman parte de los endpoints públicos y ejecutar el script varias veces puede duplicar los registros.

---

## Configuración e instalación

### Ejecución local

#### 1. Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd <NOMBRE_DEL_PROYECTO>
```

#### 2. Instalar dependencias

```bash
npm install
```

#### 3. Crear el archivo de variables de entorno

Copiar `.env.example` como `.env`:

```bash
Copy-Item .env.example .env
```

En Linux o macOS:

```bash
cp .env.example .env
```

Completar los valores en `.env`. No subir este archivo al repositorio:

```dotenv
FIREBASE_API_KEY=
FIREBASE_AUTH_DOMAIN=
FIREBASE_PROJECT_ID=
FIREBASE_STORAGE_BUCKET=
FIREBASE_MESSAGING_SENDER_ID=
FIREBASE_APP_ID=
JWT_SECRET_KEY=
TEST_EMAIL=
TEST_PASSWORD=
```

- Las variables `FIREBASE_*` conectan la aplicación con Firebase y Firestore.
- `JWT_SECRET_KEY` firma y verifica los JWT propios de la API.
- `TEST_EMAIL` y `TEST_PASSWORD` permiten cargar las credenciales compartidas en `api-tests.http`.

#### 4. Iniciar el servidor local

```bash
npm run start
```

La API estará disponible en:

```text
http://localhost:3000
```

#### 5. Probar con REST Client

En `api-tests.http`, `@baseUrl` debe apuntar a:

```http
@baseUrl = http://localhost:3000
```

Primero ejecute la solicitud de login y después las solicitudes protegidas.

### Uso directo del despliegue

También puede utilizarse la API desplegada sin ejecutar el proyecto localmente:

```text
https://talentotechnode2026.vercel.app
```

Para Postman o REST Client, reemplace `http://localhost:3000` por esa URL. Por ejemplo:

```text
GET https://talentotechnode2026.vercel.app/api/productos
POST https://talentotechnode2026.vercel.app/auth/login
```

El despliegue utiliza las mismas reglas de autenticación y las mismas rutas que la ejecución local.

---

## Requisitos del entregable

| Requerimiento | Estado actual |
|---|---|
| Servidor Express con `index.js` | Cumplido |
| ES Modules y script `npm run start` | Cumplido |
| Dependencias principales configuradas | Cumplido |
| CORS y middleware JSON | Cumplido |
| Ruta 404 para recursos desconocidos | Cumplido: devuelve `404` |
| Variables de entorno mediante `.env` | Cumplido |
| Rutas CRUD de productos | Cumplido; además se incorporó PATCH |
| Rutas CRUD de categorías | Cumplido como extensión |
| Login y Bearer token | Implementado mediante credenciales configuradas en entorno y JWT firmado localmente |
| Rutas protegidas con JWT | Implementado para mutaciones de productos y categorías |
| Capa de controladores | Cumplido |
| Capa de servicios | Cumplido |
| Capa de repositorios y modelos | Cumplido |
| Conexión con Firebase/Firestore | Cumplido |
| Manejo de errores `400`, `401`, `403`, `404` y `500` | Implementado en validaciones y autenticación; se recomienda mantener respuestas JSON de forma uniforme |
| Pruebas documentadas en `.http` | Cumplido con REST Client |

## Objetivos de aprendizaje

El proyecto permite aplicar los siguientes conceptos:

- Desarrollo de APIs REST con Express.
- Configuración de servidores Node.js.
- Modularización mediante ES Modules.
- Separación de responsabilidades y arquitectura por capas.
- Operaciones CRUD.
- Métodos HTTP y códigos de estado.
- Validación de datos y reglas de negocio.
- Programación asíncrona con `async` / `await`.
- Persistencia mediante Firebase Firestore.
- Relaciones entre entidades en bases de datos NoSQL.
- Autenticación mediante tokens Bearer.
- Middleware de autenticación.
- Manejo centralizado de errores.
- Gestión de variables de entorno.

---

## Alcance del proyecto

La implementación amplía los requerimientos originales mediante la incorporación de:

- Administración de categorías.
- Relación entre productos y categorías mediante `categoriaCodigo`.
- Operaciones PUT y PATCH para actualización de recursos.
- Separación de la persistencia en una capa específica de repositorios.
- Carga inicial de datos mediante funciones de seed.