
//Arranha-céu
let dados = {
    colecoes: [
        {
            id: 1,
            nome: "Arranha-céu",
            descricao: "No meio de tantos prédios, ainda existe espaço para contemplar o infinito.",
            conteudo: "Fachadas, janelas e concreto vistos de ângulos diferentes. A ideia é achar geometria onde quase ninguém olha.",
            local: "Belo Horizonte, MG",
            data: "2026-03-10",
            camera: "Celular Samsung S25",
            estilo: "Urbano, contraste e linhas",
            destaque: true,
            imagem_principal: "img/arranha.jpg",
            fotos: [
                { id: 1, titulo: "Entre linhas, alturas e horizontes.", imagem: "img/arranha1.jpg" },
                { id: 2, titulo: "A arquitetura impõe seus limites, mas o céu permanece sem fronteiras.", imagem: "img/arranha2.jpg" },
                { id: 3, titulo: "Cada janela guarda um fragmento da imensidão urbana.", imagem: "img/arranha3.jpg" },

            ],
        },
        //lua
        {
            id: 2,
            nome: "Silêncio Lunar",
            descricao: "Na imensidão da noite, o luar é a poesia que o universo escreve em tom de prata.",
            conteudo: "A Lua é o farol silencioso da noite, transformando a escuridão em formas e sombras prateadas.",
            local: "Belo Horizonte, MG",
            data: "2026-03-18",
            camera: "Celular Samsung S25",
            estilo: "Contemplativo, cores quentes",
            destaque: true,
            imagem_principal: "img/lua.jpg",
            fotos: [
                { id: 1, titulo: "A Lua conhece o silêncio de quem observa.", imagem: "img/lua3.jpg" },
                { id: 1, titulo: "O silêncio também tem fases", imagem: "img/luaa.jpg" },
                { id: 3, titulo: "Silêncio Sob a Luz do Luar", imagem: "img/lua1.jpg" },
            ]
        },
        //campos
        {
            id: 3,
            nome: "Campos Do Jordão",
            descricao: "Entre o ar gelado e a calmaria da serra, a natureza desenha suas cores.",
            conteudo: "",
            local: ", São Paulo",
            data: "2026-04-02",
            camera: "Celular Samsung S25",
            estilo: "Silhuetas, tons de verde",
            destaque: false,
            imagem_principal: "img/sp.jpg",
            fotos: [
                { id: 1, titulo: "Arco-íris", imagem: "img/sp1.jpg" },
                { id: 2, titulo: "Luz, sombra e chuva.", imagem: "img/sp3.jpg" },
                { id: 3, titulo: "Os pequenos detalhes que passam despercebidos no dia a dia.", imagem: "img/sp4.jpg" }
            ]
        },

        //tempestade
        {
            id: 4,
            nome: "Tempestade",
            descricao: "Há beleza até nos dias em que o céu parece desabar.",
            conteudo: "Sombras, néon e o asfalto molhado",
            local: "Belo Horizonte, MG",
            data: "2026-04-20",
            camera: "Celular Samsung S25",
            estilo: "Natural, Clima ",
            destaque: true,
            imagem_principal: "img/tem.jpg",
            fotos: [
                { id: 1, titulo: "Luzes da cidade.", imagem: "img/tem1.jpg" },
                { id: 2, titulo: "Em movimento", imagem: "img/tem2.jpg" },
                { id: 3, titulo: "Noite de chuva. ", imagem: "img/tem4.jpg" }
            ]
        },


        //animais

        {
            id: 5,
            nome: "Pets",
            descricao: "Eternizar o amor em quatro patas.",
            conteudo: " O conteúdo desta série explora a luz natural e a expressividade única de cada pet. Desde o contraste vibrante do olhar atento entre a folhagem até aos retratos de proximidade que captam as texturas do pelo, os focinhos grisalhos e a tranquilidade de quem está num espaço de segurança e conforto. Amor incondicional não se explica, mede-se em abanos de cauda e ronronados.",
            local: "Belo Horizonte, MG",
            data: "2026-04-20",
            camera: "Celular Samsung S25",
            estilo: "Natural, luz do dia",
            destaque: true,
            imagem_principal: "img/pet.jpg",
            fotos: [
                { id: 1, titulo: "A luz certa no olhar mais puro", imagem: "img/pet1.jpg" },
                { id: 2, titulo: "Focinho grisalho, coração de ouro", imagem: "img/pet2.jpg" },
                { id: 3, titulo: "O meu melhor amigo", imagem: "img/pet3.jpg" },

            ]
        },


        //NUVENS

        {
            id: 6,
            nome: "Nuvens",
            descricao: "Nuvens: a poesia em constante movimento.",
            conteudo: "Um registo da atmosfera urbana em três atos: a vastidão do céu azul entre os prédios, o dourado suave do final de tarde e o contraste marcante do horizonte no momento em que o sol se despede",
            local: "Belo Horizonte, MG",
            data: "2026-04-20",
            camera: "Celular Samsung S25",
            estilo: "Natural, luz do dia",
            destaque: true,
            imagem_principal: "img/nu.jpg",
            fotos: [
                { id: 1, titulo: "A leveza de quem sabe apenas fluir.", imagem: "img/nu1.jpg" },
                { id: 2, titulo: "Desenhos que o vento faz no céu.", imagem: "img/nu2.jpg" },
                { id: 3, titulo: "Onde o sol se despede e a luz vira poesia", imagem: "img/nu3.jpg" }
            ]
        }





    ]
};


