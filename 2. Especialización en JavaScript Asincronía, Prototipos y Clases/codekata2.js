// Code Kata 2 (guiada): Juega con los operadores avanzados.
// Suma, resta, multiplicación, división, módulo, incrementos, exponentes y concatenación.

let number1 = 18;
let number2 = 33;

// Suma: podemos usar una variable resultado o el operador abreviado +=.
let result = number1 + number2;
console.log(result); // 51

number1 += number2;
console.log(number1); // 51

// Resta: el orden de los operandos cambia el resultado.
result = number1 - number2;
console.log(result);  // 18 (51 - 33)
result = number2 - number1;
console.log(result);

// Multiplicación con * y división con /.
console.log(number1 * number2);
console.log(number2 / number1);

// Módulo: nos dice el resto de la división; sirve para detectar pares/impares.
result = 18 % 2;
console.log(result); // 0
if (result === 0) {
    console.log("Es par");
} else if (result !== 0) {
    console.log("Es impar");
}

result = 17 % 2;
console.log(result); // 1 -> Es impar

// Incrementos y decrementos: delante cambia antes de usar el valor, detrás después.
let count = 0;
console.log(count++); // 0 (primero imprime, después incrementa)
console.log(count);   // 1
console.log(++count); // 2 (primero incrementa, después imprime)
console.log(--count); // 1

// Exponentes con dos asteriscos (**).
const exponen = 2;
const numberSample = 7;
console.log(numberSample ** exponen); // 49
console.log(numberSample ** 3);       // 343
console.log(2 ** 2);                  // 4

// Concatenación de texto: cualquier valor se convierte en cadena.
let myText = "un texto cualquiera";
myText = myText + " con un final cualquiera";
console.log(myText);
console.log(myText + " " + 1 + 2 + 3 + 4);
