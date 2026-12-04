// Code Kata 1 (guiada): Crea variables de tipos no primitivos.
// Practicamos array, set, map, object y date.

// Creamos un array de nombres e imprimimos su contenido.
let nameCollection = ["Armando", "Alejandro", "David", "Alejandra"];
console.log(nameCollection);

// Accedemos a una posición concreta del array mediante su índice (empieza en 0).
console.log(nameCollection[0]); // Armando
console.log(nameCollection[3]); // Alejandra

// Un Set admite valores de cualquier tipo y no tiene índices.
let set1 = new Set([1, 7, true, "hola"]);
console.log(set1); // Set(4) { 1, 7, true, 'hola' }

// Comprobamos si un valor existe con el método has().
console.log(set1.has(true)); // true
console.log(set1.has(76));   // false

// Añadimos elementos con add() (no con la notación de array).
set1.add("adiós");
console.log(set1); // Set(5) { 1, 7, true, 'hola', 'adiós' }

// Un Map guarda parejas clave-valor. Ojo: "1" y 1 son claves distintas.
let mapeo = new Map([
    [1, "Armando"],
    [2, "alumno"]
]);
console.log(mapeo); // Map(2)

// Si la clave coincide se actualiza; si no, se añade una nueva entrada.
mapeo.set(1, "openWebinars");
mapeo.set("1", "openWebinars");
console.log(mapeo); // Map(3)

// Accedemos a los valores con get().
console.log(mapeo.get(2));   // alumno
console.log(mapeo.get(1));   // openWebinars
console.log(mapeo.get("1")); // openWebinars

// Un objeto se inicializa con propiedades y se lee con notación de punto.
let objeto = {
    name: "Armando",
    surname: "Torres"
};
console.log(objeto);            // { name: 'Armando', surname: 'Torres' }
console.log(objeto.name);       // Armando
console.log(objeto.surname);    // Torres
console.log(objeto.surnames);   // undefined (la propiedad no existe, pero no da error)

// Date captura el momento exacto en que se instancia.
let currentDate = new Date();
let secondCurrentDate = new Date();
console.log(currentDate);
console.log(secondCurrentDate);
