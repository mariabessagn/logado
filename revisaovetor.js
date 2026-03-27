const numeros = []
var tamanho = parseInt(prompt("Digite a quantidade"))
for(let i = 0; i<tamanho; i++){
    numeros[i] = parseInt(prompt("Digite os números"))
}
for(let i = 0; i<tamanho; i++){
    document.writeln(numeros[i] + ",")
}