let categorias = JSON.parse(
    localStorage.getItem("categorias")
) || [];

const modalCategoria = new bootstrap.Modal(
    document.getElementById("modalCategoria")
);

const formCategoria = document.getElementById(
    "formCategoria"
);

function salvarLocalStorage() {
    localStorage.setItem(
        "categorias",
        JSON.stringify(categorias)
    );
}

function listarCategorias() {
    const tabela = document.getElementById(
        "tabelaCategorias"
    );

    const mensagem = document.getElementById(
        "mensagemSemRegistros"
    );

    tabela.innerHTML = "";

    if (categorias.length === 0) {
        mensagem.classList.remove("d-none");
        return;
    }

    mensagem.classList.add("d-none");

    categorias.forEach(function (categoria) {
        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${categoria.id}</td>
            <td>${categoria.nome}</td>
            <td>${categoria.descricao}</td>
            <td>
                <button
                    class="btn btn-sm btn-warning"
                    onclick="editarCategoria(${categoria.id})"
                >
                    Editar
                </button>

                <button
                    class="btn btn-sm btn-danger"
                    onclick="excluirCategoria(${categoria.id})"
                >
                    Excluir
                </button>
            </td>
        `;

        tabela.appendChild(linha);
    });
}

function abrirModalCadastro() {
    document.getElementById("tituloModal").textContent =
        "Nova categoria";

    formCategoria.reset();

    document.getElementById("categoriaId").value = "";

    modalCategoria.show();
}

function editarCategoria(id) {
    const categoria = categorias.find(
        function (item) {
            return item.id === id;
        }
    );

    if (!categoria) {
        return;
    }

    document.getElementById("tituloModal").textContent =
        "Editar categoria";

    document.getElementById("categoriaId").value =
        categoria.id;

    document.getElementById("nome").value =
        categoria.nome;

    document.getElementById("descricao").value =
        categoria.descricao;

    modalCategoria.show();
}

function excluirCategoria(id) {
    const confirmarExclusao = confirm(
        "Deseja realmente excluir esta categoria?"
    );

    if (!confirmarExclusao) {
        return;
    }

    categorias = categorias.filter(
        function (categoria) {
            return categoria.id !== id;
        }
    );

    salvarLocalStorage();
    listarCategorias();
}

formCategoria.addEventListener(
    "submit",
    function (event) {
        event.preventDefault();

        const id = Number(
            document.getElementById("categoriaId").value
        );

        const nome = document
            .getElementById("nome")
            .value
            .trim();

        const descricao = document
            .getElementById("descricao")
            .value
            .trim();

        if (id) {
            const categoria = categorias.find(
                function (item) {
                    return item.id === id;
                }
            );

            categoria.nome = nome;
            categoria.descricao = descricao;
        } else {
            const novoId =
                categorias.length > 0
                    ? Math.max(
                        ...categorias.map(
                            function (categoria) {
                                return categoria.id;
                            }
                        )
                    ) + 1
                    : 1;

            const novaCategoria = {
                id: novoId,
                nome: nome,
                descricao: descricao
            };

            categorias.push(novaCategoria);
        }

        salvarLocalStorage();
        listarCategorias();
        modalCategoria.hide();
    }
);

listarCategorias();