const prompt = require('prompt-sync')()

let fahrenheit = parseFloat(prompt("Digite a temperatura em graus fahrenheit : "))
let celcius = (fahrenheit - 32) * 5/9

console.log("temeratura em Celcius :" + celcius + "°C")