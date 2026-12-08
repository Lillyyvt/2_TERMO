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