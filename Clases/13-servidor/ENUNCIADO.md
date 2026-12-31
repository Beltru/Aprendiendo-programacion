# Clase 13 — Tu primer servidor

**Clase corta: dos pasos.** Sintaxis en `Referencia/11-servidor.md`.

## Para qué

Hoy la terminal guarda en `tareas.json` y la web en el navegador: son **dos listas
distintas**. Para que sean una sola, la web tiene que poder pedirle las tareas a algo que
lea `tareas.json`. Ese algo es un **servidor**: un programa que queda vivo en tu compu y
responde cuando el navegador le pide algo.

Esta clase es el primer escalón: un servidor que responde. Las dos clases siguientes lo
conectan con la web.

---

### Paso 13.A — Un servidor que saluda

Creá `Asistente/servidor.js` que responda `"Hola, soy tu asistente"` en el puerto 3000.

**Listo cuando:** corrés `node Asistente/servidor.js`, abrís `http://localhost:3000` en el
navegador y ves el saludo.

### Paso 13.B — Un servidor que muestra tus tareas

Que en vez del saludo responda **la lista de tus tareas**, la misma que muestra `listar`.

**Listo cuando:** recargás `http://localhost:3000` y ves tus tareas de `tareas.json`.

---

## Preguntas de cierre

1. `asistente.js` corre y termina. ¿Y `servidor.js`? ¿Cuándo termina?
2. Agregás una tarea con la terminal mientras el servidor está corriendo, y recargás el
   navegador. ¿Aparece? ¿Por qué?
