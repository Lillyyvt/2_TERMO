// Aula 06 — Ler e gravar JSON
// Objetivo: Distinguir array na memória de texto no disco.
// Ponto de partida:
// const fs = require("node:fs");
// const path = require("node:path");
// const arquivo = path.join(__dirname, "materiais.json");
// const materiais = [{ id: 1, nome: "Mouse", quantidade: 4 }];
// fs.writeFileSync(arquivo, JSON.stringify(materiais, null, 2));
// const texto = fs.readFileSync(arquivo, "utf8");
// const recuperados = JSON.parse(texto);
// console.log(recuperados[0].nome);
// 1. Antes de executar, crie uma pasta exclusiva aula06. Execute o exemplo e abra materiais.json.
// 2. Identifique quem transforma array em texto e quem transforma texto em array. Observe aspas duplas no
// JSON.
// 3. Na demonstração seguinte, remova a gravação inicial e deixe apenas a leitura; altere o arquivo para
// quantidade 8 e leia novamente. Isso evita reiniciar o arquivo em toda execução.
// Agora tente: Em uma cópia do arquivo, remova uma vírgula e observe o erro de parse. Restaure a cópia
// correta.
// Para concluir: Mostre o arquivo e o valor lido em uma segunda execução.
// Explique com suas palavras: qual dado entrou, o que o programa fez e qual resultado saiu?


// Ponto de partida:
// const fs = require("node:fs");
// const path = require("node:path");
// const arquivo = path.join(__dirname, "materiais.json");
// const materiais = [{ id: 1, nome: "Mouse", quantidade: 4 }];
// fs.writeFileSync(arquivo, JSON.stringify(materiais, null, 2));
// const texto = fs.readFileSync(arquivo, "utf8");
// const recuperados = JSON.parse(texto);
// console.log(recuperados[0].nome);

const input = require ("prompt-sync")({sigint: true});
const produtos = [
    {id: 10, nome: "Agua", quantidade: 10},
    {id: 20, nome: "Suco", quantidade: 5}
]

function buscarIndice(produtos, id) {
    for (let i=0; i<produtos.leigth; i++){
        if(produtos[i].id === id) {

        }
    }
    return -1;
}

function cadastrarProdutos(id, nome, quantidade) {
    if (!Number.isInteger(id) || id <= 0){
        console.log("O ID deve ser um número inteiro positivo.");
    }
    if (buscarIndice(produtos, id) !== -1){
        console.log("ID já cadastrado");
        return;
    }
    const produto = {
        id: id,
        nome: nome,
        quantidade: quantidade
    };
    produtos.push(produto);
}

function listaProdutos(){
    for (let i = 0; i<produtos.length; i++) {
        console.log("ID:", produtos[i].id, "-", produtos[i].nome, "-Quantidade:", produtos[i].quantidade);
    }
}

const id = Number(input("ID do produto: "));
const nome = input("Nome do produto: ");
const quantidade = Number(input("Quantidade: "));
cadastrarProdutos(id, nome, quantidade);
listaProdutos();

// Set-Executionpolicy Unrestricted serve para habilitar o scripts
