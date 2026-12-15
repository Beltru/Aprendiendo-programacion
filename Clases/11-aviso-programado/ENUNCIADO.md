# Clase 11 — Que te avise solo

**Leé `EXPLICACION.md` antes de empezar.** Sintaxis nueva en
`Referencia/10-ejecutar-programas.md`.

**Red de seguridad:** después de cada paso, `node --test` en verde. Pegá la salida.

---

### Paso 11.A — La lógica: `armarAviso(tareas, hoy)`

Una función en `logica.js` que devuelve un texto:

| Situación | Devuelve |
|---|---|
| Hay vencidas o que vencen hoy | `"Tenés 2 vencidas y 1 que vence hoy"` (con los números que correspondan) |
| No hay ninguna de las dos | `""` (texto vacío: no hay nada que avisar) |

Solo cuentan las **no hechas**. "Vencida" = fecha menor que `hoy` (como en `listarVencidas`).
"Vence hoy" = fecha igual a `hoy`.

**Listo cuando:** tiene **dos tests**, con un `hoy` inventado: uno con tareas para avisar
y otro sin nada (que devuelva `""`).

### Paso 11.B — La cáscara: `Asistente/aviso.js`

Un archivo nuevo que:

1. Importa lo que necesita de `logica.js` y de `almacenamiento.js`.
2. Carga las tareas.
3. Averigua `hoy`.
4. Llama a `armarAviso` e imprime el resultado.

**Listo cuando:** `node Asistente/aviso.js` imprime el aviso con tus tareas reales.

### Paso 11.C — La ventanita

En `aviso.js`, en vez de (o además de) imprimir: si el aviso **no** está vacío, ejecutá
el programa `msg` para mostrarlo en una ventana.

**Listo cuando:** al correr `node Asistente/aviso.js` aparece la ventana con el aviso. Y
si no hay nada que avisar, no aparece nada.

### Paso 11.D — La trampa de la ruta

Antes de programar la tarea, probá esto: parate en **otra carpeta** (por ejemplo
`cd Asistente`) y corré `node aviso.js`. ¿Qué pasa? ¿Por qué?

**Listo cuando:** me explicás qué pasó y por qué, y entendés por qué la tarea programada
tiene que "pararse" en el repo antes de correr.

### Paso 11.E — La tarea programada

Te paso el comando de Windows (`schtasks`) para crear la tarea. Lo corrés, lo probás con
`schtasks /run`, y ves la ventana aparecer sin haber corrido `node` vos.

**Listo cuando:** la ventana aparece lanzada por Windows.

---

## Preguntas de cierre (concretas)

1. Mientras la tarea no corre, ¿cuánta memoria usa tu asistente? ¿Por qué?
2. Si mañana a las 9 la compu está apagada, ¿te avisa? ¿Qué haría falta para que sí?
3. ¿Por qué `armarAviso` recibe `hoy` en vez de averiguarlo ella?
4. ¿Qué pasaba al correr `aviso.js` desde otra carpeta, y por qué?
