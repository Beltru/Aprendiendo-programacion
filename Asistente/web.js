import {
  listarTareas,
  agregarTarea,
  completarTarea,
  eliminarTarea,
  renglon,
  estaVencida, 
} from "./logica.js";

const divlista = document.querySelector("#lista");
const input = document.querySelector("#tarea");
const inputFecha = document.querySelector("#fecha");
const botonAgregar = document.querySelector("#agregar");
const botonTodas = document.querySelector("#todas");
const botonVencidas = document.querySelector("#vencidas");

let filtro = "todas"; // Valor inicial del filtro

function cargarDesdeNavegador() {
  const listaGuardada = localStorage.getItem("lista");
  if (listaGuardada === null) {
    return [];
  } else {
    return JSON.parse(listaGuardada);
  }
}

const lista = cargarDesdeNavegador();

function guardarEnNavegador() {
  localStorage.setItem("lista", JSON.stringify(lista));
}

function dibujar() {
  divlista.innerHTML = "";
 const hoy = new Date().toLocaleDateString("sv-SE");

  lista.forEach((t, i) =>
     {
      if (filtro === "vencidas" && estaVencida(t, hoy) === false) {
  return;
}
    const div = document.createElement("div");
    div.className =
      "text-white p-2 border-b border-gray-700 flex justify-between items-center";
    div.textContent = renglon(t, i);
    divlista.appendChild(div);

    const botonEliminar = document.createElement("button");
    botonEliminar.className =
      "bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded ml-2";
    botonEliminar.textContent = "Eliminar";
    div.appendChild(botonEliminar);

    botonEliminar.addEventListener("click", () => {
      const indice = i;
      const mensaje = eliminarTarea(lista, indice + 1);
      guardarEnNavegador();
      dibujar();
      alert(mensaje);
    });

    const botonCompletar = document.createElement("button");
    botonCompletar.className =
      "bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded ml-2";
    botonCompletar.textContent = "Completar";
    div.appendChild(botonCompletar);

    botonCompletar.addEventListener("click", () => {
      const indice = i;
      const mensaje = completarTarea(lista, indice + 1);
      guardarEnNavegador();
      dibujar();
      alert(mensaje);
    });
  });
}

dibujar();

botonAgregar.addEventListener("click", () => {
  const texto = input.value;
  const mensaje = agregarTarea(lista, texto, inputFecha.value);
  guardarEnNavegador();
  dibujar();
  input.value = "";
  alert(mensaje);
});

botonVencidas.addEventListener("click", () => {
  filtro = "vencidas";
  dibujar();
});

botonTodas.addEventListener("click", () => {
  filtro = "todas";
  dibujar();
});

