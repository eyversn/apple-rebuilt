<h1 align="center">Apple Rebuilt</h1>

<p align="center">
  Una recreación de apple.com escrita desde cero con React y TypeScript.
</p>

<p align="center">
  <a href="https://eyversgo.github.io/apple-rebuilt/"><b>Demo en vivo</b></a> ·
  <a href="#páginas">Páginas</a> ·
  <a href="#tecnologías">Tecnologías</a> ·
  <a href="#ejecutarlo-en-local">Ejecutarlo en local</a>
</p>

<p align="center">
  <sub><a href="README.md">English</a> · Español · <a href="README-FR.md">Français</a> · <a href="README-ZH.md">中文</a></sub>
</p>

<p align="center">
  <img src="./assets/preview-home.png" alt="Portada" width="900">
</p>

<p align="center">
  <img src="./assets/preview-store.png" alt="Página de Store" width="445">
  <img src="./assets/preview-mac.png" alt="Página de Mac" width="445">
</p>

## Resumen

Cada sección se rehízo a partir de capturas del sitio real: portadas, cuadrículas de productos, navegación por capítulos y carruseles. Las quince páginas comparten un mismo kit de componentes, así que una portada en la página de Mac se comporta igual que una en la de iPhone.

Las secciones aparecen al entrar en pantalla, las cifras se cuentan hacia arriba y las escenas fijas siguen el avance del scroll. Todo funciona con `IntersectionObserver` y propiedades personalizadas de CSS, sin librerías de animación, y se desactiva cuando el visitante tiene activado `prefers-reduced-motion`.

En `/app-store/` hay una copia estática de la web del App Store, enlazada desde Entertainment y el pie de página.

## Páginas

| Página | Ruta |
| :-- | :-- |
| Inicio | `/` |
| Store | `/store` |
| Mac | `/mac` |
| Comprar MacBook Neo | `/mac/buy-macbook-neo` |
| iPad | `/ipad` |
| iPhone | `/iphone` |
| iPhone 17 Pro | `/iphone/iphone-17` |
| Watch | `/watch` |
| Vision | `/vision` |
| AirPods | `/airpods` |
| TV y Casa | `/tv-home` |
| Entretenimiento | `/entertainment` |
| Accesorios | `/accessories` |
| Soporte | `/support` |
| App Store | `/app-store/` |

## Tecnologías

| | |
| :-- | :-- |
| Framework | React 19 |
| Lenguaje | TypeScript 5.9 |
| Compilación | Vite 7 |
| Rutas | React Router 7 |
| Estilos | CSS escrito a mano con Grid, Flexbox y propiedades personalizadas |
| Movimiento | `IntersectionObserver` y avance del scroll |
| Dependencias en ejecución | `react`, `react-dom` y `react-router-dom` |

## Ejecutarlo en local

En Windows, haz doble clic en **`start.bat`**. La primera vez instala las dependencias; después arranca el servidor y abre `http://127.0.0.1:5211/` en el navegador. Necesita [Node.js](https://nodejs.org) 20 o posterior.

En cualquier sistema:

```sh
git clone https://github.com/eyversgo/apple-rebuilt.git
cd apple-rebuilt
npm install
npm run dev
```

| Comando | Qué hace |
| :-- | :-- |
| `npm run dev` | Arranca el servidor de desarrollo. |
| `npm run build` | Revisa los tipos y compila para producción. |
| `npm run preview` | Sirve la compilación de producción. |
| `npm run lint` | Revisa el código con ESLint. |

Cada push a `main` compila el sitio y lo publica en GitHub Pages con `.github/workflows/pages.yml`.

---

<sub>
Proyecto educativo independiente, sin relación con Apple Inc. ni patrocinado por ella. Apple, el logotipo de Apple, Mac, MacBook, iPad, iPhone, Apple Watch, Apple Vision Pro, AirPods, Apple TV y App Store son marcas de Apple Inc., registradas en EE. UU. y otros países. Las imágenes, los vídeos y los textos de los productos pertenecen a sus dueños.
<br><br>
Copyright © 2026 eyversgo. El código se publica con la <a href="LICENSE">licencia MIT</a>.
</sub>
