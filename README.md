# API REST — Gestión de productos

Proyecto correspondiente al **Proyecto Final Obligatorio del curso de Node.js de Talento Tech**.

## Descripción

El proyecto consiste en el desarrollo de una API REST para administrar el catálogo de productos de una tienda online.

La API permite consultar, crear, modificar y eliminar productos, utilizando **Firebase Firestore** como sistema de persistencia en la nube.

Además, se contempla una futura capa de autenticación para restringir el acceso a las operaciones protegidas. Actualmente, la implementación de autenticación y el middleware correspondiente aún no forman parte del flujo activo de la API.

---

Ejemplo de usuario para pruebas de update y delete:
user: admin123@negocio.com
pass: productos123!








---

## Tecnologías utilizadas

- **Node.js:** entorno de ejecución.
- **Express:** framework para construir la API REST.
- **Firebase Firestore:** base de datos NoSQL en la nube.
- **Firebase SDK:** conexión e interacción con Firestore.
- **Firebase Authentication:** autenticación de usuarios mediante Firebase (próximo sprint; todavía no integrada).
- **JSON Web Token (JWT):** mecanismo previsto de autenticación mediante tokens Bearer (próximo sprint).
- **CORS:** configuración de acceso desde aplicaciones externas.
- **dotenv:** gestión de variables de entorno.
- **JavaScript ES Modules:** modularización del código.
- **Postman:** pruebas de endpoints HTTP.

---

## Arquitectura del proyecto

Se implementó una arquitectura modular basada en la separación de responsabilidades.

La estructura general contempla las siguientes capas:

```text
src/
├── config/
├── data/
│   └── data.js
├── modelos/
│   ├── producto.model.js
│   └── categoria.model.js
├── repositorios/
│   ├── productos.repositorio.js
│   └── categorias.repositorio.js
├── servicios/
│   ├── productos.service.js
│   └── categorias.service.js
├── controllers/
│   ├── productos.controller.js
│   └── categorias.controller.js
├── routes/
│   ├── productos.routes.js
│   ├── categorias.routes.js
│   └── auth.routes.js
├── middlewares/
│   └── auth.middleware.js
└── index.js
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

### Autenticación (próximo sprint)

| Método | Endpoint previsto | Descripción |
|---|---|---|
| POST | `/api/auth/login` | Autenticar un usuario y obtener un token Bearer |

Por el momento este endpoint no está montado en `index.js`. Las rutas futuras protegidas deberán recibir el token mediante el encabezado HTTP:

```http
Authorization: Bearer <token>
```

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

### 1. Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crear un archivo `.env` en la raíz del proyecto con las variables necesarias para la conexión con Firebase y la configuración de autenticación.

No subir este archivo al repositorio.

### 4. Iniciar el servidor

```bash
npm run start
```

La API queda disponible en el puerto configurado en la aplicación.

---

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