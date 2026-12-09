import {
  agregarTarea,
  completarTarea,
  eliminarTarea,
  listarTareas,
  editarTarea,
  listarPendientes,
  ordenarPorFecha,
  listarVencidas,
  listarPorPrioridad
} from "./logica.js";
import { guardar, cargarTareas } from "./almacenamiento.js";

const agregar = "agregar";
const listar = "listar";
const eliminar = "eliminar";
const completar = "completar";
const editar = "editar";
const pendientes = "pendientes";
const ordenar = "ordenar";
const vencidas = "vencidas";
const prioridad = "prioridad";
const n = Number(process.argv[3]);

const archivoTareas = "Asistente/tareas.json";

const tareas = cargarTareas(archivoTareas);

const comandos = [agregar, listar, eliminar, completar, editar, pendientes, ordenar, vencidas, prioridad];

if (process.argv[2] === agregar) {
  const mensaje = agregarTarea(tareas, process.argv[3], process.argv[4], process.argv[5]);
  guardar(tareas, archivoTareas);

  console.log(mensaje);
} else if (process.argv[2] === listar) {
  const mensaje = listarTareas(tareas);
  console.log(mensaje);
} else if (process.argv[2] === completar) {
  const mensaje = completarTarea(tareas, n);
  guardar(tareas, archivoTareas);

  console.log(mensaje);
} else if (process.argv[2] === eliminar) {
  const mensaje = eliminarTarea(tareas, n);
  guardar(tareas, archivoTareas);

} else if (process.argv[2] === editar) {
  const mensaje = editarTarea(tareas, n, process.argv[4]);
  guardar(tareas, archivoTareas);

} else if (process.argv[2] === pendientes) {
  console.log(listarPendientes(tareas));

} else if (process.argv[2] === ordenar) {
  ordenarPorFecha(tareas);
  guardar(tareas, archivoTareas);
  console.log(listarTareas(tareas));

} else if (process.argv[2] === vencidas) {
  const hoy = new Date().toLocaleDateString("sv-SE")
  console.log(listarVencidas(tareas, hoy));

} else if (process.argv[2] === prioridad) {
  const mensaje = listarPorPrioridad(tareas, process.argv[3]);
  console.log(mensaje);

} else {
  console.log(
    comandos.join(", ") +
      " son los comandos disponibles. Para " +
      completar +
      " o " +
      eliminar +
      " o " + 
      editar +
      " una tarea, debe ingresar el número de la tarea como tercer argumento",
  );
}
