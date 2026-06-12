const prompt = require('prompt-sync')()

let num1 = parseInt(prompt("Digite o primeiro numero : "))
let num2 = parseInt(prompt("Digite o segundo numero : "))
 
let diferenca = num1 - num2

console.log("A diferença entre os numeros é : " + diferenca)