const numeros = []
var tamanho = parseInt(prompt("Digite a quantidade"))
function inserir(){
    for(let i = 0; i < tamanho; i++)
        numeros[i] = parseInt(prompt("Digite os números"))
}
function mostrar(){
        for(let i = 0; i < tamanho; i++){
        document.writeln(numeros[i] + ",")
        }
    } 
inserir();mostrar()
    