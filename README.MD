# AvessoFixo

Site de fotografia com coleções (entidade principal) e fotos (entidade secundária).
Trabalho Prático 2 - Sistemas de Informação - PUC Minas.

**Aluno:** Alan Coelho de Carvalho
**Curso:** Sistemas de Informação
**Turma:** Noite

## Funcionalidades
- Home com menu, carrossel de destaques, cards de coleções, busca por título/descrição e gráfico de favoritos
- Login, logout e cadastro de usuários (usuário logado guardado no sessionStorage)
- Favoritar coleções com coração (vazio/cheio), por usuário, e página de favoritos
- Tela de detalhes da coleção com galeria de fotos e favoritar
- Cadastro de coleções (inserir, alterar, excluir e listar), apenas para administradores
- Seção "Sobre o autor"
Site de portfólio fotográfico dinâmico, feito com HTML, CSS, JavaScript e Bootstrap. As coleções e as fotos vêm de uma estrutura JSON, e as telas são montadas pelo JavaScript.

## Dados do aluno
- **Nome:** Alan Carvalho
- **Código de pessoa:** 1599309
- **Curso:** Sistemas da Informação
- **Projeto:** Coleções e Itens (entidade principal: coleção; entidade secundária: foto)

## Sobre o projeto
O AvessoFixo nasceu de um hobby: materializar o que vejo, capturando imagens que minha mente cria. As fotos são autorais e registram a cidade de ângulos pouco comuns.

## Telas
**Tela 1 - Home (`index.html`)**
- Cabeçalho com logo e menu
- Carrossel com as coleções em destaque
- Cards com todas as coleções
- Seção com informações do autor e redes sociais

**Tela 2 - Detalhe (`detalhe.html?id=X`)**
- Informações gerais da coleção (imagem, descrição, local, data, câmera, estilo e quantidade de fotos)
- Fotos da coleção, com setas para navegar

## Tecnologias
HTML, CSS, JavaScript, Bootstrap 5, Bootstrap Icons, Chart.js e JSON Server

## Como executar
1. Instale as dependências: `npm install`
2. Inicie o servidor: `npm start`
3. Abra no navegador: http://localhost:3000

## Usuários de teste
| Login  - Senha - Perfil 
|
| admin  - 123  - Administrador |
| user   - 123  - Usuário comum |

## Estrutura
- `db/db.json`: dados (coleções, usuários e favoritos)
- `public/`: páginas HTML e `assets` (css, img, js)
- HTML5 e CSS3
- JavaScript (sem frameworks)
- Bootstrap 5 e Bootstrap Icons, via CDN

## Estrutura de pastas
```
/index.html
/detalhe.html
/css/styles.css
/js/app.js
/img/
```

## Como funciona
Os dados ficam em `js/app.js`, no objeto `dados`. Cada coleção tem `id`, `nome`, `descricao`, `local`, `data`, `camera`, `estilo`, `destaque`, `imagem_principal` e uma lista de `fotos`. A home monta o carrossel e os cards a partir desse JSON.

## Como abrir
Extraia todos os arquivos do ZIP para uma pasta antes de abrir o `index.html`. Para testar a navegação entre páginas, você também pode iniciar a pasta com a extensão Live Server do VS Code.
