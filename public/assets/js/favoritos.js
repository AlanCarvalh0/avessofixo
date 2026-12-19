async function montarFavoritos() {
    const usuario = usuarioLogado();

    if (!usuario) {
        alert("Faça login para ver seus favoritos.");
        window.location.href = "login.html";
        return;
    }

    const lista = document.getElementById("lista-favoritos");

    const respostaFav = await fetch("/favoritos?usuarioId=" + usuario.id);
    const favoritos = await respostaFav.json();

    if (favoritos.length === 0) {
        lista.innerHTML = "<p>Você ainda não favoritou nenhuma coleção.</p>";
        return;
    }

    const respostaCol = await fetch("/colecoes");
    const colecoes = await respostaCol.json();

    lista.innerHTML = "";

    favoritos.forEach(function (favorito) {
        const colecao = colecoes.find(function (c) {
            return c.id === favorito.colecaoId;
        });

        if (!colecao) {
            return;
        }

        lista.innerHTML += `
            <div class="col-12 col-md-6 col-lg-4">
                <div class="card h-100 position-relative">
                    <button type="button" class="btn btn-light position-absolute top-0 end-0 m-2 btn-remover"
                        data-id="${favorito.id}" title="Remover dos favoritos">
                        <i class="bi bi-heart-fill text-danger"></i>
                    </button>
                    <a href="detalhes.html?id=${colecao.id}">
                        <img src="${colecao.imagem_principal}" class="card-img-top" alt="${colecao.nome}">
                    </a>
                    <div class="card-body">
                        <h5 class="card-title">
                            <a href="detalhes.html?id=${colecao.id}" class="link-titulo">${colecao.nome}</a>
                        </h5>
                        <p class="card-text">${colecao.descricao}</p>
                    </div>
                </div>
            </div>
        `;
    });
}

document.getElementById("lista-favoritos").addEventListener("click", async function (evento) {
    const botao = evento.target.closest(".btn-remover");

    if (botao) {
        await fetch("/favoritos/" + botao.dataset.id, { method: "DELETE" });
        montarFavoritos();
    }
});

montarFavoritos();