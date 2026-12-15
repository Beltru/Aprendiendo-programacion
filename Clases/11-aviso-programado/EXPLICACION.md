# Clase 11, el panorama completo

> El mapa. Leelo antes de los pasos.

---

## 1. Para qué

**Hoy:** si no abrís la terminal y escribís `vencidas`, no te enterás de nada. El
asistente solo responde cuando le hablás.

**Después de esta clase:** todos los días a la hora que elijas, Windows corre tu
asistente solo, y te aparece una ventanita:

    Tenés 1 tarea vencida y 1 que vence hoy.

Es el primer paso del Jarvis que contaste en la sesión 2: *"que me recuerde cosas"*.
Recordar es justamente eso: que te avise sin que se lo pidas.

## 2. Las cuatro piezas

| Pieza | Qué es | Quién la escribe |
|---|---|---|
| **1. La lógica del aviso** | `armarAviso(tareas, hoy)` en `logica.js`: cuenta vencidas y las que vencen hoy, y devuelve el texto. Con test | Vos |
| **2. Una cáscara nueva** | `Asistente/aviso.js`: carga las tareas, averigua `hoy`, llama a `armarAviso` | Vos |
| **3. La ventanita** | Desde `aviso.js`, ejecutar **otro programa** de Windows (`msg`) que muestra el texto | Vos (una línea, con la Referencia) |
| **4. La tarea programada** | Decirle a Windows "corré esto todos los días a las 9" | Un comando de terminal, te lo paso yo |

Fijate que la pieza 2 es **otra cáscara**, como `web.js` fue otra cáscara de la misma
lógica. Ya tenés tres: terminal, web, y ahora aviso. La lógica sigue siendo una sola.

## 3. Lo nuevo de esta clase

**Que tu programa ejecute otro programa.** Hasta ahora, Node hacía todo solo. Para mostrar
una ventana, le vas a pedir a Windows que corra `msg`, un programa que ya viene instalado.
Esto es importante para el futuro: es la misma herramienta con la que algún día tu
asistente va a correr `git` o lanzar agentes de Claude (etapas 9 y 11 del rumbo).

**`filter` + `length` para contar.** Para saber cuántas tareas vencidas hay no hace falta
el renglón: filtrás y preguntás el largo. Acá `filter` por fin sirve tal cual.

## 4. La trampa que vas a encontrar

Tu asistente lee `"Asistente/tareas.json"`. Esa ruta es **relativa**: se busca desde la
carpeta donde estás parado cuando corrés el comando. Vos siempre lo corrés desde la raíz
del repo, y por eso anda.

Windows, cuando lanza una tarea programada, **no la corre desde tu repo**. Pensá qué va a
pasar. Lo vas a ver con tus propios ojos en el paso 11.D, y es la misma idea de los `./` y
`../` de la Clase 5.

## 5. Lo que NO hacemos (todavía)

- **Que te avise con la compu apagada.** Eso necesita un servidor en otro lado. Esta clase
  te avisa cuando la compu está prendida, que alcanza para empezar.
- **Notificaciones lindas** (las de la esquina de Windows). La ventanita de `msg` es fea
  pero simple. Si querés, se mejora después.
