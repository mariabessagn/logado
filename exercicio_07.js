let valor = parseInt(prompt("Digite um valor que queria sacar"))
let notas = 0
while(valor >=10){
    valor = valor - 10
    notas++;
}
alert( notas + " notas de 10 a serem entreguem ")