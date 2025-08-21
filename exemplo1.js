function clique (){
    alert("Você clicou no botão");
    document.body.style.backgroundColor="blue";
}

function entrar (){
    alert("Você está dentro da área do quadrado");

}

function clicar (){
    alert("Você clicou em outro botão")
}

function out(){
    alert("olá")
}

function down(){
    alert("alerta!!!")
}

function up(){
    alert("ola mundo")
}

function move(event){
    var x= event.clientX;
    var y= event.clientY;
    document.getElementById ("move").textContent = "A posição x " + x + " A posição y " +y;
}