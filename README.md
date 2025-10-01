
# Tracking Refactor

> **Nota**: Para ver el análisis detallado de los problemas identificados y las mejoras implementadas en el refactor, consulta el archivo [REFACTOR.md](./REFACTOR.md)

API REST para el seguimiento de envíos, implementada con Node.js, TypeScript, Clean Architecture y DDD.

## Endpoints principales

- Health Check: `GET /health`
- Registrar Checkpoint: `POST /api/v1/checkpoints`
- Consultar Tracking: `GET /api/v1/tracking/:trackingId`
- Listar Unidades por Estado: `GET /api/v1/shipments?status=IN_TRANSIT`

## Estructura del Proyecto

```
src/
├── app.ts                 # Configuración de Fastify
├── server.ts              # Punto de entrada
├── config/               # Configuraciones y dependencias
│   └── dependencies.ts   # Configuración de inyección de dependencias
├── contexts/            # Módulos de dominio
│   └── tracking/        # Lógica de seguimiento
│       ├── application/
│       │   ├── dto/    # Data Transfer Objects
│       │   └── use-cases/ # Casos de uso de la aplicación
│       ├── domain/
│       │   ├── entities/  # Entidades de dominio
│       │   ├── repositories/ # Interfaces de repositorios
│       │   └── value-objects/ # Value Objects
│       └── infrastructure/
│           └── repositories/ # Implementaciones de repositorios
└── interfaces/         # Adaptadores HTTP
    └── tracking/
        └── http/
            ├── controllers/ # Controladores por verbo HTTP
            │   ├── get/    # Controladores GET
            │   └── post/   # Controladores POST
            ├── routes/     # Configuración de rutas
            ├── schemas/    # Esquemas de validación
            └── validators/ # Validadores personalizados
```

## Principios Arquitectónicos

- Clean Architecture: Separación en capas (Domain, Application, Infrastructure, Interface)
- DDD: Uso de entidades, value objects y repositorios
- SOLID: Clases con única responsabilidad, dependencias hacia abstracciones

## Características Técnicas

- Framework: Fastify
- Lenguaje: TypeScript (modo estricto)
- Validación: JSON Schema
- Seguridad: Helmet, CORS, Rate Limiting
- Logging: Pino
- Testing: Jest
- Persistencia: Repositorios en memoria

## Variables de Entorno

```env
PORT=3000
HOST=0.0.0.0
NODE_ENV=development
LOG_LEVEL=info
RATE_LIMIT_MAX=100
RATE_LIMIT_TIME_WINDOW=60000
ALLOWED_ORIGINS=*
```

## Instalación y Uso

```bash
# Clonar el repositorio
git clone <url-del-repositorio>
cd tracking-refactor

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env

# Desarrollo
npm run dev

# Tests
npm test

# Producción
npm run build
npm start
```

## Colección de APIs

Se proporciona una colección de Insomnia para probar fácilmente todos los endpoints. Puedes encontrarla en el archivo `Insomnia_refactor.yaml` en la raíz del proyecto.

### Importar la Colección

1. Abre Insomnia
2. Ve a `Preferences > Data > Import Data`
3. Selecciona `From File`
4. Navega hasta `Insomnia_refactor.yaml` y selecciónalo

La colección incluye:
- Ambientes configurados (Local y Producción)
- Variables de entorno predefinidas
- Todos los endpoints con ejemplos
- Autenticación configurada

### Endpoints Disponibles

#### 1. Registrar Checkpoint
- **POST** `/api/v1/checkpoints`
- Cuerpo de ejemplo:
```json
{
    "unitId": "UNIT001",
    "trackingId": "TRK001",
    "status": "IN_TRANSIT",
    "location": "Bogotá, Colombia",
    "description": "En ruta hacia destino"
}
```

#### 2. Consultar Historial de Tracking
- **GET** `/api/v1/tracking/:trackingId`
- Soporta paginación: `?page=1&itemsPerPage=10`

#### 3. Listar Unidades por Estado
- **GET** `/api/v1/shipments`
- Parámetros:
  - `status`: Estado a filtrar (requerido)
  - `page`: Número de página (opcional, default: 1)
  - `itemsPerPage`: Items por página (opcional, default: 10, max: 200)

## Testing

```bash
npm test                 # Ejecuta todos los tests
npm run test:unit        # Ejecuta los tests unitarios
npm run test:acceptance  # Ejecuta los tests de aceptación
npm run test:coverage    # Muestra la cobertura del código
```

## Scripts Disponibles

- `npm run dev`: Desarrollo con hot-reload
- `npm run build`: Compilar TypeScript
- `npm start`: Ejecutar versión compilada
- `npm run lint`: Ejecutar ESLint
- `npm run format`: Formatear código
- `npm test`: Ejecutar tests
- `npm run build:clean`: Limpiar y reconstruir

## Docker

### Requisitos
- Docker
- Docker Compose

```bash
# Levantar todos los servicios
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener servicios
docker-compose down

# Reconstruir servicios
docker-compose up -d --build
```

## Licencia

Este proyecto está bajo la Licencia UNLICENSED.

## 🤠 Author
Made with 🫶 by [Julio Sarmiento](https://github.com/otherside9710)