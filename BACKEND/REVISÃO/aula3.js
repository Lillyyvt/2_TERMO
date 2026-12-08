// Aula 03 — Percorrer arrays
// Objetivo: Acessar posições e usar for sem ultrapassar o limite.
// 1. Desenhe três caixas com índices 0, 1 e 2. Identifique materiais[1] e materiais.length.
// 2. Execute e faça uma tabela com i, condição e valor exibido em cada volta.
// 3. Adicione "Monitor" com push e execute novamente. Depois troque por um array vazio.
// Agora tente: Corrija um laço escrito com i <= materiais.length. Explique de onde veio undefined.
// Para concluir: Mostre a listagem com quatro nomes e o comportamento do array vazio.
// Explique com suas palavras: qual dado entrou, o que o programa fez e qual resultado saiu?


// Ponto de partida:
// const materiais = ["Mouse", "Teclado", "Cabo"];
// for (let i = 0; i < materiais.length; i++) {
// console.log(i, materiais[i]);
// }

const materiais = ["Mouse", "Teclado", "Cabo"];
console.log (`Posicao 1: ${materiais[1]} `);
console.log (`Tamanho: ${materiais.length}`);

for (let i = 0; i<materiais.length; i++){
    console.log(i+1, materiais[i]);

}

// um array armazena objetos de mesma características.
// ex: array carro: amarelo, azul, verde, vermelho...
// ja uma lista pode armazenar objetos diferentes.
// !!!mas no java script, todo array é uma lista!!!!