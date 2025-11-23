/*Construcción y Lectura de Objetos
En pareja, elijan un elemento compartido en su entorno (puede ser: computador
del aula, una libreta, una prenda, una herramienta, etc.).
a. Construyan un objeto en JavaScript con al menos 4 propiedades que lo
describan.
b. Muestren en consola cada una de sus propiedades de forma individual.
c. Escriban una reflexión compartida:
i. ¿Por qué un objeto representa mejor a ese elemento que un arreglo?*/


const computador = {
    "CPU": "Intel",
    "Marca": "DELL",
    "tipo": "Todo en uno",
    "color": "negro"
}


for (const [clave, valor] of Object.entries(computador)) {
    console.log(`${clave}: ${valor}`);
}






