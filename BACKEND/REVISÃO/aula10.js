// Aula 10 — Excluir registros — D
// Objetivo: Remover uma posição somente após encontrar o id.
// Ponto de partida:
// function excluir(id) {
// const materiais = ler();
// const indice = buscarIndice(materiais, id);
// if (indice === -1) return console.log("Não encontrado");
// materiais.splice(indice, 1);
// salvar(materiais);
// }
// 1. Desenhe o array antes e depois da exclusão do id 1. Observe a mudança das posições.
// 2. Execute, feche e liste. Confirme que os ids restantes não foram renumerados.
// 3. Tente excluir id 99. Explique o perigo de executar splice(-1, 1).
// Agora tente: Exclua o último registro de uma base de teste e liste. A resposta deve indicar lista vazia.
// Para concluir: Mostre a exclusão persistida e a tentativa inexistente sem efeito.
// Explique com suas palavras: qual dado entrou, o que o programa fez e qual resultado saiu?