// Code Kata 3 (guiada): Condicionales avanzados.
// Practicamos switch, operador ternario y operador in.

// Bloque switch: cada case necesita su break o la ejecución "cae" al siguiente.
let myFruit = "watermelon";
switch (myFruit) {
    case "orange":
    case "lemon":
        console.log("Es un cítrico");
        break;
    case "banana":
        console.log("Es tropical");
        break;
    case "watermelon":
        console.log("Es una fruta grande");
        break;
}

// Operador ternario: muy útil para asignar un valor según una condición.
const fruit = "lemon";
const availableFruits = new Set(["lemon", "banana", "watermelon"]);
const isAvailable = availableFruits.has(fruit) ? "available" : "not available";
console.log(isAvailable); // available

// Operador in: comprueba si una clave existe en un objeto...
const myFavoriteFruit = "orange";
const myAvailableFruits = {
    watermelon: "big fruit",
    banana: "tropical",
    lemon: "citrus"
};
console.log(myFavoriteFruit in myAvailableFruits); // false
console.log("lemon" in myAvailableFruits);         // true

// ...y en un array comprueba ÍNDICES, no valores.
const fruits = ["Lemon", "Orange", "Banana"];
console.log(0 in fruits); // true
console.log(3 in fruits); // false
console.log("Lemon" in fruits); // false
