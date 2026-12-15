# Revisión — Clase 11 (cerrada)

**Fecha:** 2026-12-14 (sesión 20)
**Estado:** **cerrada.** 11.A a 11.E. **25 tests en verde.** La tarea programada
`AvisoAsistente` corre todos los días a las 09:00.

## Lo que entregó

- **11.A:** `armarAviso(tareas, hoy)` en `logica.js`: `filter(...).length` para contar
  vencidas (`<`) y las que vencen hoy (`===`), y un `if/else` que devuelve el texto.
  **Decidió** que sin nada devuelva `"No hay tareas vencidas para hoy"` (y por lo tanto
  la ventana aparece siempre). Dos tests.
- **11.B:** `Asistente/aviso.js`, tercera cáscara: imports, carga, `hoy`, `armarAviso`.
- **11.C:** `execSync("msg * " + aviso)`. Funciona sin comillas porque `msg` toma todo lo
  que sigue como mensaje.
- **11.D:** vio el `ENOENT` con `Asistente\Asistente\tareas.json` y lo explicó bien: *"la
  ruta se busca desde la carpeta donde estoy parado"*.
- **11.E:** `schtasks /create ... /tr "cmd /c cd /d C:\dev\Aprendiendo-programacion &&
  node Asistente\aviso.js" /sc daily /st 09:00` (comando escrito por Claude). Probada con
  `schtasks /run`: apareció la ventana.

## Lo flojo, y por qué

**1. Pisar código al agregar código.** En 11.A reemplazó la línea de `cantidadVencidas`
con el `if` y metió `cantidadHoy` adentro del `if`. Se resolvió con el esqueleto completo
renglón por renglón. Patrón: cuando se le pide "reemplazá X por Y", a veces reemplaza
otra cosa.

**2. Copió solo la primera parte de la condición** (`t.hecha === false`) en el `filter`:
contaba 3 en vez de 1. La tabla de cuatro tareas de prueba lo mostró.

**3. Sintaxis de terminal escrita como JS:** `msg * aviso` suelto en `aviso.js`, y
`execSync` con otro comando (`listar`). Se le explicó que `execSync` es el puente: el
comando de terminal va adentro, como texto.

**4. "Sin fecha" como valor de fecha** en un test: pasaba de casualidad.

**5. Imports con `../Asistente/`** desde un archivo que está en `Asistente/`: funciona,
pero da la vuelta. Mismo tema de rutas relativas.

**6. Pregunta de cierre 3 (`hoy` por parámetro):** no recordaba el motivo (el test), que
sí había contestado bien en la Clase 9. Hubo que dárselo.

## Lo que salió bien

- Entendió el para qué antes de empezar y lo dijo con sus palabras (nueva regla).
- Su objeción de los recursos fue buena, y la distinción proceso vivo / tarea programada
  le cerró: en el cierre contestó "cero, porque solo se usa cuando corre la tarea".
- La trampa de la ruta la explicó solo y bien.
- Lo de la compu apagada: "debería estar en un servidor y mandármelo por mail". Exacto.
