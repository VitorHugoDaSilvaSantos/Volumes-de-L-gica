const prompt = require('prompt-sync')()

let A = prompt("Digite o valor A :")
let B = prompt("Digite o valor B :")

console.log("Antes da troca :")
console.log("A = " + A)
console.log("B =" + B)

let temp = A
A = B 
B = temp

console.log("Depois da troca :")
console.log("A = " + A)
console.log("B = " + B)