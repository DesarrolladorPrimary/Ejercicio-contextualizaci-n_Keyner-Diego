/*Manipulación de Arreglos
a. Cree un arreglo llamado verduras con al menos 4 elementos.
b. Realice las siguientes operaciones y muestre el resultado en consola después
de cada una:
push() // agregar un nuevo elemento al final
pop() // eliminar el último elemento
unshift() // agregar un nuevo elemento al inicio
shift() // eliminar el primer elemento
c. Finalmente, muestre cuántos elementos contiene el arreglo usando length.*/

export const verduras = [" Tomate ", " Ajo ", " Zanahoria ", " Perejil "]

verduras.push(" Arracacha ");
console.log(`1. Se agrego arracacha al array.  ${verduras}`);

verduras.pop();
console.log(`2. Se elimino del array Arracha que estaba en la ultima posicion. ${verduras}`);

verduras.unshift("Apio");
console.log(`3. Se agrego al principio del array el apio. ${verduras}`);


verduras.shift();
console.log(`4. Se elimino el primero elemento del array. ${verduras}`);


console.log(`La cantidad de elementos en el array ${verduras} son: ${verduras.length}`);






