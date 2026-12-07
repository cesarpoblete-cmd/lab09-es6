import { curso, estudiantes } from "./datos.js";
import estado, { promedio } from "./calculos.js";

const reporte = ({ nombre, notas }) => {
  const prom = promedio(...notas);
  return `${nombre}: ${prom.toFixed(1)} - ${estado(prom)}`;
};

const nuevo = { ...estudiantes[0], nombre: "Ana María" };
const todos = [...estudiantes, nuevo];

console.log(`Curso: ${curso}`);
document.querySelector("#titulo").textContent = `Curso: ${curso}`;

const lista = document.querySelector("#reportes");

todos.forEach((est) => {
  const texto = reporte(est);
  console.log(texto);
  lista.innerHTML += `<li>${texto}</li>`;
});