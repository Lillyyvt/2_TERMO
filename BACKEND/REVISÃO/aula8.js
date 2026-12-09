// Aula 08 — Cadastrar registros — C
// Objetivo: Validar, acrescentar e persistir um novo objeto.
// Ponto de partida:
// function cadastrar(id, nome, quantidade) {
// const materiais = ler();
// // 1. validar os dados
// // 2. recusar id repetido
// // 3. acrescentar o objeto
// // 4. salvar o array inteiro
// }
// 1. Complete com o professor: id inteiro positivo; nome após trim não vazio; quantidade inteira não negativa.
// 2. Use buscarIndice antes do push. Se o id já existir, informe e retorne sem gravar.
// 3. Cadastre id 3, Cabo, 6. Feche a execução e liste em uma nova execução. Teste id 3 novamente.
// Agora tente: Teste nome só com espaços e quantidade -2. Verifique que nada foi acrescentado.
// Para concluir: Mostre o cadastro persistido e duas recusas sem mudança no arquivo.
// Explique com suas palavras: qual dado entrou, o que o programa fez e qual resultado saiu?

// Ponto de partida:
// function cadastrar(id, nome, quantidade) {
// const materiais = ler();
// // 1. validar os dados
// // 2. recusar id repetido
// // 3. acrescentar o objeto
// // 4. salvar o array inteiro
// }

const input = require("prompt-sync")({sigint: true});
const fs = require("node:fs");
const arquivo = __dirname + "/produtos.json";


if(!fs.existsSync(arquivo)){
    fs.writeFileSync(arquivo, "[]", "utf8");
}


let produtos;
try {
    const texto = fs.readFileSync(arquivo, "utf8");
    produtos = JSON.parse(texto);
    if (!Array.isArray(produtos)) {
        throw new Error("o arquivo precisa conter um array.")
    }
} catch(erro) {
    console.log("nao foi possivel ler produtos.json. confira o arquivo")
    process.exit(1);
}


function buscarIndice(produtos, id){
    for (let i = 0;  i<produtos.length; i++){
        if(produtos[i].id === id){
            return i;
        }
    }
    return -1;
}


function cadastrarProduto(id, nome, quantidade){
    if (!Number.isInteger(id) || id <= 0) { // id diferente de 0
        console.log("o ID deve ser um inteiro positivo");
        return;
    }
    if (nome.trim() === ""){
        console.log("preencha o nome.");
        return;
    }
    if(!Number.isInteger(quantidade) || quantidade < 0 ){
        console.log("este id ja foi cadastrado!");
        return;
    }


    const produto = {
        id: id,
        nome: nome.trim(),
        quantidade: quantidade
    };


    produtos.push(produto);


    const textoAtualizado = JSON.stringify(produtos, null, 2 );
    fs.writeFileSync(arquivo, textoAtualizado, "utf8");
    console.log("produto cadastrado e salvo no JSON");
    
}

while (true){
    console.log("\n CADASTRO DE PRODUTO");
    const id  = Number(input("ID: (0 para sair)"));
    if (id === 0){
        console.log("cadastro encerrado, Os dados estao salvos em produtos.json");
        break;
    }
    const nome = input("nome: ");
    const quantidade = Number(input("Quantidade: "));
    cadastrarProduto(id, nome, quantidade);
    
}

// trim vai limpar qualquer espaço em branco.
// catch : erro
// try: tente isso
// caso o try não de certo, ele joga para o catch(erro).
// "[]": array
// return -1: ele entende que não é array, retornando o erro(-1).
// i: indice 
// true: premite que a pessoa termine o programa
// __dirname: está na mesma pasta que esta sendo executado a programa.