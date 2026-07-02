
function obtenerDatos() {

    return new Promise((resolve, reject) => {

        setTimeout(() => {


            let exito = true;
            if (exito) {
                resolve("Datos obtenidos correctamente")
            } else {
                reject("Ocurrio un error al obtener los datos")
            }

        }, 2000)

    })

}

obtenerDatos()
    .then((resultado) =>{
        console.log("then: ", resultado)
    })
    .catch((error) =>{
        console.info("catch: ", error)
    })
    .finally(() =>{
        console.log("Finalizo la ejecucion")
    })

async function main() {

    try{
    let respuesta = await obtenerDatos();

    console.log(respuesta)

    }catch(error){
        console.log(error)
    }
}

main();