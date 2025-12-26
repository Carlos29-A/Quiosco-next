# Quiosco Next - Sistema de Pedidos

Aplicación web de quiosco/sistema de pedidos desarrollada con Next.js, TypeScript, Prisma y PostgreSQL.

# Requisitos Previos

Antes de comenzar, asegúrate de tener instalado lo siguiente en tu computadora:

- Node.js
- PostgreSQL
- Git(opcional, para clonar el repositorio)

## Instalación Paso a Paso

### 1. Clonar o Descargar el Proyecto

Si tienes Git instalado: ```git clone <url-del-repositorio>cd quiosco-next```
Si descargaste el archivo ZIP, descomprímelo y abre la terminal en la carpeta del proyecto.

### 2. Instalar Dependencias

Abre la terminal en la carpeta del proyecto y ejecuta:

```npm install```

Este comando instalará todas las dependencias necesarias del proyecto.

### 3. Configurar la Base de Datos

#### 3.1 Crear Base de Datos en PostgreSQL

1. Abre PostgreSQL (pgAdmin o la terminal de PostgreSQL)
2. Crea una nueva base de datos, o utilizar Neon

#### 3.2 Configurar Variables de Entorno

1. Crea un archivo `.env` en la raíz del proyecto.

2. Abre el archivo `.env` y agrega la siguiente configuración:

```env
DATABASE_URL="postgresql://usuario:contraseña@localhost:5432/quiosco_db"
```
Importante:Reemplaza los siguientes valores:
- `usuario`: Tu usuario de PostgreSQL (por defecto suele ser `postgres`)
- `contraseña`: La contraseña de tu usuario de PostgreSQL
- `localhost`: Si tu base de datos está en otra dirección, cámbiala aquí
- `5432`: Puerto de PostgreSQL (5432 es el puerto por defecto)
- `quiosco_db`: El nombre de la base de datos que creaste

Ejemplo:
```env
DATABASE_URL="postgresql://postgres:micontraseña123@localhost:5432/quiosco_db"
```

### 4. Ejecutar Migraciones de Prisma

Este comando creará todas las tablas necesarias en tu base de datos:

```
npx prisma migrate deploy
```

### 5. Poblar la Base de Datos (Seed)

Este comando llenará la base de datos con categorías y productos iniciales:

```
npx tsx prisma/seed.ts
```

Si ves el mensaje "Seed Ejecutado correctamente", ¡todo está listo! ✅

### 6. Iniciar el Proyecto

Ahora puedes iniciar el servidor de desarrollo:

```
npm run dev
```

### 7. Abrir en el Navegador

Abre tu navegador y visita:

```
http://localhost:3000
```

## Tecnologías Utilizadas

- **[Next.js 16](https://nextjs.org/)** - Framework de React
- **[TypeScript](https://www.typescriptlang.org/)** - Lenguaje de programación
- **[Prisma](https://www.prisma.io/)** - ORM para base de datos
- **[PostgreSQL](https://www.postgresql.org/)** - Base de datos
- **[Tailwind CSS](https://tailwindcss.com/)** - Framework de CSS
- **[Zustand](https://zustand-demo.pmnd.rs/)** - Gestión de estado
- **[React Toastify](https://fkhadra.github.io/react-toastify/)** - Notificaciones
- **[Zod](https://zod.dev/)** - Validación de esquemas
- **[Heroicons](https://heroicons.com/)** - Iconos

## Características

- Sistema de categorías de productos
- Catálogo de productos con imágenes
- Carrito de compras
- Gestión de pedidos
- Panel de administración
- Notificaciones en tiempo real
- Diseño responsive
