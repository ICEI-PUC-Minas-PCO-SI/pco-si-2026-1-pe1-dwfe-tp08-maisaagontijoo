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
