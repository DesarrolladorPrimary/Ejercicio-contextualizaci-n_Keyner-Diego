import { verduras } from "../scripts/Ej1.js";

/*Recorridos del Arreglo
Con el arreglo resultante de la actividad anterior:
a. Recorra el arreglo utilizando for mostrando posición y valor.
b. Luego, recórrelo utilizando for...of, mostrando únicamente los valores.
c. En pareja, discutan y escriban una conclusión breve:
i. ¿Cuándo es más útil for?
ii. ¿Cuándo es más útil for...of?*/


for (let i = 0; i < verduras.length; i++){
    console.log(`Elemento: ${verduras[i]}, está en la posición: ${i}`);
}

console.log(" ");

for (const element of verduras) {
    console.log(`Elemento del array: ${element}`);
}

console.log("\n=== CONCLUSIÓN ===");
console.log("for: Es más útil cuando necesitas el ÍNDICE/POSICIÓN de cada elemento.");
console.log("  Ejemplo: modificar elementos específicos, recorrer en orden inverso, o saltar elementos.");
console.log("\nfor...of: Es más útil cuando solo necesitas los VALORES de cada elemento.");
console.log("  Ejemplo: mostrar datos, buscar un valor, o procesar cada elemento sin importar su posición.");
console.log("  Es más simple y legible cuando no necesitas el índice.");