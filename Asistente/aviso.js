import { armarAviso } from "./logica.js"
import { cargarTareas } from "./almacenamiento.js"
import { execSync } from "node:child_process" 

 const archivoTareas = "Asistente/tareas.json";
 const tareas = cargarTareas(archivoTareas);
 const hoy = new Date().toLocaleDateString("sv-SE")

 const aviso = armarAviso(tareas, hoy)

 console.log(aviso)
 execSync("msg * " + aviso)
