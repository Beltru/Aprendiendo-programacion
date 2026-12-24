import test from "node:test"
import assert from "node:assert/strict"
import { agregarTarea, listarTareas, eliminarTarea, completarTarea, editarTarea, filtrarNoHecha, listarPendientes , ordenarPorFecha, listarVencidas, listarPorPrioridad, armarAviso, estaVencida } from "../../../Asistente/logica.js"

test ("agregarTarea suma una tarea a la lista", () => {
    const lista = []
    const mensaje = agregarTarea (lista, "Tarea agregada")
    assert.equal(lista.length, 1)
    assert.equal(mensaje, "Se agrego una nueva tarea")
});

test ("lista vacia avisa", () => {
    const lista = []
    const mensaje = listarTareas (lista)
    assert.equal(mensaje, "No hay tareas para mostrar")
})

test ("eliminar tarea borra la tarea indicada", () => {    
   const lista = []
   const tarea1 = agregarTarea (lista, "Tarea 1")
   const tarea2 = agregarTarea (lista, "Tarea 2")
   const mensaje = eliminarTarea (lista, 1)
   assert.equal(lista.length, 1)
    assert.equal(mensaje, "Se elimino la tarea")
    assert.equal (lista[0].texto, "Tarea 2")
     })

     test ("completar tarea marca la tarea indicada como hecha", () => {
        const lista = []
        const tarea1 = agregarTarea (lista, "Tarea 1")
        const tarea2 = agregarTarea (lista, "Tarea 2")
        const mensaje = completarTarea (lista, 1)
        assert.equal(mensaje, "Se completo la tarea")
        assert.equal(lista[0].hecha, true)
    })

    test ("número invalido de tarea a completar", () => {
     const lista = []
     const tarea1 = agregarTarea (lista, "Tarea 1")
     const tarea2 = agregarTarea (lista, "Tarea 2")
     const mensaje = completarTarea (lista, 3)
     assert.equal(mensaje, "El número de tarea ingresado no es válido")    
    })

test ("Escribe las tareas en el formato correcto", () => {
const lista = []
const tarea1 = agregarTarea (lista, "Tarea 1")
const tarea2 = agregarTarea (lista, "Tarea 2")
const mensaje = listarTareas (lista)
assert.equal(mensaje, " 1. Tarea 1 (Sin fecha) [ ]\n 2. Tarea 2 (Sin fecha) [ ]")     

})

test ("Escribe las tareas en el formato correcto cuando hay tareas hechas", () => {
    const lista = []
    const tarea1 = agregarTarea (lista, "Tarea 1")
    const tarea2 = agregarTarea (lista, "Tarea 2")
    completarTarea (lista, 1)
    const mensaje = listarTareas (lista)
    assert.equal(mensaje, " 1. Tarea 1 (Sin fecha) [✓]\n 2. Tarea 2 (Sin fecha) [ ]")     
})

test ("No se puede agregar una tarea vacía", () => {
    const lista = []
    const mensaje = agregarTarea (lista, "")
    assert.equal(mensaje, "No se puede agregar una tarea vacía")
    assert.equal(lista.length, 0)
})

test ("Fechas", () => {
    const lista = []
    agregarTarea (lista, "Tarea 1", "2026-12-01")
    assert.equal(lista[0].fecha, "2026-12-01")
})

 test ("número invalido de tarea a editar", () => {
     const lista = []
     const tarea1 = agregarTarea (lista, "Tarea 1")
     const tarea2 = agregarTarea (lista, "Tarea 2")
     const mensaje = editarTarea (lista, 3, "Tarea editada")
     assert.equal(mensaje, "El número de tarea ingresado no es válido")    
    })

