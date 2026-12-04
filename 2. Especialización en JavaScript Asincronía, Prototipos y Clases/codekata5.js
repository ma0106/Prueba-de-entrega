// Code Kata 5 (guiada): La bola del bingo y el azar con generadores.
// Mini-juego: CPU y jugador reciben dos bolas aleatorias entre 1 y 90.

// Una función generadora se declara con function* y cede valores con yield.
function* extractNumber(intents) {
    for (let i = 0; i < intents; i++) {
        yield Math.floor(Math.random() * 90) + 1;
    }
}

let cpu = 0;
let player = 0;

// Tiradas de la CPU: dos llamadas manuales al generador.
const cpuGenerator = extractNumber(2);
cpu += cpuGenerator.next().value;
cpu += cpuGenerator.next().value;

// Tiradas del jugador.
const playerGenerator = extractNumber(2);
player += playerGenerator.next().value;
player += playerGenerator.next().value;

console.log("CPU: " + cpu);
console.log("Player: " + player);

// Quien sume más puntos gana.
console.log(cpu > player ? "CPU win" : "Player win");
