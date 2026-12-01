// Importar los datos y las funciones
import { curso, todos } from "./datos.js";

import reporte from "./calculos.js";

// Mostrar el nombre del curso
console.log(`Curso: ${curso}`);

// Obtener la lista de reportes
const listaReportes = todos.map(reporte);

// Mostrar los resultados en consola
listaReportes.forEach((resultado) => {
    console.log(resultado);
});

// Mostrar los resultados en la página web
const lista = document.querySelector("#reportes");

listaReportes.forEach((resultado) => {
    const elemento = document.createElement("li");
    elemento.textContent = resultado;
    lista.appendChild(elemento);
});