# Encuesta de la clase · Laboratorios 1 y 2

Interfaz de la Encuesta de la clase hecha con React y Vite: registro, preguntas y administración, construida con componentes, props y children.

## Laboratorio 2 · Eventos y estado

- **03-08 Eventos:** cada `ChoiceOption` y `TextAnswer` avisa con `onChange`; el botón «Borrar mis respuestas» es un `<button type="button">` con `onClick`.
- **03-09 Estado:** las respuestas se guardan con `useState`. El `Header` muestra «Respondiste N de 3 preguntas» en un párrafo con `aria-live="polite"`. El botón de borrar está deshabilitado si no hay respuestas.
- **03-10 Comunicación:** `answers` vive en `App` como `{ idDePregunta: valor }`. Baja como `checked` y `value`, sube con `onAnswer(questionId, value)` y se reemplaza con spread: `setAnswers((prev) => ({ ...prev, [questionId]: value }))`. El progreso es un dato derivado de `answers`.
- **03-11 Panel reutilizable:** `Panel` recibe solo `title` y `children` y genera el id de su título con `useId`.

## Cómo ejecutarlo

Requiere Node 22 LTS.

```bash
git clone <URL-de-este-repositorio>
cd encuesta
npm install
npm run dev
```

Abre en el navegador la dirección que muestra la terminal (por defecto http://localhost:5173).

## Estructura

```
src/
├── App.jsx
├── main.jsx
├── index.css
├── data/
│   └── questions.js
└── components/
    ├── Header.jsx
    ├── Footer.jsx
    ├── Panel.jsx
    ├── RegisterForm.jsx
    ├── QuestionCard.jsx
    ├── ChoiceOption.jsx
    ├── TextAnswer.jsx
    └── AdminQuestionForm.jsx
```

## Declaración de uso de IA

Usé Claude (Anthropic) como asistente para este laboratorio.

- **Qué pedí:** que revisara la estructura del proyecto creado con Vite y pusiera los estilos para el laboratorio.
- **Laboratorio 2:** le pedí a Claude que me guiara en las secciones 03-08 a 03-11: los manejadores de eventos, el state en `App` con `onAnswer`, los props `checked`/`value` y `Panel` con `useId`. Revisé el código, lo probé en el navegador y tomé yo las capturas de React DevTools.
Aunque se explicaba en el libro como hacer no entendi bien ":(    )"