test ("Si dice editar cambia el texto", () => {
        const lista = []
        const tarea1 = agregarTarea (lista, "Tarea 1")
        const tarea2 = agregarTarea (lista, "Tarea 2")
        const mensaje = editarTarea (lista, 1, "Tarea editada")
        assert.equal(mensaje, "Se edito la tarea")
        assert.equal(lista[0].texto, "Tarea editada")
    })

    test ("Filtrar no hecha solo devuelve las pendientes", () => {
        const lista = []
        const tarea1 = agregarTarea (lista, "Tarea 1")
        const tarea2 = agregarTarea (lista, "Tarea 2")
        const mensaje = completarTarea (lista, 1)
        const pendientes = filtrarNoHecha (lista)
        assert.equal(pendientes.length, 1)
        assert.equal(pendientes[0].texto, "Tarea 2")
    })

    test ("Listar pendientes solo muestra las tareas no hechas", () => {
        const lista = []
        const tarea1 = agregarTarea (lista, "Tarea 1")
        const tarea2 = agregarTarea (lista, "Tarea 2")
        const mensaje = completarTarea (lista, 1)
        const pendientes = listarPendientes (lista)
        assert.equal(pendientes, " 2. Tarea 2 (Sin fecha) [ ]")
    })

    test ("ordenarPorFecha poner primero los sin fecha", () => {
        const lista = []
        const tarea1 = agregarTarea (lista, "Lejana", "2026-12-10")
        const tarea2 = agregarTarea (lista, "Sin fecha")
        const mensaje = agregarTarea (lista, "Cercana", "2026-12-01")
        ordenarPorFecha(lista)

        assert.equal(lista[0].texto, "Sin fecha")
        assert.equal(lista[1].texto, "Cercana")
        assert.equal(lista[2].texto, "Lejana")
    })

  test ("Listar vencidas solo muestra las tareas vencidas", () => {
        const lista = []
        const tarea1 = agregarTarea (lista, "Vencida", "2026-11-20")
        const tarea2 = agregarTarea (lista, "Futura", "2026-12-20")
        const pendientes = listarVencidas (lista, "2026-12-01")
        assert.equal(pendientes, " 1. Vencida (2026-11-20) [ ]")
    })

    test ("agregarTarea guarda la prioridad", () => {
    const lista = []
    agregarTarea (lista, "Tarea 1", "2026-12-01", "alta")
    assert.equal(lista[0].prioridad, "alta")
})

test ("Listar prioridad muestra las tareas por prioridad", () => {
        const lista = []
        const tarea1 = agregarTarea (lista, "Urgente", "2026-12-05", "alta")
        const tarea2 = agregarTarea (lista, "Tranquila", "2026-12-05", "baja")
        const pendientes = listarPorPrioridad (lista, "alta")
        assert.equal(pendientes, " 1. Urgente (2026-12-05) [ ] Prioridad: alta")
    })

    test ("armarAviso devuelve el aviso correcto", () => {
        const lista = []
        const tarea1 = agregarTarea (lista, "Vencida", "2026-11-20")
        const tarea2 = agregarTarea (lista, "Futura", "2026-12-20")
        const aviso = armarAviso (lista, "2026-12-01")
        assert.equal(aviso, "Aviso: Tienes 1 tareas vencidas y 0 tareas para hoy")
    })

    test ("armarAviso no devuelve nada si no hay tareas vencidas para hoy", () => {
        const lista = []
        const tarea1 = agregarTarea (lista, "Vencida", "Sin fecha")
        const aviso = armarAviso (lista, "2026-12-01")
        assert.equal(aviso, "No hay tareas vencidas para hoy")
    })

    test ("agregarTarea con fecha vacua la guarda como undefined", () => {
        const lista = []
        agregarTarea (lista, "Tarea 1", "")
        assert.equal(lista[0].fecha, undefined)
    })

    test ("estaVencida distinga vencida de futura", () => {
        const lista = []
        agregarTarea (lista, "Vencida", "2026-11-20")
        const tarea2 = agregarTarea (lista, "Futura", "2026-12-20")
        assert.equal(estaVencida(lista[0], "2026-12-01"), true)
        assert.equal(estaVencida(lista[1], "2026-12-01"), false)
    })
