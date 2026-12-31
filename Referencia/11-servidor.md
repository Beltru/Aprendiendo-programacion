# Un servidor mínimo con Node (Clase 13)

## 1. Qué es

Un programa que **queda vivo** esperando pedidos. Cada vez que alguien abre su dirección
(en el navegador, por ejemplo), Node ejecuta una función y le manda una respuesta.

Es lo contrario de `asistente.js`, que corre y termina: el servidor no termina hasta que lo
cortás con `Ctrl + C` en la terminal.

## 2. La forma

    import http from "node:http"

    const servidor = http.createServer((pedido, respuesta) => {
      respuesta.end("Hola mundo")
    })

    servidor.listen(3000)

- `http` viene con Node, como `fs`.
- `createServer` recibe una función. Esa función **se ejecuta una vez por cada pedido**.
- `respuesta.end(texto)` manda el texto y termina esa respuesta.
- `listen(3000)` lo deja escuchando en el **puerto** 3000.

Para verlo: corré el archivo con `node`, y en el navegador abrí

    http://localhost:3000

`localhost` = "esta misma compu". El número después de `:` es el puerto.

## 3. Un aviso en la terminal al arrancar

`listen` puede recibir una función que se ejecuta cuando el servidor ya está escuchando:

    servidor.listen(3000, () => {
      console.log("Escuchando en http://localhost:3000")
    })

## 4. Si cambiás el código

El servidor que está corriendo **no se entera** de los cambios: tiene la versión vieja en
memoria. Cortalo con `Ctrl + C` y volvé a correrlo.

## 5. Acentos y ñ

Para que el navegador muestre bien los acentos, antes del `end`:

    respuesta.setHeader("Content-Type", "text/plain; charset=utf-8")
