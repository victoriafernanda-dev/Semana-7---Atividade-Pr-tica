let nome = prompt("Digite seu nome:");

function lerNumero(msg) {
  let valor = Number(prompt(msg));

  while (isNaN(valor)) {
    valor = Number(prompt("Valor invalido! " + msg));
  }

  return valor;
}

let renda = lerNumero("Digite sua renda mensal:");
let qtd = lerNumero("Digite a quantidade de despesas que deseja informar? (1 a 5)");

if (qtd < 1) qtd = 1;
if (qtd > 5) qtd = 5;

let totalDespesas = 0;

for (let i = 1; i <= qtd; i++) {
  let despesa = lerNumero("Digite o valor da despesa " + i + ": ");
  totalDespesas += despesa;
}

let mensagem = "";
let sobra = renda - totalDespesas;

if (totalDespesas > renda) {
  mensagem = "Atencao: você gastou mais do que ganhou.";
} else if (sobra >= renda * 0.3) {
  mensagem = "Otimo: boa margem de sobra.";
} else {
  mensagem = "Ok: da para melhorar a sobra.";
}

let resultado =
  "Nome: " + nome + "\n" +
  "Renda: " + renda.toFixed(2) + "\n" +
  "Despesas: " + totalDespesas.toFixed(2) + "\n" +
  "Sobra: " + sobra.toFixed(2) + "\n" +
  mensagem;

alert(resultado);

console.log("=== Resultado ===");
console.log("Nome:", nome);
console.log("Renda:", renda.toFixed(2));
console.log("Despesas:", totalDespesas.toFixed(2));
console.log("Sobra:", sobra.toFixed(2));
console.log("Classificacao:", mensagem);
