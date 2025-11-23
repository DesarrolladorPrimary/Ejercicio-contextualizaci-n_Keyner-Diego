/*Arreglo de Objetos (Integración)
a. Construyan un arreglo llamado inventario que contenga al menos 3 objetos,
cada uno representando un elemento diferente (por ejemplo, cuadernos,
teclados, audífonos, etc.).
b. Cada objeto debe tener mínimo 3 propiedades.
c. Recorra el arreglo usando for...of e imprima una propiedad específica de cada
objeto, por ejemplo, su nombre o su uso principal.*/


const inventario = [
    {
        nombre: "Teclado Mecánico",
        marca: "Logitech",
        precio: 89000,
        stock: 15
    },
    {
        nombre: "Audífonos Inalámbricos",
        marca: "Sony",
        precio: 149000,
        stock: 8
    },
    {
        nombre: "Mouse Gamer",
        marca: "Razer",
        precio: 59999,
        stock: 20
    }
];

console.log("=== INVENTARIO DE PRODUCTOS ===\n");

for (const producto of inventario) {
    console.log(`Producto: ${producto.nombre}`);
    console.log(`  Marca: ${producto.marca}`);
    console.log(`  Precio: $${producto.precio} COP`);
    console.log(`  Stock disponible: ${producto.stock} unidades`);
    console.log(""); 
}

console.log("--- Resumen: Solo nombres ---");
for (const producto of inventario) {
    console.log(`• ${producto.nombre}`);
}