// Code Kata 7: Extrae información de la web aplicando clases.
// Extraemos la imagen y el título de un HTML con expresiones regulares
// y modelamos el resultado con clases (propiedades privadas y getters).

const inputHTML = `
<html>
    <body>
        <img src="beach.jpg" alt="Playa" />
        <p class="title">vacaciones en la playa</p>
    </body>
</html>`;

// Clase encargada de extraer un valor del HTML usando un patrón regex.
class Extractor {
    #value;

    constructor(html, pattern) {
        this.#value = this.#extract(html, pattern);
    }

    #extract(html, pattern) {
        const capture = pattern.exec(html);
        return capture[1];
    }

    get value() {
        return this.#value;
    }
}

// Clase que modela el producto con los datos extraídos.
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

// Instancias del extractor: el grupo de captura se lee con el getter value.
const image = new Extractor(inputHTML, /<img src="(?<image>.*?)"/);
const title = new Extractor(inputHTML, /<p class="title">(?<texto>.*?)<\/p>/);

console.log(image.value); // beach.jpg
console.log(title.value); // vacaciones en la playa

// Creamos el producto con los valores en bruto (no con los objetos extractor).
const product = new Product(title.value, image.value);
console.log(product);
console.log(product.title, product.image);
