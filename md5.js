const crypto = require("crypto");
const textoOriginal = "Criptografia é fascinante.";
const hash = crypto.createHash("md5").update(textoOriginal).digest("hex");
console.log(`O hash MD5 para "${textoOriginal}" é: ${hash}`);