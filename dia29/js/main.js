
// ---------- NIVEL 1-----------
// 1.1. Mostrar números pares del 1 al 100

console.log("--------- nievl 1----------")
console.log("--- 1.1 :Mostrar números pares del 1 al 100----")
// Creamos una función para mostrar los números pares
function mostrarPares() {

    // Recorremos los números desde el 1 hasta el 100
    for (let i = 1; i <= 100; i++) {

        // Comprobamos si el número es divisible entre 2
        if (i % 2 === 0) {

            // Si es par, lo mostramos en la consola
            console.log(i);

        }
    }
}

// Llamamos a la función para ejecutarla
mostrarPares();

console.log("--- 1.2:cuadrado lleno de 5 * 5 con asteriscos ----")

// ==========================================
// 1.2. Dibujar un cuadrado lleno de 5 x 5
// ==========================================

function dibujarCuadrado() {

    // Primer for: controla las filas
    for (let fila = 1; fila <= 5; fila++) {

        // Creamos una variable vacía para construir cada fila
        let linea = "";

        // Segundo for: controla las columnas
        for (let columna = 1; columna * 5; columna++) {

            // Añadimos un asterisco a la línea
            linea += "* ";

        }

        // Mostramos la fila completa en la consola
        console.log(linea);

    }
}

// Ejecutamos la función
dibujarCuadrado();