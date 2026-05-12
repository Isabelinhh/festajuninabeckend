let categorias = [
    { id: 1, nome: 'Doces' },
     { id: 2, nome: 'Bolos' },
];


let produtos = [
    {
        id: 1,
        categoriaId: 1,
        nome: 'Paçoca',
        descricao: 'Doce de amenduim caseiro.',
        preco: 3.00,
        imagem: 'pacoca.webp'
    },
    {
        id: 2,
        categoriaId: 2,
        nome: 'Bolo de Milho',
        descricao: 'Bolo de Milho cremoso a fatia',
        preco: 7.50,
        imagem: 'bolomilho.webp'
    }
];

// ─── Exportação dos dados ─────────────────────────────────────
// Exportamos as duas variáveis num único objeto para que outros
// arquivos (como as rotas) possam importar e usar esses dados.
module.exports = { categorias, produtos };
