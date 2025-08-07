const crypto = require("crypto");
const textoOriginal = "Segurança da informação é uma prioridade.";
const hash = crypto.createHash("sha1").update(textoOriginal).digest("hex");
console.log(`O hash SHA-1 para "${textoOriginal}" é: ${hash}`);