// Code Kata 6 (guiada): Extrae texto de un elemento HTML.
// Expresiones regulares, grupos de captura y validación de teléfono.

// HTML de ejemplo: queremos quedarnos solo con el texto "formación técnica".
const html = "<body><h1 class=\"h1 font text\">formación técnica</h1></body>";

// La barra de la etiqueta de cierre hay que escaparla (\/) dentro de la regex.
const expression = new RegExp(/<h1.*class=\"(.*?)\".*?>(.*?)<\/h1>/);
const result = expression.exec(html);

console.log(result);           // Array con los grupos de captura en [1] y [2]
console.log(result[1]);        // h1 font text
console.log(result[2]);        // formación técnica

// Los grupos de captura con nombre se leen desde la propiedad groups.
const expressionNamed = new RegExp(/<h1.*class=\"(.*?)\".*?>(?<texto>.*?)<\/h1>/);
const namedResult = expressionNamed.exec(html);
console.log(namedResult.groups.texto); // formación técnica

// Validación de un teléfono español: +34 seguido de tres grupos de 3 dígitos.
// El cuantificador {3} exige exactamente 3 dígitos por grupo (no permite 2 ni 4).
const phone = new RegExp(/^\+34?\s?(\d{3})\s?(\d{3})\s?(\d{3})$/);
const isValid = phone.test("+34 600 123 456");
console.log(isValid); // true

// Con un grupo de 2 dígitos la validación falla.
console.log(phone.test("+34 65 123 456")); // false
