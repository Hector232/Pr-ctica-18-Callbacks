
function temporizador(callback) {

    setTimeout(() => {
        callback()
    }, 3000)

}

temporizador(() => {

    console.log("Exito")

})

function operaciones(numero1, numero2, callback) {

    operador = callback();

    switch (operador) {
        case "suma":
            console.log(numero1 + numero2);
            break
        case "resta":
            console.log(numero1 - numero2);
            break
        case "division":
            console.log(numero1 / numero2);
            break
        default:
            return "Operador no válido";
    }

}

operaciones(1, 1, () => {

    console.log("suma")
    return "suma"

})


function cortarIngredientes(ingredientes, callback) {

    setTimeout(() => {
        console.log("Cortando Ingredientes: ", ingredientes);
        callback();
    }, 2000)

}

function cocinar(accion, callback) {

    setTimeout(() => {
        console.log("Cocinando Ingredientes: ", accion);
        callback();
    }, 3000)

}

function servirPlato(plato) {

    console.log("Listo, tu plato esta servido");

}

function prepararReceta(plato, callback) {
    console.log("Preparando la receta: ", plato);
    cortarIngredientes("vegetales", () => {
        cocinar("saltear", () => {
            cortarIngredientes("Pollo", () => {
                cocinar("freir", () => {
                    cocinar("Mezclar todo", () => {
                        servirPlato(plato);
                        callback();
                    })
                })
            })
        })
    })
}

prepararReceta("pollo al wok", () => {

    console.log("Receta completada")

})

