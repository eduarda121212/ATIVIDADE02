const crypto = require("crypto");
const textoOriginal = "Minha senha secreta 123";
const hash = crypto.createHash("sha256").update(textoOriginal).digest("hex");
console.log(`O hash SHA-256 para "${textoOriginal}" é: ${hash}`);