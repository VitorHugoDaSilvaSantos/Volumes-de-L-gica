const prompt = require('prompt-sync')()

let dolar = parseInt(prompt("Digite o valor em dólar : "))
let cotacao = 5.50

let real = dolar * cotacao

console.log("Valor em rais : " + real.toFixed(2))