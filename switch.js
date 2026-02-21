console.log("=== EXEMPLO DE SWITCH CASE ===");

const prompt = require("prompt-sync")();

let dia = prompt(
    "Digite um número de 1 a 7 para representar um dia da semana:\n"+
    "1 - Domingo\n" +
    "2 - Segunda-Feira\n" +
    "4 - Quarta-Feira\n" +
    "5 -Quinta-Feira\n" +
    "6 -Sexta-Feira\n" +
    "7 -Sábado\n"
);

dia = Number(dia);

switch (dia) {
    case 1:
        console.log("Domingo");
        break;
    case 2:
        console.log("Segunda-Feira");
        break;
    case 3:
        console.log("Terça-Feira");
        break;
    case 4:
        console.log("Quarta-Feira");
        break;
    case 5:
        console.log("Quinta-Feira");
        break;
    case 6:
        console.log("Sexta-Feira");
        break;
    case 7:
        console.log("Sábado");
        break;

        default:
            console.log("Dia Inválido!");
            

}
