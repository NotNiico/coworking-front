# Optimeet — Coworking Front (Web pública)

Web pública del ecosistema Optimeet para **usuarios externos**: personas ajenas a las
organizaciones que quieren alquilar un espacio de coworking por horas o por el día. Es el
cuarto proyecto, junto al [backend](https://github.com/NotNiico/backend), el [panel admin](https://github.com/NotNiico/admin-front) y la
[app mobile de empleados](https://github.com/NotNiico/mobile-front).

---

## Descripción del proyecto

SPA construida con **React 19 + TypeScript + Vite** que consume la [API de Optimeet](https://github.com/NotNiico/backend).

| Sección | Ruta | Función |
|---------|------|---------|
| Explorar | `/` | Catálogo de espacios publicados por todas las organizaciones, con foto, precio "desde" y filtros. Sin cuenta. |
| Ficha | `/spaces/:id` | Galería, descripción, horario semanal, selector de día → duración → horario, cotización en vivo. Sin cuenta hasta reservar. |
| Registro / Login | `/registro`, `/login` | Auto-registro de usuarios externos (sin organización). Vuelven a la ficha con la selección hecha (`?volver=`) |
| Recuperar contraseña | `/olvide-mi-contrasena`, `/reset-password` | Pedido del enlace y contraseña nueva. `/reset-password` es la ruta a la que apunta el email del backend |
| Reserva | `/reservas/:id` | La reserva nace en `PendingPayment` con 15 minutos para pagar; la página consulta el estado cada 5 s y muestra el resultado. En desarrollo, un botón simula el pago; en producción, MercadoPago (Fase 3) |
| Mis reservas | `/mis-reservas` | Próximas y anteriores, estado, total, cancelación |
| Mi perfil | `/perfil` | Nombre, email y cambio de contraseña |

**Lo que esta web no hace:** administración. Precios, horarios y aprobaciones se gestionan en
el panel admin. Los empleados internos reservan desde la app mobile.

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
│   ├── schedule.ts     # Grilla de horarios, copiada de la mobile (TS puro)
│   └── reservations.ts # Reglas de estado: próxima, esperando pago, etiqueta
└── theme/              # Tema MUI con paleta propia (sand/ink/clay), solo modo claro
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
| **@fontsource/manrope** + **@fontsource/instrument-serif** | Tipografía (texto y titulares) |
| **ESLint** + **typescript-eslint** | Linting |

---

## Requisitos previos

- Node.js 18+ (recomendado LTS) y npm.
- El [backend](https://github.com/NotNiico/backend) corriendo en `http://localhost:5247`.

## Instalación

```powershell
npm install
```

## Variables de entorno

Crear `coworking-front/.env`:

```dotenv
VITE_API_URL=http://localhost:5247/api
VITE_GOOGLE_CLIENT_ID=
```

`VITE_GOOGLE_CLIENT_ID` es el ID de cliente de OAuth de Google (tipo "Aplicación web", con
`http://localhost:5174` como origen autorizado). Tiene que ser el mismo que `Google:ClientId` en
el backend. Si queda vacío, el botón "Continuar con Google" no se muestra y el resto funciona
igual.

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
