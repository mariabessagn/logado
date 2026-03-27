do{
var examefinal, contAprovados = 0, contReprovados = 0, contExamefinal = 0;
let notaA = parseFloat(prompt("Digite a primeira nota\n Digite -1 para encerrar"))
let notaB = parseFloat(prompt("Digite a segunda nota\n Digite -1 para encerrar"))
var media = (notaA + notaB)/2
alert(media)
if(media<3){
    contReprovados ++ ;
    alert("Reprovado")
}
else if(media>=3 && media<6){
    contExamefinal++;
    alert("Direito a exame final")
examefinal = parseFloat(prompt("Digite sua nota do exame final"))
media = (examefinal + media)/2
if(media>5)
    alert("Aprovado")
else
    alert("Reprovado")
}
else
    contAprovados ++;
    alert("Aprovado")
}while(notaA!=-1 || notaB!=-1)
    alert(`Alunos Aprovados: ${contAprovados}\n Alunos Reprovados: ${contReprovados}\n Alunos que ficaram de Exame de Final: ${contExamefinal}\n `)