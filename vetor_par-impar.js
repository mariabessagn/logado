const vpar = [], vimpar = []
let quantidade = parseInt(prompt("Digite quantos numeros"))
let contpar= 0 , contimpar= 0
for( let i = 0; i < quantidade; i++){
   let  numero = parseInt(prompt("Digite um numero"))
    if (numero %  2 == 0){
        vpar[contpar]= numero
    contpar++
}
else{
    vimpar[contimpar] = numero
    contimpar++
    }
}
document.writeln("Vetor par <br>")
for (let i = 0; i < contpar; i++){
    document.writeln(vpar[i])
}
document.writeln("<br>Vetor impar <br> ")
for (let i = 0; i < contimpar; i ++){
    document.writeln(vimpar[i])
}
