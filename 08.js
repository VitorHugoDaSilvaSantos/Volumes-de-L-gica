const prompt = require('prompt-sync')()

let n1 = parseFloat(prompt("Digite a 1ª nota:"))
let n2 = parseFloat(prompt("Digite a 2ª nota:"))
let n3 = parseFloat(prompt("Digite a 3ª nota:"))
let n4 = parseFloat(prompt("Digite a 4ª nota:"))

let media = (n1 + n2 + n3 + n4) / 4

if (media > 7) {
    console.log("Média: " + media.toFixed(2) + "\nAluno aprovado!")
} else {
    let exame = parseFloat(prompt("Digite a nota do exame:"))
}
    let novaMedia = (media + exame) / 2

    if (novaMedia > 5) {
        console.log("Nova média: " + novaMedia.toFixed(2) + "\nAluno aprovado em exame!")
    } else {
        console.log("Nova média: " + novaMedia.toFixed(2) + "\nAluno reprovado!")
    }