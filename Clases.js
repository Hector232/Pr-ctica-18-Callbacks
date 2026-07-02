class Persona{

    constructor(nombre, edad){
        this.nombre = nombre;
        this.edad = edad;
        this.id = this.#generarID
    }

    saludar(){
        return `Hola, soy ${this.nombre}`
    }

    #generarID(){
        return Math.floor(Math.random()*1000)
    }

}

class Estudiante extends Persona{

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
        return `promedio: ${this.#calcularPromedio}`
    }

}

let estudiante = new Estudiante();
estudiante.nombre = "hector"
estudiante.carrera = "ISW"

console.log(estudiante.saludar);
console.log(estudiante.estudiar);
console.log(estudiante.verPromedio);