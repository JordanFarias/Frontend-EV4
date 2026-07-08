# 🐾 Gestión de Adopción de Perros

Aplicación web SPA desarrollada con **React + Vite + Tailwind CSS** para administrar la información de perros disponibles para adopción en un refugio especializado en razas grandes.

Evaluación Sumativa 4 — Programación Front End — INACAP.

## Tecnologías

- React 19 + Vite
- Tailwind CSS 4
- React Hooks (`useState`, `useEffect`)
- Persistencia de datos con `localStorage`

## Funcionalidades

- Registro de perros mediante formulario validado
- Edición y eliminación de registros
- Listado con búsqueda por nombre o raza
- Paginación (5 registros por página)
- Alerta visual cuando el estado de salud es "En tratamiento"
- Persistencia automática en localStorage (los datos se mantienen al recargar)
- Interfaz responsiva

## Instalación y ejecución

```bash
npm install
npm run dev
```

La aplicación quedará disponible en `http://localhost:5173`.

## Estructura del proyecto

```
src/
├── components/
│   ├── DogForm.jsx       # Formulario de registro/edición con validaciones
│   ├── DogCard.jsx       # Tarjeta individual de cada perro
│   ├── DogList.jsx       # Listado de perros paginados
│   ├── SearchBar.jsx     # Barra de búsqueda
│   └── Pagination.jsx    # Control de paginación
├── hooks/
│   └── useLocalStorage.js # Hook para persistencia en localStorage
├── constants.js          # Constantes y valores por defecto
└── App.jsx                # Componente principal
```
