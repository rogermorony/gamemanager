const jogosIniciais = [
    {
        id: 1,
        nome: "Tibia",
        anoLancamento: 1997,
        desenvolvedora: "CipSoft",
        idPlataforma: 1,
        idCategoria: 1,
        status: "Ativo"
    },
    {
        id: 2,
        nome: "Counter-Strike 2",
        anoLancamento: 2023,
        desenvolvedora: "Valve",
        idPlataforma: 1,
        idCategoria: 2,
        status: "Ativo"
    },
    {
        id: 3,
        nome: "Grand Theft Auto V",
        anoLancamento: 2013,
        desenvolvedora: "Rockstar Games",
        idPlataforma: 2,
        idCategoria: 3,
        status: "Ativo"
    }
];

const plataformasIniciais = [
    {
        id: 1,
        nome: "PC",
        fabricante: "Diversos",
        tipo: "Computador",
        status: "Ativa"
    },
    {
        id: 2,
        nome: "PlayStation 5",
        fabricante: "Sony",
        tipo: "Console",
        status: "Ativa"
    },
    {
        id: 3,
        nome: "Xbox Series X",
        fabricante: "Microsoft",
        tipo: "Console",
        status: "Ativa"
    }
];

const categoriasIniciais = [
    {
        id: 1,
        nome: "MMORPG",
        descricao: "Jogo de interpretação de personagens online com grande quantidade de jogadores."
    },
    {
        id: 2,
        nome: "FPS",
        descricao: "Jogo de tiro apresentado na perspectiva de primeira pessoa."
    },
    {
        id: 3,
        nome: "Ação e Aventura",
        descricao: "Jogo que combina exploração, missões, ação e elementos narrativos."
    }
];

function iniciarDados() {
    if (!localStorage.getItem("jogos")) {
        localStorage.setItem(
            "jogos",
            JSON.stringify(jogosIniciais)
        );
    }

    if (!localStorage.getItem("plataformas")) {
        localStorage.setItem(
            "plataformas",
            JSON.stringify(plataformasIniciais)
        );
    }

    if (!localStorage.getItem("categorias")) {
        localStorage.setItem(
            "categorias",
            JSON.stringify(categoriasIniciais)
        );
    }
}

function atualizarDashboard() {
    const jogos = JSON.parse(
        localStorage.getItem("jogos")
    ) || [];

    const plataformas = JSON.parse(
        localStorage.getItem("plataformas")
    ) || [];

    const categorias = JSON.parse(
        localStorage.getItem("categorias")
    ) || [];

    document.getElementById("quantidadeJogos").textContent =
        jogos.length;

    document.getElementById("quantidadePlataformas").textContent =
        plataformas.length;

    document.getElementById("quantidadeCategorias").textContent =
        categorias.length;
}

iniciarDados();
atualizarDashboard();