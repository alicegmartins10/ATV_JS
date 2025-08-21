var valordeP = document.getElementById("dia").textContent;
console.log(valordeP);

var seletor = document.querySelector('p').textContent;
var todosSeletores = document.querySelectorAll('p').textContent;

alert("Valor de seletor: " + seletor);
alert("Valor de todos seletores " + todosSeletores);

function enviar(){
var nome = document.getElementById("nome").textContent;
var senha= document.getElementById("senha").textContent;
alert("nome: " + nome + " e senha: " + senha);
}
