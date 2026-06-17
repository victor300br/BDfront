# BiblioCampusUECE — Front-end

Interface web em **HTML, CSS e JavaScript** para o Projeto Final. Consome a API REST do repositório **BDback**.

## Pré-requisitos

- Python 3 (apenas para servir arquivos estáticos via `http.server`)
- **BDback** rodando em http://127.0.0.1:8000
- PostgreSQL com o banco do TP3

## Como rodar

1. Inicie o back-end (`BDback/run.bat`).
2. Nesta pasta:

```bat
run.bat
```

3. Abra http://127.0.0.1:8080

## Configuração da API

A URL base está em `public/assets/js/config.js`:

```javascript
const API_BASE = "http://127.0.0.1:8000/api";
```

Altere somente se o back-end rodar em outra porta ou host.

## Telas e funcionalidades (PF)

| Tela | Arquivo | Funcionalidades |
|------|---------|-----------------|
| Início | `index.html` | Menu do sistema |
| Acervo | `livros.html` | CRUD, busca por título, consulta detalhe |
| Categorias | `categorias.html` | CRUD completo |
| Leitores | `usuarios.html` | CRUD; perfil estudante / professor / funcionário; erro de CPF duplicado |
| Empréstimos | `emprestimos.html` | Novo empréstimo; devolução (gatilho); empréstimo duplicado |
| Estatísticas | `relatorios.html` | JOIN (VIEW), GROUP BY, HAVING |

## Estrutura

```
public/
├── index.html
├── livros.html
├── categorias.html
├── usuarios.html
├── emprestimos.html
├── relatorios.html
└── assets/
    ├── css/main.css
    └── js/
        ├── config.js   # URL da API
        ├── api.js      # fetch, erros amigáveis
        └── masks.js    # CPF e telefone
```

## Integração front ↔ back

```
Navegador (8080)  →  fetch  →  FastAPI (8000)  →  PostgreSQL
```

Todas as operações passam por `api()` em `assets/js/api.js`, que chama rotas `/api/*` do BDback.

## Integrante

Victor Araújo Silva — UECE
