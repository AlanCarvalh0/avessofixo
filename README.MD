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