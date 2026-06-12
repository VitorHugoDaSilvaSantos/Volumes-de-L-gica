const prompt = require('prompt-sync')()

let n1 = parseInt(prompt("Digite o 1º número:"))
let n2 = parseInt(prompt("Digite o 2º número:"))
let n3 = parseInt(prompt("Digite o 3º número:"))
let n4 = parseInt(prompt("Digite o 4º número:"))
let n5 = parseInt(prompt("Digite o 5º número:"))

let maior = n1
let menor = n1

if (n2 > maior) maior = n2
if (n3 > maior) maior = n3
if (n4 > maior) maior = n4
if (n5 > maior) maior = n5

if (n2 < menor) menor = n2
if (n3 < menor) menor = n3
if (n4 < menor) menor = n4
if (n5 < menor) menor = n5

console.log("Maior valor: " + maior + "\nMenor valor: " + menor)