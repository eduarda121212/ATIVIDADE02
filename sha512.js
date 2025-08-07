const crypto = require("crypto");
const textoOriginal =
  "Blockchain e criptomoedas usam algoritmos de hash robustos.";
const hash = crypto.createHash("sha512").update(textoOriginal).digest("hex");
console.log(`O hash SHA-512 para "${textoOriginal}" é: ${hash}`);