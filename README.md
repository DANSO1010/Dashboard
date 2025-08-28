# Admin Dashboard — Magic Bento (Next 15 + Tailwind + PrimeReact)

Este proyecto incluye **solo la vista** de un dashboard de administración basado en un layout estilo *Magic Bento*, compatible con **React 18**, **Next.js 15**, **TailwindCSS (3.x latest)**, **PrimeReact** y **Node v22**.

> **Nota:** El efecto *Magic Bento* aquí es una implementación propia minimalista con GSAP (tilt/parallax + spotlight). No depende de la librería externa, así nos evitamos problemas de licencias o cambios en APIs.

## Requisitos
- Node.js >= 22
- npm >= 10

## Instalación
```bash
npm install
```

## Desarrollo
```bash
npm run dev
# abre http://localhost:3000
```

## Producción
```bash
npm run build
npm start
```

## Estructura
- `app/` — App Router de Next 15
  - `layout.tsx` — Importa Tailwind y estilos de PrimeReact
  - `page.tsx` — Vista del Dashboard (componente exportado por defecto)
- `components/`
  - `MagicBento.tsx` — Contenedor con spotlight + magnetismo (GSAP)
  - `BentoCard.tsx` — Tarjetas con estilos y encabezados (PrimeIcons opcional)
- `app/globals.css` — Tailwind + estilos base
- `tailwind.config.js` y `postcss.config.js` — Config Tailwind
- `package.json` — Dependencias (Next 15, React 18, PrimeReact, GSAP)

## Personalización rápida
- Cambia la malla/mesh del fondo en `globals.css`.
- Ajusta `auto-rows` del grid en `app/page.tsx` para controlar alturas base.
- Cambia el radio del spotlight (`spotlightRadius`) y color del glow (`glowColor`) en el contenedor `MagicBento`.

## PrimeReact
Ya están importados:
- `primereact/resources/themes/lara-light-blue/theme.css`
- `primereact/resources/primereact.min.css`
- `primeicons/primeicons.css`

Yo no le metí graficos, pero si los piden con PrimeReact le haces la vuelta con chart.js
```bash
npm i chart.js
```
