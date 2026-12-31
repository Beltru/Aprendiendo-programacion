import http from 'node:http';
import { listarTareas } from './logica.js';
import { cargarTareas } from './almacenamiento.js';

const server = http.createServer((pedido, respuesta) => {
    const archivoTareas = "Asistente/tareas.json";
    const tareas = cargarTareas(archivoTareas);
 
    respuesta.setHeader("Content-Type", "text/plain; charset=utf-8")
    respuesta.end(listarTareas(tareas));
});
server.listen(3000);