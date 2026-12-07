export const promedio = (...notas) => {
  const suma = notas.reduce((acum, n) => acum + n, 0);
  return suma / notas.length;
};
const estado = (nota, minima = 13) => 
  nota >= minima ? "Aprobado" : "Desaprobado";

export default estado;