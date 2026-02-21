console.log("=== EXERCICIO DE FILTER ===");

let numeros = [1,2,3,4,5,6];

console.log("Array original: ", numeros);

let pares = numeros.filter(function(numeros){
    return numeros%2===0;
});

console.log("Numeros pares:", pares);

let maiorQueTres = numeros.filter(numero => numero>3);
console.log("Numeros maiores do que 3: ", maiorQueTres);
