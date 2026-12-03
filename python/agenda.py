import json
import sys
from pathlib import Path

ARQUIVO_JSON = Path(__file__).resolve().parent / 'contatos.json'

def carregar_contatos():
    if not ARQUIVO_JSON.exists():
        return []

    conteudo = ARQUIVO_JSON.read_text(encoding='utf-8').strip()
    if not conteudo:
        return []

    return json.loads(conteudo)

def salvar_contatos(contatos):
    ARQUIVO_JSON.write_text(
        json.dumps(contatos, indent=2, ensure_ascii=False),
        encoding='utf-8',
    )

def buscar_contato_por_id(contatos, contato_id):
    for contato in contatos:
        if contato['id'] == contato_id:
            return contato
    return None

def adicionar_contato(dados):
    contatos = carregar_contatos()
    proximo_id = max((c['id'] for c in contatos), default=0) + 1

    novo_contato = {
        "id": proximo_id,
        "nome": dados.get("nome", ""),
        "telefone": dados.get("telefone", ""),
        "email": dados.get("email", ""),
        "favorito": bool(dados.get("favorito", False)),
    }

    contatos.append(novo_contato)
    salvar_contatos(contatos)
    return {'contato': novo_contato}

def listar_contatos():
    contatos = carregar_contatos()
    if not contatos:
        return {'erro': 'Não há contatos na lista'}
    return {'contatos': contatos}

def editar_contato(dados):
    contatos = carregar_contatos()
    if not contatos:
        return {"erro": 'Não há contatos na lista'}

    contato = buscar_contato_por_id(contatos, dados.get("id"))
    if contato is None:
        return {"erro": "ID não existe! Favor inserir uma ID válida"}

    if dados.get("nome"):
        contato["nome"] = dados["nome"]
    if dados.get("telefone"):
        contato["telefone"] = dados["telefone"]
    if dados.get("email"):
        contato["email"] = dados["email"]

    salvar_contatos(contatos)
    return {"contato": contato}

def alternar_favorito(dados):
    contatos = carregar_contatos()
    if not contatos:
        return {"erro": 'Não há contatos na lista'}

    contato = buscar_contato_por_id(contatos, dados.get("id"))
    if contato is None:
        return {"erro": "ID não existe! Favor inserir uma ID válida"}

    contato["favorito"] = not contato.get("favorito", False)
    salvar_contatos(contatos)
    return {"contato": contato}

def excluir_contato(dados):
    contatos = carregar_contatos()
    if not contatos:
        return {"erro": 'Não há contatos na lista'}

    contato = buscar_contato_por_id(contatos, dados.get("id"))
    if contato is None:
        return {"erro": "ID não existe! Favor inserir uma ID válida"}

    contatos.remove(contato)
    salvar_contatos(contatos)
    return {"mensagem": f"Contato '{contato['nome']}' excluído com sucesso!"}

def executar_acao(acao, dados):
    if acao == "adicionar":
        return adicionar_contato(dados)
    elif acao == "listar":
        return listar_contatos()
    elif acao == "editar":
        return editar_contato(dados)
    elif acao == "favoritar":
        return alternar_favorito(dados)
    elif acao == "listar_favoritos":
        return listar_favoritos()
    elif acao == "excluir":
        return excluir_contato(dados)
    return {"erro": f"Ação desconhecida: {acao}"}

def listar_favoritos():
    contatos = carregar_contatos()
    if not contatos:
        return {"erro": "Não há contatos na lista"}

    favoritos = [c for c in contatos if c.get("favorito")]
    if not favoritos:
        return {"erro": "Não há contatos favoritos na lista"}

    return {"contatos": favoritos}

if __name__ == "__main__":
    acao = sys.argv[1] if len(sys.argv) > 1 else ""
    dados_brutos = sys.argv[2] if len(sys.argv) > 2 else "{}"
    dados = json.loads(dados_brutos)

    resultado = executar_acao(acao, dados)
    print(json.dumps(resultado, ensure_ascii=False))