// Code Kata 8: Aplica excepciones a la Code Kata de la sección anterior.
// Si la expresión regular no encuentra coincidencias, capturamos la excepción
// para que el script no se detenga.

const inputHTML = `
<html>
    <body>
        <img src="beach.jpg" alt="Playa" />
        <p class="title">vacaciones en la playa</p>
    </body>
</html>`;

class Extractor {
    #value;

    constructor(html, pattern) {
        this.#value = this.#extract(html, pattern);
    }

    #extract(html, pattern) {
        try {
            const capture = pattern.exec(html);
            return capture[1];
        } catch (e) {
            // Sin coincidencias, capture es null y al leer [1] se lanza TypeError.
            return "- not found";
        }
    }

    get value() {
        return this.#value;
    }
}

class Product {
    #title;
    #image;

    constructor(title, image) {
        this.#title = title;
        this.#image = image;
    }

    get title() {
        return this.#title;
    }

    get image() {
        return this.#image;
    }
}

// Probamos con un patrón que falla a propósito (busca "titles" en lugar de "title").
const brokenTitlePattern = /<p class="titles">(?<texto>.*?)<\/p>/;
const imagePattern = /<img src="(?<image>.*?)"/;

let product;
try {
    const image = new Extractor(inputHTML, imagePattern);
    const title = new Extractor(inputHTML, brokenTitlePattern);
    product = new Product(title.value, image.value);
} catch (e) {
    console.log("No se puede obtener la información completa para crear el producto");
}

// product se declara fuera del try: el ámbito de try/catch es de bloque.
console.log(product);