//CARROSSEL
function montarCarrossel() {
    const itens = document.getElementById("carrossel-itens");
    const indicadores = document.getElementById("carrossel-indicadores");

    if (!itens || !indicadores) {
        return; // só roda no index.html
    }

    itens.innerHTML = "";
    indicadores.innerHTML = "";

    const destaques = dados.colecoes.filter(function (colecao) {
        return colecao.destaque === true;
    });

    destaques.forEach(function (colecao, posicao) {
        const ativo = posicao === 0 ? "active" : "";

        indicadores.innerHTML += `
            <button type="button" data-bs-target="#carrossel"
                data-bs-slide-to="${posicao}" class="${ativo}"></button>
        `;

        itens.innerHTML += `
            <div class="carousel-item ${ativo}">
                <img src="${colecao.imagem_principal}" class="d-block w-100 carrossel-img" alt="${colecao.nome}">
                <div class="carousel-caption carrossel-legenda">
                    <h3>${colecao.nome}</h3>
                    <p>${colecao.descricao}</p>

                </div>
            </div>
        `;
    });
}



let termoBusca = "";
let favoritosUsuario = [];

async function carregarFavoritos() {
    const usuario = usuarioLogado();

    if (!usuario) {
        favoritosUsuario = [];
        return;
    }

    const resposta = await fetch("/favoritos?usuarioId=" + encodeURIComponent(usuario.id));
    if (!resposta.ok) {
        throw new Error("Não foi possível carregar os favoritos.");
    }
    favoritosUsuario = await resposta.json();
}

