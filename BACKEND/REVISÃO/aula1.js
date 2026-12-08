// Aula 01 — Ler antes de executar
// Objetivo: Retomar variáveis, tipos e operações.

// 1. Sem executar, escreva a saída de cada console.log. Compare sua previsão com o colega.
// 2. Execute com node aula01.cjs. Explique por que aparecem 42 e 6. Troque entrada por "3" e preveja
// novamente.
// 3. Crie preco = 25 e calcule o valor de 4 unidades. Exiba uma frase com nome, quantidade e total.
// Agora tente: Corrija: const saldo = "10"; console.log(saldo + 5); O resultado esperado é 15.
// Para concluir: Entregue o código e uma frase explicando a conversão de texto em número.
// Explique com suas palavras: qual dado entrou, o que o programa fez e qual resultado saiu?

// Ponto de partida:
const nome = "Mouse";
const quantidade = 4;
const preco = 45.00;
const entrada = "3";
const total = quantidade * preco
console.log(nome);
console.log(quantidade + entrada);
console.log(quantidade + Number(entrada));
console.log (`Nome: ${nome} | Quantidade: ${quantidade} | Total R$ ${total}`);