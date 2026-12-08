// Aula 04 — Juntar dados em objetos
// Objetivo: Introduzir objetos explicitamente e formar um array de registros.

// 1. Compare um nome isolado com o registro completo. Circule as propriedades e seus valores.
// 2. Exiba materiais[0].quantidade. Altere a quantidade do segundo item para 5.
// 3. Percorra o array com for e mostre id, nome e quantidade de cada objeto. Não crie três arrays separados.
// Agora tente: Some todas as quantidades em uma variável total iniciada em zero.
// Para concluir: Entregue uma listagem e explique a diferença entre posição do array e id.
// Explique com suas palavras: qual dado entrou, o que o programa fez e qual resultado saiu?


// Ponto de partida:
// const item = { id: 1, nome: "Mouse", quantidade: 4 };
// console.log(item.nome);
// const materiais = [item,
// { id: 2, nome: "Teclado", quantidade: 2 }
// ];

const item = { id: 1, nome: "Mouse", quantidade: 4 };
 console.log(item.nome); // definiu as caracteristicas do objeto
const materiais = [item,
    {id: 2, nome: "Teclado", quantidade: 2}
];
console.log(materiais[0].quantidade);
materiais[1].quantidade = 5;

let total = 0;

for(let i=0; i < materiais.length; i++){
    console.log(materiais[i].id, materiais[i].nome, materiais[i].quantidade);
    total = total + materiais[i].quantidade;
    
}
console.log(`total: ${total}`);

// objeto dentro do colchete, objeto é por categoria

// lista armazena os objetos, todos juntos
// [1, 2, 3, 4 ]
