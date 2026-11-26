# IronStrong Fitness — GymBoutiqueWeb (Frontend)

Aplicación web Fullstack desarrollada con **Next.js (App Router)**, **React**, **TypeScript** y **Tailwind CSS**, integrada mediante API REST con **Spring Boot** y **PostgreSQL** (Evaluación Parcial N° 3 — DSY1104 Desarrollo Fullstack II).

## Repositorio Público
* **GitHub Frontend**: https://github.com/Fa61anh/GymBoutiqueWEB

---

## Descripción del Proyecto

Plataforma web orientada a la gestión de gimnasio y tienda deportiva **IronStrong Fitness**, conectada en tiempo real con el backend en Java/Spring Boot (`http://localhost:8080/api/v1`):

* **Catálogo de Productos y Membresías:** Visualización dinámica de suplementos, accesorios y planes de suscripción consumidos desde PostgreSQL (`GET /api/v1/productos`).
* **Carrito de Compras y Boletas Electrónicas:** Gestión de estado con React Context (`useCarrito`), validación de stock disponible y emisión de boletas electrónicas con descuento automático de inventario (`POST /api/v1/boletas`).
* **Autenticación JWT y Persistencia de Sesión:** Inicio de sesión y registro con almacenamiento seguro del token JWT y datos de usuario en `localStorage`, manteniendo la sesión activa tras recargar la página (`F5`).
* **Control de Acceso Basado en Roles (RBAC):** Protección de rutas y vistas dinámicas según el perfil autenticado (`ADMIN`, `VENDEDOR`, `CLIENTE`).
* **Panel Administrativo (`/admin`):**
  * **Administrador (`ADMIN`):** Gestión completa de inventario (crear productos/membresías, editar precios y stock en línea, eliminar productos) y consulta de todas las boletas emitidas.
  * **Vendedor (`VENDEDOR`):** Visualización de catálogo y registro completo de ventas/boletas (con acciones de creación, edición y eliminación restringidas según pauta).
* **Historial de Compras (`/mis-compras`):** Consulta de boletas electrónicas detalladas para cada cliente autenticado.
* **Pruebas Unitarias:** Suite de 10 pruebas unitarias con **QUnit** (`npm test`) para verificar la lógica del carrito, validaciones de stock y cálculos de totales.

---

## Requisitos Previos

* **Node.js** (v18 o superior) y **npm**.
* **Backend GymBoutique** ejecutándose en `http://localhost:8080` conectado a la base de datos PostgreSQL `gymboutique`.

---

## Instalación y Ejecución

1. Clonar el repositorio:
   ```bash
   git clone [https://github.com/Fa61anh/GymBoutiqueWEB.git](https://github.com/Fa61anh/GymBoutiqueWEB.git)
   cd GymBoutiqueWEB
