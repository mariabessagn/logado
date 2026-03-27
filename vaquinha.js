const vaquinha = []
let soma = 0
let pessoas = parseInt(prompt("Quantas pessoas vão participar?"))
for (let i = 0 ; i< pessoas; i++){
    vaquinha[i]= parseFloat(prompt("Valor da contribuição"))
    soma += vaquinha[i]
}
alert(`Vaquinha: R$ ${soma}`)
for(let i = 0 ; i <pessoas; i++){
    document.writeln(vaquinha[i])
}