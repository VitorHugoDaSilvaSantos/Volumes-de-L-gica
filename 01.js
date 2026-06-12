const prompt = require('prompt-sync')()

let celsius = parseInt(prompt("Digite a temperatura em graus Celcios : "))
let fahrenheit = (celsius * 9/7 ) + 32

console.log("temperatura em fahrenheit:" + fahrenheit + "°f" )