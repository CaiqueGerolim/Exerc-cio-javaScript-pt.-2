console.log("=== EXEMPLO DE ARRAY ===");

let frutas = ["Maçã", "Banana", "Uva", "Laranja"];
console.log("Lista de frutas: ", frutas);
//Indices:
//"Maçã" -> Posição 0
//"Banana" -> Posição 1
//"Uva" -> Posição 2
//"Laranja" -> Posição 3

console.log("Primeira fruta: ", frutas[0]);
console.log("Segunda fruta: ", frutas[1]);

//Alterando valor de um elemento no Array
frutas[1] = "Morango";

//Adicinando elemento
frutas.push("Abacaxi");

//Remove um elemento no Array
frutas.pop();

//Percorrer Array com FOR
for(let i=0; i<frutas.length; i++){
    console.log("Fruta: ", frutas[i]);
    
}

//Percorrer Array com forEach
frutas.forEach(function(fruta){
    console.log("Fruta: ", fruta);
    
});