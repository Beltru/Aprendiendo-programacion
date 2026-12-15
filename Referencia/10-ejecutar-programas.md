# Ejecutar otros programas, y contar con `filter` (Clase 11)

## 1. Contar los que cumplen algo: `filter` + `length`

`filter` devuelve una lista; `length` te dice cuántos tiene:

    const numeros = [3, 12, 7, 20]
    const cantidadGrandes = numeros.filter((n) => n > 10).length     // 2

## 2. Ejecutar otro programa desde Node: `execSync`

Viene con Node, como `fs`. Se importa así:

    import { execSync } from "node:child_process"

Y se usa pasándole **el comando como texto**, el mismo que escribirías en la terminal:

    execSync("notepad")                  // abre el Bloc de notas
    execSync(`echo ${algunTexto}`)       // el comando puede armarse con un template

`execSync` **espera** a que el otro programa termine antes de seguir con la línea
siguiente. ("Sync" = sincrónico: de a una cosa por vez.)

## 3. El programa `msg` de Windows

Muestra una ventanita con un mensaje en tu pantalla:

    msg * "Hola, esto es una prueba"

- `*` = "a todos los usuarios conectados en esta compu" (o sea, vos).
- El mensaje va **entre comillas dobles** si tiene espacios.

Probalo primero en la terminal, solo, antes de usarlo desde Node.

## 4. Texto vacío como "no hay nada"

    const aviso = ""
    aviso === ""        // true
    aviso.length        // 0

Un `if` que pregunta si un texto **no** está vacío:

    if (texto !== "") { ... }
