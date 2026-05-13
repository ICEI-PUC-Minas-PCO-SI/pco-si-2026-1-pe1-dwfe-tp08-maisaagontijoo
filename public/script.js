// -----------------------------------------------------------------------------------------
// B.1. Definição dos dados (JSON)
// -----------------------------------------------------------------------------------------

const catalogo = [
    {
        id: 1,
        titulo: "Stranger Things",
        tipo: "serie",
        ano: 2016,
        generos: ["ficção", "terror"],
        nota: 9.2,
        assistido: true
    },
    {
        id: 2,
        titulo: "Gray's Anatomy",
        tipo: "serie",
        ano: 2005,
        generos: ["drama"],
        nota: 10,
        assistido: true
    },
    {
        id: 3,
        titulo: "Yellowjackets",
        tipo: "serie",
        ano: 2021,
        generos: ["drama", "mistério"],
        nota: 9.6,
        assistido: true
    },
    {
        id: 4,
        titulo: "Harry Potter e a Pedra Filosofal",
        tipo: "filme",
        ano: 2001,
        generos: ["fantasia", "aventura"],
        nota: 9.2,
        assistido: false
    },
    {
        id: 5,
        titulo: "Harry Potter e o Cálice de Fogo",
        tipo: "filme",
        ano: 2005,
        generos: ["fantasia"],
        nota: 9.6,
        assistido: false
    },
    {
        id: 6,
        titulo: "Frozen",
        tipo: "filme",
        ano: 2013,
        generos: ["animação", "aventura"],
        nota: 9.0,
        assistido: true
    }
]


// -----------------------------------------------------------------------------------------
// B.2. Acesso e leitura dos dados
// -----------------------------------------------------------------------------------------

console.log(catalogo);

console.log("Primeiro título: ", catalogo[0].titulo);

console.log("Ano do último: ", catalogo[5].ano);

if (catalogo[2].generos[1]){
    console.log("Segundo gênero do terceiro: ", catalogo[2].generos[1]);
} else {
    console.log("O terceiro item não possui segundo gênero");
}


// -----------------------------------------------------------------------------------------
// B.3. Iterações com iterators (tarefas)
// -----------------------------------------------------------------------------------------

// A) Listagem com forEach
catalogo.forEach(item => {
  console.log(`- [${item.tipo}] ${item.titulo} (${item.ano})`);
});

// B) Transformação com map
const titulosEmCaixaAlta = catalogo.map(item => (item.titulo).toUpperCase());

console.log(`Títulos em maiúsculos : `, titulosEmCaixaAlta);

// C) Seleção com filter
const naoAssistidos = catalogo.filter(item => (item.assistido) === false);

console.log(`Quantidade não assistidos : `, naoAssistidos.length);

// D) Busca com find
const itemNotaAlta = catalogo.find(item => item.nota >= 9);

if (itemNotaAlta) {
    console.log(`Primeiro item com nota >= 9 : ${itemNotaAlta.titulo} (${itemNotaAlta.nota})`);
} else {
    console.log("Nenhum item com nota >= 9 encontrado");
}

// E) Agregação com reduce
const mediaGeral = catalogo.reduce((acc, item) => acc + item.nota, 0) / catalogo.length;

const assistidos = catalogo.filter(item => item.assistido === true);
const mediaAssistidos = assistidos.reduce((acc, item) => acc + item.nota, 0) / assistidos.length;

console.log(`Média geral das notas : ${mediaGeral.toFixed(2)}`);
console.log(`Média das notas dos assistidos : ${mediaAssistidos.toFixed(2)}`);

// F) Checagens com some e every
const temAnterior2000 = catalogo.some(item => item.ano < 2000);
const todosTemGenero = catalogo.every(item => item.generos.length >= 1);

console.log(`Existe algum item com ano < 2000 : ${temAnterior2000}`);
console.log(`Todos os itens tem pelo menos 1 gênero : ${todosTemGenero}`);


// -----------------------------------------------------------------------------------------
// B.4. Saída na tela (DOM simples)
// -----------------------------------------------------------------------------------------

const totalItens = catalogo.length;
const totalFilmes = catalogo.filter(item => item.tipo === "filme").length;
const totalSeries = catalogo.filter(item => item.tipo === "serie").length;
const totalNaoAssistidos = naoAssistidos.length;

const ranking = [...catalogo].sort((a, b) => b.nota - a.nota).slice(0, 3);

const output = document.getElementById("output");

output.innerHTML = `
    <h2>Resumo do Catálogo</h2>
    <p><strong>Total de itens:</strong> ${totalItens}</p>
    <p><strong>Filmes:</strong> ${totalFilmes} | <strong>Séries:</strong> ${totalSeries}</p>
    <p><strong>Não assistidos:</strong> ${totalNaoAssistidos}</p>
    <p><strong>Média geral de notas:</strong> ${mediaGeral.toFixed(2)}</p>
    <h3>Top 3</h3>
    <ol>
        ${ranking.map(item => `<li>${item.titulo} - Nota: ${item.nota}</li>`).join("")}
    </ol>
`;