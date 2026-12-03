# Agenda de Contatos (JavaScript + Python no Terminal)

Projeto iniciante de portfólio que implementa uma agenda de contatos com interface em linha de comando (CLI) usando **JavaScript (Node.js)** e **Python**, com persistência em arquivo **JSON**.

## Arquitetura e divisão de responsabilidades

- **JavaScript (`js/cli.js`):** Exibe o menu no terminal, lê as entradas do usuário, formata os contatos (ID com dois dígitos e marcador `⭐` para favoritos) e exibe os resultados ou mensagens de erro.
- **Python (`python/agenda.py`):** Executa as regras da agenda (adicionar, listar, editar, favoritar/desfavoritar e excluir), valida lista vazia e ID inexistente, e lê/salva os dados no arquivo JSON.
- **Persistência (`python/contatos.json`):** Armazena os contatos cadastrados em formato JSON.

## Estrutura de pastas

```text
agenda-de-contatos/
├── js/
│   └── cli.js
├── python/
│   ├── agenda.py
│   └── contatos.json
└── README.md
```

## Como executar

1. Certifique-se de ter **Node.js** e **Python 3** instalados no computador.
2. Abra o terminal na pasta raiz do projeto:

```bash
node js/cli.js
```

## Funcionalidades do menu

- `[1] - Adicionar contato`: Cadastra nome, telefone, e-mail e pergunta se já deve entrar como favorito.
- `[2] - Listar contatos`: Exibe todos os contatos salvos.
- `[3] - Editar contatos`: Atualiza os dados de um contato pelo ID.
- `[4] - Favoritos`: Permite listar contatos favoritos ou marcar/desmarcar favorito pelo ID.
- `[5] - Excluir contato`: Remove um contato pelo ID.
- `[6] - Sair`: Encerra a aplicação.

## Tratamento de erros

- Quando não há contatos cadastrados: `Não há contatos na lista`
- Quando o ID informado não existe: `ID não existe! Favor inserir uma ID válida`