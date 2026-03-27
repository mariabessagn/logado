let lugares = 50
let ingressos = parseInt(prompt("Quantos ingressos ainda restam ?"))
let restantes = lugares - ingressos
if (restantes > 0)
    alert(" Ainda restam " + restantes +  " ingressos " )
else
    alert("Sessão lotada")