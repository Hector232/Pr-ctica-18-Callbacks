import { Persona } from "./Persona.js";

export default class Estudiante extends Persona{

    constructor(){
        super();
        this.carrera = ""
    }

    estudiar(){
        return`${this.nombre} esta estudiando ${this.carrera}`
    }

    #calcularPromedio(){

        return 9;

    }

    verPromedio(){
        return `promedio: ${this.#calcularPromedio()}`
    }

}