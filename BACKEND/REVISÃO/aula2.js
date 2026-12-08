// Aula 02 — Decidir e validar
// Objetivo: Rever if/else, comparações e condições.

// 1. Teste 4, 0 e -1. Antes de executar, indique qual bloco será executado.
// 2. Acrescente uma condição para impedir nome vazio. Use nome.trim() === "". O professor demonstra trim
// antes.
// 3. Só mostre "Pode cadastrar" se o nome não estiver vazio e a quantidade for válida. Refaça com nome = "
// ".
// Agora tente: Complete a validação para aceitar somente inteiros. O professor fornece
// Number.isInteger(quantidade). Teste 2.5.
// Para concluir: Registre entrada, previsão e resultado para quatro casos.
// Explique com suas palavras: qual dado entrou, o que o programa fez e qual resultado saiu?

function verificar(nome,quantidade) {
    if (nome.trim() !== "" && Number.isInteger (quantidade) && quantidade >=0){
        console.log("Pode cadastrar");
    } else {
        console.log("Dados Inválidos")
    }
}
verificar("Mouse", 4)
verificar("Mouse", 0)
verificar("Mouse", -1)
verificar("", 4)
verificar("   ", 4)
verificar("Mouse", 2.5)

// Ponto de partida:
// const nome = "Mouse";
// const quantidade = 4;
// if (quantidade >= 0) {
// console.log("Quantidade válida");
// } else {
// console.log("Quantidade inválida");
// }