let peso = Number(prompt("Digite seu peso (kg):"));
let altura = Number(prompt("digite sua altura (m)"));
let imc = peso / (altura * altura);
let classificacao = "";
if (imc < 18.5) {
    classificacao = "Abaixo do peso";
} else if (imc >= 18.5 && imc <= 24.9) {
    classificacao = "Peso normal";
} else if (imc >= 25 && imc <= 29.9) {
    classificacao = "Sobrepeso";
} else {
    classificacao = "obesidade";
}

alert("Seu IMC é: " + imc.toFixed(2));
alert("Classificacao: " + classificacao);