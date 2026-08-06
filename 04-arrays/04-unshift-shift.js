const frutas = ["Banana", "Uva"];

frutas.unshift("Maçã");
console.log("Após unshift: ", frutas);

const frutaRemovida = frutas.shift();
console.log("Removida: ", frutaRemovida);
console.log("Após shift: ", frutas);