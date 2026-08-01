let plataformas = JSON.parse(
    localStorage.getItem("plataformas")
) || [];

const modalPlataforma = new bootstrap.Modal(
    document.getElementById("modalPlataforma")
);

const formPlataforma = document.getElementById(
    "formPlataforma"
);

function salvarLocalStorage() {
    localStorage.setItem(
        "plataformas",
        JSON.stringify(plataformas)
    );
}

function listarPlataformas() {
    const tabela = document.getElementById(
        "tabelaPlataformas"
    );

    const mensagem = document.getElementById(
        "mensagemSemRegistros"
    );

    tabela.innerHTML = "";

    if (plataformas.length === 0) {
        mensagem.classList.remove("d-none");
        return;
    }

    mensagem.classList.add("d-none");

    plataformas.forEach(function (plataforma) {
        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${plataforma.id}</td>
            <td>${plataforma.nome}</td>
            <td>${plataforma.fabricante}</td>
            <td>${plataforma.tipo}</td>
            <td>
                <span class="badge ${
                    plataforma.status === "Ativa"
                        ? "text-bg-success"
                        : "text-bg-secondary"
                }">
                    ${plataforma.status}
                </span>
            </td>
            <td>
                <button
                    class="btn btn-sm btn-warning"
                    onclick="editarPlataforma(${plataforma.id})"
                >
                    Editar
                </button>

                <button
                    class="btn btn-sm btn-danger"
                    onclick="excluirPlataforma(${plataforma.id})"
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
        "Nova plataforma";

    formPlataforma.reset();

    document.getElementById("plataformaId").value = "";
    document.getElementById("status").value = "Ativa";

    modalPlataforma.show();
}

function editarPlataforma(id) {
    const plataforma = plataformas.find(
        function (item) {
            return item.id === id;
        }
    );

    if (!plataforma) {
        return;
    }

    document.getElementById("tituloModal").textContent =
        "Editar plataforma";

    document.getElementById("plataformaId").value =
        plataforma.id;

    document.getElementById("nome").value =
        plataforma.nome;

    document.getElementById("fabricante").value =
        plataforma.fabricante;

    document.getElementById("tipo").value =
        plataforma.tipo;

    document.getElementById("status").value =
        plataforma.status;

    modalPlataforma.show();
}

function excluirPlataforma(id) {
    const confirmarExclusao = confirm(
        "Deseja realmente excluir esta plataforma?"
    );

    if (!confirmarExclusao) {
        return;
    }

    plataformas = plataformas.filter(
        function (plataforma) {
            return plataforma.id !== id;
        }
    );

    salvarLocalStorage();
    listarPlataformas();
}

formPlataforma.addEventListener(
    "submit",
    function (event) {
        event.preventDefault();

        const id = Number(
            document.getElementById("plataformaId").value
        );

        const nome = document
            .getElementById("nome")
            .value
            .trim();

        const fabricante = document
            .getElementById("fabricante")
            .value
            .trim();

        const tipo = document.getElementById("tipo").value;
        const status = document.getElementById("status").value;

        if (id) {
            const plataforma = plataformas.find(
                function (item) {
                    return item.id === id;
                }
            );

            plataforma.nome = nome;
            plataforma.fabricante = fabricante;
            plataforma.tipo = tipo;
            plataforma.status = status;
        } else {
            const novoId =
                plataformas.length > 0
                    ? Math.max(
                        ...plataformas.map(
                            function (plataforma) {
                                return plataforma.id;
                            }
                        )
                    ) + 1
                    : 1;

            const novaPlataforma = {
                id: novoId,
                nome: nome,
                fabricante: fabricante,
                tipo: tipo,
                status: status
            };

            plataformas.push(novaPlataforma);
        }

        salvarLocalStorage();
        listarPlataformas();
        modalPlataforma.hide();
    }
);

listarPlataformas();