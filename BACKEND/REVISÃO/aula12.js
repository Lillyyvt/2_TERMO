// Aula 12 — Investigar erros
// Objetivo: Diagnosticar pelo resultado e proteger os dados.
// Ponto de partida:
// // Analise estes erros separadamente em uma cópia:
// // A: salvar([]) no início de toda execução
// // B: materiais.push(...) sem salvar(materiais)
// // C: splice(indice, 1) sem verificar indice === -1
// // D: comparar id numérico com texto usando ===
// 1. Associe cada erro a um sintoma: dados somem; dados não sobrevivem; último registro excluído; busca
// falha.
// 2. Corrija A e B. Execute duas vezes para comprovar a persistência.
// 3. Corrija C e D. Teste id inexistente e a conversão com Number no adaptador. O professor fornece a
// proteção de erro de arquivo do modelo.
// Agora tente: Em cópia, coloque JSON inválido e execute. A aplicação deve avisar e encerrar sem
// sobrescrever o arquivo.
// Para concluir: Entregue duas correções com explicação de causa e efeito.
// Explique com suas palavras: qual dado entrou, o que o programa fez e qual resultado saiu?