let quantidade, contpar = 0, contimpar = 0, numeros;
quantidade= parseInt(prompt(" Quantos numeros"))
for( let i = 0; i < quantidade; i++){
    numeros = parseInt(prompt("Digite um numero"))
    if (numeros %  2 == 0){
        contpar++;
    }
    else
        contimpar++;
}
    alert(`${contpar} pares foram digitados\n${contimpar} impares foram digitados`)