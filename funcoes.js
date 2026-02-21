console.log("==== EXEMPLO DE FUNCAO ===");

function saudacao(){
    console.log("Olá, Mundo!");
    
}

function saudacaoComNome(nome){
    console.log("Olá, ",nome);
    
}

saudacaoComNome("Caique");

function somar(num1, num2){
    return num1+num2;

}

let resultado = somar(10,10);

console.log("Resultado da soma: ", resultado);

//Arrow Function

const multiplicar = (a,b) =>{
    return a*b;
}

console.log("multiplicação: ", multiplicar(4,3));


