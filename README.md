# SalesFlow

Aplicación web para administrar **clientes potenciales, oportunidades de negocio, cotizaciones y actividades de seguimiento**. Centraliza el proceso comercial desde el primer contacto hasta que la negociación termina como **ganada** o **perdida**, y muestra indicadores para conocer las oportunidades abiertas, el valor de las negociaciones y las tareas pendientes del equipo comercial.

Proyecto final del curso **React Avanzado con TypeScript**.

> El proyecto se realizó **solo con frontend**: no usa backend ni base de datos. Los datos y la sesión se guardan en el `localStorage` del navegador.

## Base del proyecto

La estructura de carpetas, el estilo visual (paleta pastel, tipografías Outfit y Nunito Sans, botones tipo píldora, tarjetas y paneles) y los patrones de componentes se tomaron como base de mi proyecto anterior de reservas de espacios de coworking ([Proyecto-Aplicacion-Javascript](https://github.com/Jess8slx/Proyecto-Aplicacion-Javascript)). De ahí reutilicé la idea de:

- Navbar fija con logo y menú de cuenta.
- Panel con menú lateral y una cabecera por página.
- Tarjetas de métricas con números animados.
- Chips de filtro con contador y búsqueda sin tildes.
- Contexto de autenticación y rutas protegidas.

La diferencia es que aquí todo está hecho con **TypeScript** y se eliminó el backend.


## Estructura del proyecto

```
src/
├── components/     Componentes reutilizables
├── context/        Autenticación (Context API)
├── hooks/          Hooks personalizados
├── pages/          Una página por ruta
├── utils/          Funciones de apoyo
├── store.ts        Redux Toolkit: slices, selectores y persistencia
├── types.ts        Esquemas Zod y tipos TypeScript
├── App.tsx         Definición de rutas
├── main.tsx        Punto de entrada y providers
└── index.css       Estilos globales
```

### Componentes (`src/components`)

- **Navbar**: barra superior con logo y menú de cuenta (o botón de iniciar sesión).
- **MenuCuenta**: menú desplegable con avatar, perfil y cerrar sesión. Se cierra con clic afuera o con la tecla Escape.
- **Logo**: logotipo en SVG.
- **Layout**: estructura del panel con menú lateral (`NavLink`) y `Outlet` para las páginas internas.
- **Cabecera**: título y descripción de cada página.
- **Metrica**: tarjeta de indicador con número animado.
- **RutaProtegida**: redirige a `/login` si no hay sesión iniciada.
- **EntityPage\<T>**: componente **genérico** que arma cabecera, formulario validado y tabla. Lo usan Clientes, Oportunidades, Cotizaciones y Seguimientos, así que el código no se repite.

### Hooks (`src/hooks` y `src/context`)

- **useNumeroAnimado**: hace que un número "cuente" hasta su valor final. Respeta `prefers-reduced-motion`.
- **useAuth**: hook para leer la sesión desde el contexto; lanza un error si se usa fuera del `AuthProvider`.
- **useAppDispatch / useAppSelector** (en `store.ts`): hooks de Redux ya tipados.
- Se usan además `useForm` (React Hook Form), `useState`, `useEffect`, `useRef`, `useMemo`, `useNavigate` y `useLocation`.

### Contexto (`src/context`)

- **AuthContext / AuthProvider**: manejan inicio y cierre de sesión. La sesión se guarda en `localStorage` y hay un usuario de demostración.

### Páginas (`src/pages`)

| Ruta | Página | Qué hace |
| --- | --- | --- |
| `/login` | LoginPage | Inicio de sesión |
| `/` | DashboardPage | Métricas, embudo por etapa y próximos seguimientos |
| `/clientes` | ClientesPage | Alta de clientes potenciales con canal de origen y búsqueda |
| `/oportunidades` | OportunidadesPage | Oportunidades con valor y etapa, filtros por etapa y búsqueda |
| `/cotizaciones` | CotizacionesPage | Cotizaciones por oportunidad y control de estado |
| `/seguimientos` | SeguimientosPage | Tareas con fecha límite, marcadas como hechas o pendientes |
| `/perfil` | PerfilPage | Datos de la cuenta |

### Estado global (`src/store.ts`)

- Un **slice CRUD genérico** (`crud<T>`) creado con `createSlice` y `PayloadAction`, que genera las acciones `add`, `update` y `remove` para cada entidad.
- Cuatro slices: `leads`, `opportunities`, `quotes` y `tasks`.
- **Persistencia**: el estado se guarda en `localStorage` en cada cambio y se carga al abrir la app.
- **Selectores con estado derivado** (`selectMetrics`): calcula oportunidades abiertas, valor en negociación, ventas ganadas, perdidas, tareas pendientes y cotizaciones sin respuesta.

### Tipos y validaciones (`src/types.ts`)

Los esquemas de **Zod** definen las validaciones de los formularios, y de ellos se infieren los tipos de TypeScript (`Lead`, `Opportunity`, `Quote`, `Task`). Así hay una sola fuente de verdad para datos y validación.

### Utilidades (`src/utils`)

- **formato.ts**: formato de quetzales, normalización de texto (sin tildes ni mayúsculas), color por etapa o estado e iniciales del avatar.

## Funcionalidades

- Registro de clientes potenciales desde cualquier canal: teléfono, redes sociales, correo o WhatsApp.
- Oportunidades con etapas: nuevo, calificado, propuesta, negociación, ganada y perdida. La etapa se cambia desde la tabla.
- Cotizaciones con estado: enviada, aceptada, rechazada o sin respuesta.
- Seguimientos ordenados por fecha, con filtro de pendientes y hechas.
- Dashboard con indicadores y embudo de ventas.
- Validación de formularios con mensajes de error.
- Datos y sesión guardados en el navegador.

## Cómo ejecutarlo

Requisitos: Node.js 18 o superior.

```bash
npm install
npm run dev
```

Luego abre la dirección que muestra la terminal (normalmente `http://localhost:5173`).

> En PowerShell de Windows, si aparece un error de scripts deshabilitados, usa `npm.cmd install` y `npm.cmd run dev`.

**Usuario de demostración:** `admin@salesflow.com` / `123456`

Para generar la versión de producción: `npm run build`.

## Autora

Nicole Saballos
