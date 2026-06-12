const prompt = require('prompt-sync')()

let numero = parseInt(prompt("Digite um número interio : "))

if(numero > 0) {
    console.log("Número positivo")
} else if (numero > 0 ) {
    console.log("Número negativo")
} else {
    console.log("Número neutro  (zero)")
}