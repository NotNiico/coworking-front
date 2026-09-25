# Optimeet — Coworking Front (Web pública)

Web pública del ecosistema Optimeet para **usuarios externos**: personas ajenas a las
organizaciones que quieren alquilar un espacio de coworking por horas o por el día. Es el
cuarto proyecto, junto al [backend](../backend), el [panel admin](../admin-front) y la
[app mobile de empleados](../mobile-front).

---

## Descripción del proyecto

SPA construida con **React 19 + TypeScript + Vite** que consume la [API de Optimeet](../backend).

| Sección | Ruta | Función |
|---------|------|---------|
| Explorar | `/` | Catálogo de espacios publicados por todas las organizaciones, con foto, precio "desde" y filtros. Sin cuenta. |
| Ficha | `/spaces/:id` | Galería, descripción, horario semanal, selector de día → duración → horario, cotización en vivo. Sin cuenta hasta reservar. |
| Registro / Login | `/register`, `/login` | Auto-registro de usuarios externos (sin organización) |
| Esperando pago | `/reservations/:id/payment` | La reserva nace en `PendingPayment`; acá se confirma (en desarrollo, con un botón de simulación; en producción, MercadoPago) |
| Mis reservas | `/reservations` | Estados, pago, cancelación |

**Lo que esta web NO hace:** administración. Precios, horarios y aprobaciones se gestionan en
el panel admin. Los empleados internos reservan desde la app mobile.

Las decisiones de producto y diseño (qué se vende, cómo se cotiza, cómo se descubre un
espacio, cómo se organiza la ficha) están en [`docs/coworking-tarifas-y-pagos.md`](../docs/coworking-tarifas-y-pagos.md).
El contrato exacto con la API y las convenciones del repo, en [`CLAUDE.md`](./CLAUDE.md).

---

## Arquitectura técnica resumida

```
src/
├── main.tsx            # Entry point, providers globales
├── App.tsx             # Rutas
├── pages/              # Una página por vista (Explore, SpaceDetail, Login, ...)
├── components/         # UI reutilizable (Header, SpaceCard, BookingPanel, ...)
├── context/            # AuthContext (sesión, token)
├── hooks/
├── services/           # Acceso a la API (axios)
│   ├── api.ts          # Instancia axios + interceptores (JWT y refresh automático)
│   └── *Endpoints.ts   # Funciones por dominio
├── utils/
│   └── schedule.ts     # Grilla de horarios, copiada de la mobile (TS puro)
└── theme/              # Tema MUI copiado del admin; diverge solo en la capa semántica
```

**Convenciones:** archivos en inglés, servicios con sufijo `Endpoints`, sin hex fuera de
`theme/primitives.ts`, responsive desde el primer commit.

---

## Librerías principales

| Librería | Uso |
|----------|-----|
| **React 19** + **React DOM** | UI |
| **TypeScript** | Tipado |
| **Vite 8** | Dev server y bundler |
| **React Router DOM 7** | Enrutamiento |
| **Material UI 9** (`@mui/material`, `@mui/icons-material`) + **Emotion** | Componentes y estilos |
| **Axios** | HTTP con interceptores |
| **@fontsource/manrope** | Tipografía |
| **ESLint** + **typescript-eslint** | Linting |

---

## Requisitos previos

- Node.js 18+ (recomendado LTS) y npm.
- El [backend](../backend) corriendo en `http://localhost:5247`.

## Instalación

```powershell
npm install
```

## Variables de entorno

Crear `coworking-front/.env`:

```dotenv
VITE_API_URL=http://localhost:5247/api
```

> El backend tiene CORS para `http://localhost:5174`. Si cambiás el puerto, actualizá
> `Program.cs` del backend.

## Correr en local

```powershell
npm run dev
```

Levanta en `http://localhost:5174`.

| Script | Acción |
|--------|--------|
| `npm run dev` | Dev server con HMR en el puerto 5174 |
| `npm run build` | Type-check (`tsc -b`) + build de producción a `dist/` |
| `npm run preview` | Sirve el build de producción |
| `npm run lint` | ESLint |
