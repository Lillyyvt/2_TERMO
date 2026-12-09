// Aula 05 — Criar funções pequenas
// Objetivo: Receber parâmetros e devolver resultados.

// 1. Execute com 3, 0, -1 e 1.5. Marque parâmetro, argumento e retorno.
// 2. Crie mostrarMaterial(item), exibindo as três propriedades. Chame com dois objetos diferentes.
// 3. Crie buscarIndice(lista, id): percorra a lista; retorne i ao encontrar; retorne -1 depois do laço. Faça junto
// com o professor.
// Agora tente: Procure um id existente e o id 99. Explique por que return -1 dentro do laço poderia
// interromper a busca cedo demais.
// Para concluir: Cada aluno mostra uma chamada e explica o valor retornado.
// Explique com suas palavras: qual dado entrou, o que o programa fez e qual resultado saiu?

// Ponto de partida:
// function quantidadeValida(valor) {
// return Number.isInteger(valor) && valor >= 0;
// }
// console.log(quantidadeValida(3));

const fs = require("node:fs") 
const path = require("node:path");
const arquivo = path.join(__dirname, "materiais.json");

const texto = fs.readFileSync(arquivo, "utf8")
const recuperados = JSON.parse(texto);
console.log(recuperados[0].nome);
console.log(`Quantidade: ${recuperados[0].quantidade}`) 

try {
    JSON.parse('[{"id":1, "nome": "Mouse}]')
 } catch (erro){
        console.log("JSON invalido: falta de virgula entre id e nome.")
    }
