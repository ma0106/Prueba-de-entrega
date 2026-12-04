// Code Kata 4: Recorre conjuntos de datos e itera sobre ellos.
// for, do-while, for-in, for-of, break y continue.

// for clásico: rellenamos un array con los valores del 1 al 10.
let enumeration = [];
for (let i = 0; i < 10; i++) {
    enumeration[i] = i + 1;
}
console.log(enumeration);

// do-while: el bloque se ejecuta al menos una vez.
let limit = 3;
do {
    limit--;
} while (limit > 0);
console.log("acabou o ciclo", limit); // 0

// for-in: recorre las CLAVES de un objeto.
const fruitsObject = {
    A: "orange",
    B: "lemon",
    C: "grape"
};
for (const element in fruitsObject) {
    console.log(element, fruitsObject[element]); // A orange, B lemon, C grape
}

// for-of: recorre los VALORES de un array (también sirve para un Set).
const fruits = ["orange", "lemon", "grape"];
for (const element of fruits) {
    console.log(element);
}

// También podemos recorrer un array con un for usando los índices.
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// Un Set no tiene índices, pero for-of permite acceder a sus valores.
const fruitsSet = new Set(fruits);
for (const element of fruitsSet) {
    console.log(element);
}

// break: interrumpe el bucle en cuanto encuentre lo que buscamos.
for (let i = 0; i < fruits.length; i++) {
    if (fruits[i] === "lemon") {
        console.log("Encontrado:", fruits[i]);
        break;
    }
    console.log("Iterando:", fruits[i]);
}

// continue: salta a la siguiente iteración sin ejecutar lo que queda después.
const myOptions = new Set(["watermelon", "banana"]);
for (const element of fruits) {
    if (myOptions.has(element)) {
        console.log("Opción preferida encontrada:", element);
        break;
    } else {
        console.log("Descartado:", element);
        continue;
    }
}
