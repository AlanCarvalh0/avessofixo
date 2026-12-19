//SSÃO
function usuarioLogado() {
    const texto = sessionStorage.getItem("usuarioCorrente");
    if (!texto) {
        return null;
    }

    try {
        return JSON.parse(texto);
    } catch (erro) {
        sessionStorage.removeItem("usuarioCorrente");
        return null;
    }
}

//LOGIN 
async function fazerLogin(login, senha) {
    const resposta = await fetch("/usuarios?login=" + encodeURIComponent(login) + "&senha=" + encodeURIComponent(senha));
    const lista = await resposta.json();

    if (lista.length === 0) {
        return false;
    }

    sessionStorage.setItem("usuarioCorrente", JSON.stringify(lista[0]));
    return true;
}

//LOGOUT
function fazerLogout() {
    sessionStorage.removeItem("usuarioCorrente");
    window.location.href = "index.html";
}

//MENU: mostra ou esconde as opções
function atualizarMenu() {
    const usuario = usuarioLogado();

    const menuCadastro = document.getElementById("menu-cadastro");
    const menuFavoritos = document.getElementById("menu-favoritos");
    const menuLogin = document.getElementById("menu-login");
    const menuLogout = document.getElementById("menu-logout");

    if (!menuLogin || !menuLogout) {
        return; 
    }

    menuLogin.hidden = usuario !== null;
    menuLogout.hidden = usuario === null;
    menuFavoritos.hidden = usuario === null;
    menuCadastro.hidden = !(usuario !== null && usuario.admin === true);

    document.getElementById("btn-logout").addEventListener("click", function (evento) {
        evento.preventDefault();
        fazerLogout();
    });
}

// FORMULÁRIO DE LOGIN
const formLogin = document.getElementById("form-login");

if (formLogin) {
    formLogin.addEventListener("submit", async function (evento) {
        evento.preventDefault();

        const login = document.getElementById("login").value;
        const senha = document.getElementById("senha").value;

        const deuCerto = await fazerLogin(login, senha);

        if (deuCerto) {
            window.location.href = "index.html";
        } else {
            document.getElementById("mensagem-login").textContent = "Login ou senha incorretos.";
        }
    });
}

atualizarMenu();