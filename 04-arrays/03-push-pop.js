const frutas = ~["maça", "banana", "uva"];

frutas.push("morango");
console.log("Apos push", frutas);

frutas.push("kiwi");
console.log("Apos push", frutas);

const frutasRemovida = frutas.pop();
console.log("Removida: ", frutasRemovida);
console.log("apos pop", frutas);