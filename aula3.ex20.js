var n1= prompt ("Digite um numero");
var n2= prompt ("Digite outro numero");

function comparar (n1, n2) {
if (n1<n2){
    alert ( n1 + "é menor que" + n2);
}else if (n1>n2) {
    alert (n1 + "é maior que" + n2);
} else {
    alert (n1 + "e" + n2 + "são iguais");
}
}

comparar (n1,n2);