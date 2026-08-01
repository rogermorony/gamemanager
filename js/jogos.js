let jogos = JSON.parse(
    localStorage.getItem("jogos")
) || [];

let plataformas = JSON.parse(
    localStorage.getItem("plataformas")
) || [];

let categorias = JSON.parse(
    localStorage.getItem("categorias")
) || [];

const modalJogo = new bootstrap.Modal(
    document.getElementById("modalJogo")
);

const formJogo = document.getElementById("formJogo");

function salvarLocalStorage() {
    localStorage.setItem(
        "jogos",
        JSON.stringify(jogos)
    );
}

function buscarNomePlataforma(id) {
    const plataforma = plataformas.find(
        function (item) {
            return item.id === id;
        }
    );

    if (plataforma) {
        return plataforma.nome;
    }

    return "Não encontrada";
}

function buscarNomeCategoria(id) {
    const categoria = categorias.find(
        function (item) {
            return item.id === id;
        }
    );

    if (categoria) {
        return categoria.nome;
    }

    return "Não encontrada";
}

function carregarSelects() {
    const selectPlataforma = document.getElementById(
        "idPlataforma"
    );

    const selectCategoria = document.getElementById(
        "idCategoria"
    );

    selectPlataforma.innerHTML = `
        <option value="">Selecione uma plataforma</option>
    `;

    selectCategoria.innerHTML = `
        <option value="">Selecione uma categoria</option>
    `;

    plataformas.forEach(function (plataforma) {
        const opcao = document.createElement("option");

        opcao.value = plataforma.id;
        opcao.textContent = plataforma.nome;

        selectPlataforma.appendChild(opcao);
    });

    categorias.forEach(function (categoria) {
        const opcao = document.createElement("option");

        opcao.value = categoria.id;
        opcao.textContent = categoria.nome;

        selectCategoria.appendChild(opcao);
    });
}

function listarJogos() {
    const tabela = document.getElementById("tabelaJogos");

    const mensagem = document.getElementById(
        "mensagemSemRegistros"
    );

    tabela.innerHTML = "";

    if (jogos.length === 0) {
        mensagem.classList.remove("d-none");
        return;
    }

    mensagem.classList.add("d-none");

    jogos.forEach(function (jogo) {
        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${jogo.id}</td>
            <td>${jogo.nome}</td>
            <td>${jogo.anoLancamento}</td>
            <td>${jogo.desenvolvedora}</td>
            <td>
                ${buscarNomePlataforma(jogo.idPlataforma)}
            </td>
            <td>
                ${buscarNomeCategoria(jogo.idCategoria)}
            </td>
            <td>
                <span class="badge ${
                    jogo.status === "Ativo"
                        ? "text-bg-success"
                        : "text-bg-secondary"
                }">
                    ${jogo.status}
                </span>
            </td>
            <td>
                <button
                    class="btn btn-sm btn-warning mb-1"
                    onclick="editarJogo(${jogo.id})"
                >
                    Editar
                </button>

                <button
                    class="btn btn-sm btn-danger mb-1"
                    onclick="excluirJogo(${jogo.id})"
                >
                    Excluir
                </button>
            </td>
        `;

        tabela.appendChild(linha);
    });
}

function abrirModalCadastro() {
    if (
        plataformas.length === 0 ||
        categorias.length === 0
    ) {
        alert(
            "Cadastre pelo menos uma plataforma e uma categoria antes de cadastrar um jogo."
        );

        return;
    }

    document.getElementById("tituloModal").textContent =
        "Novo jogo";

    formJogo.reset();

    document.getElementById("jogoId").value = "";
    document.getElementById("status").value = "Ativo";

    carregarSelects();
    modalJogo.show();
}

function editarJogo(id) {
    const jogo = jogos.find(
        function (item) {
            return item.id === id;
        }
    );

    if (!jogo) {
        return;
    }

    document.getElementById("tituloModal").textContent =
        "Editar jogo";

    carregarSelects();

    document.getElementById("jogoId").value =
        jogo.id;

    document.getElementById("nome").value =
        jogo.nome;

    document.getElementById("anoLancamento").value =
        jogo.anoLancamento;

    document.getElementById("desenvolvedora").value =
        jogo.desenvolvedora;

    document.getElementById("idPlataforma").value =
        jogo.idPlataforma;

    document.getElementById("idCategoria").value =
        jogo.idCategoria;

    document.getElementById("status").value =
        jogo.status;

    modalJogo.show();
}

function excluirJogo(id) {
    const confirmarExclusao = confirm(
        "Deseja realmente excluir este jogo?"
    );

    if (!confirmarExclusao) {
        return;
    }

    jogos = jogos.filter(
        function (jogo) {
            return jogo.id !== id;
        }
    );

    salvarLocalStorage();
    listarJogos();
}

formJogo.addEventListener(
    "submit",
    function (event) {
        event.preventDefault();

        const id = Number(
            document.getElementById("jogoId").value
        );

        const nome = document
            .getElementById("nome")
            .value
            .trim();

        const anoLancamento = Number(
            document.getElementById("anoLancamento").value
        );

        const desenvolvedora = document
            .getElementById("desenvolvedora")
            .value
            .trim();

        const idPlataforma = Number(
            document.getElementById("idPlataforma").value
        );

        const idCategoria = Number(
            document.getElementById("idCategoria").value
        );

        const status = document.getElementById("status").value;

        if (id) {
            const jogo = jogos.find(
                function (item) {
                    return item.id === id;
                }
            );

            jogo.nome = nome;
            jogo.anoLancamento = anoLancamento;
            jogo.desenvolvedora = desenvolvedora;
            jogo.idPlataforma = idPlataforma;
            jogo.idCategoria = idCategoria;
            jogo.status = status;
        } else {
            const novoId =
                jogos.length > 0
                    ? Math.max(
                        ...jogos.map(
                            function (jogo) {
                                return jogo.id;
                            }
                        )
                    ) + 1
                    : 1;

            const novoJogo = {
                id: novoId,
                nome: nome,
                anoLancamento: anoLancamento,
                desenvolvedora: desenvolvedora,
                idPlataforma: idPlataforma,
                idCategoria: idCategoria,
                status: status
            };

            jogos.push(novoJogo);
        }

        salvarLocalStorage();
        listarJogos();
        modalJogo.hide();
    }
);

carregarSelects();
listarJogos();