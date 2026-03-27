var numeros = [2,8,9,4,6,3,5,7,1]
alert("Números embaralhados: " + numeros)
let aux
for(let i = 0; i < numeros.length; i++){
    for( let n = 0; n < numeros .length -1; n++){
        if(numeros[n] > numeros[n + 1]){
            aux = numeros[n]
            numeros[n] = numeros [n+1]
            numeros [n+1] = aux
        }
    }
}
alert("Números ordenados: " + numeros)