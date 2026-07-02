
import Estudiante from "./Estudiante.js";

let estudiante = new Estudiante();
estudiante.nombre = "hector"
estudiante.carrera = "ISW"

console.log(estudiante.saludar());
console.log(estudiante.estudiar());
console.log(estudiante.verPromedio());
