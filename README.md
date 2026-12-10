# Desarrollo Basado en Plataformas

Repositorio de prácticas de la asignatura **Desarrollo Basado en Plataformas**.

- **Asignatura:** Desarrollo Basado en Plataformas
- **Paralelo:** SI
- **Año:** 2026

## Integrantes

| Integrante | Nombre completo | Usuario de GitHub |
| ---------- | --------------- | ----------------- |
| 1 | Shirley Liceth Cedeño Posligua | [Shirleyced98](https://github.com/Shirleyced98) |
| 2 | Luis Antonio Cedeño Posligua | [luiscedeno2002](https://github.com/luiscedeno2002) |

## Estructura del repositorio

```
dbp-si-2026-Cedeño-Cedeño/
├── README.md
├── .gitignore
├── Cedeño-Shirley/
│   ├── clase10-mi-primer-backend/
│   └── clase11-api-productos/
└── Cedeño-Luis/
    ├── clase10-mi-primer-backend/
    └── clase11-api-productos/
```

## Proyectos

### Cedeño-Shirley

#### clase10-mi-primer-backend

Primer servidor backend desarrollado con Node.js y Express. Expone la ruta
`GET /mensaje`, que responde con un objeto JSON de bienvenida. Sirve como
introducción a la creación de servidores web y rutas básicas.

- Ruta: `GET /mensaje`
- Puerto: `3000`

#### clase11-api-productos

API REST de productos desarrollada con Node.js y Express. Permite listar,
buscar, crear, actualizar y eliminar productos en memoria. Incluye una interfaz
web en la carpeta `public/` para visualizar, agregar y eliminar productos.

- Rutas:
  - `GET /productos`: lista todos los productos.
  - `GET /productos/:id`: obtiene un producto por su identificador.
  - `GET /buscar?nombre=texto`: busca productos por nombre.
  - `POST /productos`: crea un producto nuevo.
  - `PUT /productos/:id`: actualiza un producto existente.
  - `DELETE /productos/:id`: elimina un producto.
- Puerto: `3000`

### Cedeño-Luis

#### clase10-mi-primer-backend

Primer servidor backend con Node.js y Express. Implementa la ruta `GET /mensaje`,
que devuelve un mensaje en formato JSON desde el servidor.

- Ruta: `GET /mensaje`
- Puerto: `3000`

#### clase11-api-productos

API REST de productos con Node.js y Express. Permite listar, buscar, crear,
actualizar y eliminar productos en memoria, con una interfaz web en `public/`
para gestionar el catálogo.

- Rutas:
  - `GET /productos`: lista todos los productos.
  - `GET /productos/:id`: obtiene un producto por su identificador.
  - `GET /buscar?nombre=texto`: busca productos por nombre.
  - `POST /productos`: crea un producto nuevo.
  - `PUT /productos/:id`: actualiza un producto existente.
  - `DELETE /productos/:id`: elimina un producto.
- Puerto: `3000`

## Instrucciones de ejecución

Cada proyecto es una aplicación de Node.js independiente. Para ejecutar
cualquiera de ellos, ingrese a su carpeta, instale las dependencias y arranque
el servidor. Por ejemplo, para la práctica de Shirley:

```bash
cd Cedeño-Shirley/clase10-mi-primer-backend
npm install
node server.js
```

Luego abra en el navegador: <http://localhost:3000/mensaje>

```bash
cd Cedeño-Shirley/clase11-api-productos
npm install
node server.js
```

Luego abra en el navegador: <http://localhost:3000>

Para ejecutar las prácticas de Luis, utilice las mismas instrucciones cambiando
la carpeta del integrante:

```bash
cd Cedeño-Luis/clase10-mi-primer-backend
npm install
node server.js
```

```bash
cd Cedeño-Luis/clase11-api-productos
npm install
node server.js
```

> Nota: todos los proyectos utilizan el puerto `3000`, por lo que deben
> ejecutarse uno a la vez. La carpeta `node_modules/` está excluida del
> repositorio mediante el archivo `.gitignore`; se genera nuevamente al ejecutar
> `npm install`.
