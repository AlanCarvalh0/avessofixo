const form = document.getElementById("form-cadastro");
const mensagem = document.getElementById("mensagem-cadastro");

form.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    const novoUsuario = {
        nome: document.getElementById("nome").value.trim(),
        email: document.getElementById("email").value.trim(),
        login: document.getElementById("login").value.trim(),
        senha: document.getElementById("senha").value,
        admin: false
    };

    try {
       
        const resposta = await fetch("/usuarios?login=" + encodeURIComponent(novoUsuario.login));
        const existentes = await resposta.json();

        if (existentes.length > 0) {
            mensagem.textContent = "Esse login já está em uso.";
            return;
        }

        //Salva o novo usuário no JSON Server
        await fetch("/usuarios", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(novoUsuario)
        });

        alert("Cadastro realizado! Faça o login.");
        window.location.href = "login.html";
    } catch (erro) {
        console.error(erro);
        mensagem.textContent = "Erro ao cadastrar. Tente novamente.";
    }
});