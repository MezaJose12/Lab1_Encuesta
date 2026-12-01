# Encuesta de la clase · Laboratorio 1

Interfaz de la Encuesta de la clase hecha con React y Vite: registro, preguntas y administración, construida con componentes, props y children. Todavía no tiene estado, así que los formularios se ven pero no guardan nada.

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