function montarCards() {
    const lista = document.getElementById("lista-colecoes");

    if (!lista) {
        return; // só roda no index.html
    }

    lista.innerHTML = "";

    const termo = termoBusca.trim().toLowerCase();

    const filtradas = dados.colecoes.filter(function (colecao) {
        const nome = String(colecao.nome || "").toLowerCase();
        const descricao = String(colecao.descricao || "").toLowerCase();
        return nome.includes(termo) || descricao.includes(termo);
    });

    if (filtradas.length === 0) {
        lista.innerHTML = "<p>Nenhuma coleção encontrada.</p>";
        return;
    }

    filtradas.forEach(function (colecao) {
        const favoritada = favoritosUsuario.some(function (f) {
            return f.colecaoId === colecao.id;
        });
        const iconeCoracao = favoritada ? "bi-heart-fill" : "bi-heart";

        lista.innerHTML += `
            <div class="col-12 col-md-6 col-lg-4">
                <div class="card h-100 position-relative">
                    <button type="button" class="btn btn-light position-absolute top-0 end-0 m-2 btn-favorito"
                        data-id="${colecao.id}" title="Favoritar">
                        <i class="bi ${iconeCoracao} text-danger"></i>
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

async function alternarFavorito(colecaoId) {
    const usuario = usuarioLogado();

    if (!usuario) {
        alert("Faça login para favoritar.");
        window.location.href = "login.html";
        return;
    }

    const existente = favoritosUsuario.find(function (f) {
        return f.colecaoId === colecaoId;
    });

    if (existente) {
        const resposta = await fetch("/favoritos/" + existente.id, { method: "DELETE" });
        if (!resposta.ok) {
            throw new Error("Não foi possível remover o favorito.");
        }
    } else {
        const resposta = await fetch("/favoritos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ usuarioId: usuario.id, colecaoId: colecaoId })
        });
        if (!resposta.ok) {
            throw new Error("Não foi possível adicionar o favorito.");
        }
    }

    await carregarFavoritos();
    montarCards();
    montarGrafico();
    montarDetalhe();
}



// PÁGINA DE DETALHE
function montarDetalhe() {
    const info = document.getElementById("info-geral");
    const fotos = document.getElementById("fotos-colecao");

    if (!info || !fotos) {
        return; // só roda no detalhes.html
    }

    const parametros = new URLSearchParams(window.location.search);
    const id = Number(parametros.get("id"));

    const colecao = dados.colecoes.find(function (item) {
        return item.id === id;
    });

    if (!colecao) {
        info.innerHTML = "<p>Coleção não encontrada.</p>";
        return;
    }

    document.title = colecao.nome + " - AvessoFixo";

    const dataBR = colecao.data
        ? String(colecao.data).split("-").reverse().join("/")
        : "Não informada";

    const favoritada = favoritosUsuario.some(function (f) {
        return f.colecaoId === colecao.id;
    });
    const iconeCoracao = favoritada ? "bi-heart-fill" : "bi-heart";

    info.innerHTML = `
        <div class="row g-4 align-items-center painel-detalhe">
            <div class="col-12 col-md-5">
                <img src="${colecao.imagem_principal}" class="img-fluid rounded" alt="${colecao.nome}">
            </div>
            <div class="col-12 col-md-7">
                                <div class="d-flex justify-content-between align-items-start">
                    <h3>${colecao.nome}</h3>
                    <button type="button" class="btn btn-light border btn-favorito-detalhe"
                        data-id="${colecao.id}" title="Favoritar">
                        <i class="bi ${iconeCoracao} text-danger"></i>
                    </button>
                </div>
                <p class="lead">${colecao.descricao}</p>
                <p>${colecao.conteudo}</p>
                <ul class="list-unstyled mb-0">
                    <li><strong>Local:</strong> ${colecao.local}</li>
                    <li><strong>Data:</strong> ${dataBR}</li>
                    <li><strong>Câmera:</strong> ${colecao.camera}</li>
                    <li><strong>Estilo:</strong> ${colecao.estilo}</li>
                    <li><strong>Quantidade de fotos:</strong> ${colecao.fotos.length}</li>
                </ul>
            </div>
        </div>
    `;

    fotos.innerHTML = "";
    colecao.fotos.forEach(function (foto) {
        fotos.innerHTML += `
            <div class="foto-item">
                <div class="card h-100">
                    <img src="${foto.imagem}" class="card-img-top foto-colecao" alt="${foto.titulo}">
                    <div class="card-body">
                        <h6 class="card-title mb-0">${foto.titulo}</h6>
                    </div>
                </div>
            </div>
        `;
    });
}

//


// Setas para mudar de foto
const botaoAnterior = document.getElementById("foto-anterior");
const botaoProximo = document.getElementById("foto-proximo");
const faixaFotos = document.getElementById("fotos-colecao");

if (botaoAnterior && botaoProximo && faixaFotos) {
    botaoAnterior.addEventListener("click", function () {
        faixaFotos.scrollBy({ left: -faixaFotos.clientWidth, behavior: "smooth" });
    });

    botaoProximo.addEventListener("click", function () {
        faixaFotos.scrollBy({ left: faixaFotos.clientWidth, behavior: "smooth" });
    });
}


let graficoFavoritos = null;

async function montarGrafico() {
    const canvas = document.getElementById("grafico-favoritos");

    if (!canvas) {
        return; // só roda no index.html
    }

    if (typeof Chart === "undefined") {
        return;
    }

    const resposta = await fetch("/favoritos");
    if (!resposta.ok) {
        return;
    }
    const favoritos = await resposta.json();

    const nomes = dados.colecoes.map(function (c) {
        return c.nome;
    });

    const totais = dados.colecoes.map(function (c) {
        return favoritos.filter(function (f) {
            return f.colecaoId === c.id;
        }).length;
    });

    if (graficoFavoritos) {
        graficoFavoritos.destroy(); // apaga o gráfico antigo antes de redesenhar
    }

    graficoFavoritos = new Chart(canvas, {
        type: "bar",
        data: {
            labels: nomes,
            datasets: [{
                label: "Favoritos",
                data: totais,
                backgroundColor: "#212529"
            }]
        },
        options: {
            scales: {
                y: { beginAtZero: true, ticks: { precision: 0 } }
            }
        }
    });
}
async function iniciar() {
    try {
        const resposta = await fetch("/colecoes");
        if (!resposta.ok) {
            throw new Error("Resposta inválida do servidor.");
        }
        dados.colecoes = await resposta.json();
        await carregarFavoritos();
    } catch (erro) {
        console.error("Erro ao buscar dados no servidor:", erro);
        favoritosUsuario = [];
    }

    montarCarrossel();
    montarCards();
    montarDetalhe();
    montarGrafico();

    const campoBusca = document.getElementById("campo-busca");
    if (campoBusca) {
        campoBusca.addEventListener("input", function () {
            termoBusca = campoBusca.value;
            montarCards();
        });
    }

    const lista = document.getElementById("lista-colecoes");
    if (lista) {
        lista.addEventListener("click", function (evento) {
            const botao = evento.target.closest(".btn-favorito");
            if (botao) {
                alternarFavorito(Number(botao.dataset.id));
            }
        });
    }

    const infoGeral = document.getElementById("info-geral");
    if (infoGeral) {
        infoGeral.addEventListener("click", function (evento) {
            const botao = evento.target.closest(".btn-favorito-detalhe");
            if (botao) {
                alternarFavorito(Number(botao.dataset.id));
            }
        });
    }
}


iniciar();