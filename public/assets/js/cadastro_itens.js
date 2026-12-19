const form = document.getElementById("form-colecao");
const tabela = document.getElementById("tabela-colecoes");
let listaColecoes = [];

async function listarColecoes() {
    const resposta = await fetch("/colecoes");
    listaColecoes = await resposta.json();

    tabela.innerHTML = "";

    listaColecoes.forEach(function (c) {
        tabela.innerHTML += `
            <tr>
                <td>${c.id}</td>
                <td>${c.nome}</td>
                <td>${c.local}</td>
                <td>${c.destaque ? "Sim" : "Não"}</td>
                <td>
                    <button type="button" class="btn btn-sm btn-outline-dark btn-editar" data-id="${c.id}">Editar</button>
                    <button type="button" class="btn btn-sm btn-outline-danger btn-excluir" data-id="${c.id}">Excluir</button>
                </td>
            </tr>
        `;
    });
}

function limparFormulario() {
    form.reset();
    document.getElementById("colecao-id").value = "";
    document.getElementById("btn-salvar").textContent = "Salvar";
}

function preencherFormulario(colecao) {
    document.getElementById("colecao-id").value = colecao.id;
    document.getElementById("nome").value = colecao.nome;
    document.getElementById("local").value = colecao.local;
    document.getElementById("descricao").value = colecao.descricao;
    document.getElementById("conteudo").value = colecao.conteudo;
    document.getElementById("data").value = colecao.data;
    document.getElementById("camera").value = colecao.camera;
    document.getElementById("estilo").value = colecao.estilo;
    document.getElementById("imagem").value = colecao.imagem_principal;
    document.getElementById("destaque").checked = colecao.destaque;
    document.getElementById("btn-salvar").textContent = "Atualizar";
    window.scrollTo({ top: 0, behavior: "smooth" });
}

form.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    const id = document.getElementById("colecao-id").value;

    const dados = {
        nome: document.getElementById("nome").value.trim(),
        descricao: document.getElementById("descricao").value.trim(),
        conteudo: document.getElementById("conteudo").value.trim(),
        local: document.getElementById("local").value.trim(),
        data: document.getElementById("data").value,
        camera: document.getElementById("camera").value.trim(),
        estilo: document.getElementById("estilo").value.trim(),
        destaque: document.getElementById("destaque").checked,
        imagem_principal: document.getElementById("imagem").value.trim()
    };

    if (id) {
        // ALTERAR: PATCH muda só os campos enviados (as fotos continuam)
        await fetch("/colecoes/" + id, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados)
        });
    } else {
        // INSERIR: começa com a foto principal na galeria
        dados.fotos = [{ id: 1, titulo: dados.nome, imagem: dados.imagem_principal }];

        await fetch("/colecoes", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados)
        });
    }

    limparFormulario();
    listarColecoes();
});

document.getElementById("btn-cancelar").addEventListener("click", limparFormulario);

tabela.addEventListener("click", async function (evento) {
    const botaoEditar = evento.target.closest(".btn-editar");
    const botaoExcluir = evento.target.closest(".btn-excluir");

    if (botaoEditar) {
        const colecao = listaColecoes.find(function (c) {
            return c.id === Number(botaoEditar.dataset.id);
        });
        preencherFormulario(colecao);
    }

    if (botaoExcluir) {
        if (!confirm("Excluir esta coleção?")) {
            return;
        }

        const id = botaoExcluir.dataset.id;

        // apaga também os favoritos dessa coleção
        const resposta = await fetch("/favoritos?colecaoId=" + id);
        const favoritos = await resposta.json();
        for (const f of favoritos) {
            await fetch("/favoritos/" + f.id, { method: "DELETE" });
        }

        await fetch("/colecoes/" + id, { method: "DELETE" });
        listarColecoes();
    }
});

// Só admin pode ver esta página
const usuario = usuarioLogado();

if (!usuario || !usuario.admin) {
    alert("Acesso restrito a administradores.");
    window.location.href = "index.html";
} else {
    listarColecoes();
}