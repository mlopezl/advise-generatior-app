# Frontend Mentor - Solución de Advice Generator App

[English](./README.md)

Esta es mi solución al reto [Advice Generator App](https://www.frontendmentor.io/challenges/advice-generator-app-QdUG-13db) de Frontend Mentor. Construí una tarjeta adaptable a distintos tamaños de pantalla con React y Tailwind CSS. La aplicación obtiene consejos de Advice Slip API al cargar la página y al hacer clic en el botón del dado.

Los consejos provienen de una API externa, por lo que se necesita conexión a internet para cargar otros nuevos.

---

## Tabla de contenidos

- [Descripción general](#descripción-general)
- [El reto](#el-reto)
- [Diseño](#diseño)
- [Enlaces](#enlaces)
- [Mi proceso](#mi-proceso)
- [Tecnologías utilizadas](#tecnologías-utilizadas)
- [Lo que aprendí](#lo-que-aprendí)

---

## Descripción general

La aplicación muestra el número y el texto de un consejo en una tarjeta centrada. El botón del dado solicita otro consejo. La tarjeta también muestra un mensaje de carga durante la solicitud y un mensaje de error si esta falla.

---

## El reto

Los usuarios deben poder:

- Ver un diseño adaptado a pantallas móviles y de escritorio.
- Ver el estado hover del botón del dado.
- Generar otro consejo al hacer clic en el botón del dado.

---

## Diseño

- Diseño de escritorio

<img src="./design/desktop-design.jpg" alt="Vista previa del diseño de escritorio" width="600">

- Estados interactivos

<img src="./design/active-states.jpg" alt="Vista previa de los estados interactivos" width="400">

- Diseño móvil

<img src="./design/mobile-design.jpg" alt="Vista previa del diseño móvil" width="200">

---

## Enlaces

- Reto: [Advice Generator App en Frontend Mentor](https://www.frontendmentor.io/challenges/advice-generator-app-QdUG-13db)
- URL de la solución: [Repositorio de GitHub](https://github.com/mlopezl/advise-generatior-app)
- URL del sitio publicado: Aún no proporcionada.

---

## Mi proceso

- Construí la tarjeta con componentes de React para el número, el texto, el separador y el botón.
- Utilicé clases de Tailwind CSS para el diseño y su adaptación a distintos tamaños de pantalla.
- Mantuve el consejo actual, el estado de carga y el estado de error en React.
- Separé la solicitud a la API en un módulo para que el componente de la tarjeta se ocupe de la presentación y el estado.
- Configuré Vite para generar el build de GitHub Pages en `docs/` con rutas relativas para los recursos.
- Utilicé Vite para el desarrollo y pnpm para gestionar las dependencias.

---

## Tecnologías utilizadas

- HTML5
- React y React Hooks
- Tailwind CSS
- JavaScript (ES6+)
- Advice Slip API
- Vite
- pnpm
- Diseño adaptable

---

## Lo que aprendí

- Cómo obtener datos de una API externa en una aplicación React.
- Cómo representar la carga y los errores de una solicitud en el estado del componente.
- Cómo separar el código de la API del componente que muestra los datos.
