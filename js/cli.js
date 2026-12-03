import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const pastaAtual = path.dirname(fileURLToPath(import.meta.url));
const caminhoPython = path.resolve(pastaAtual, '..', 'python', 'agenda.py');
const rl = readline.createInterface({ input, output });

function chamarPython(acao, dados = {}) {
    const saida = execFileSync('python', [caminhoPython, acao, JSON.stringify(dados)],
        {encoding: 'utf-8', });
    return JSON.parse(saida.trim());
}

function exibirMenu() {
    console.log(

        ('='.repeat(17)) +
        '\nLISTA DE CONTATOS\n' +
        ('='.repeat(17)) + '\n' + 
    
        ('-'.repeat(23)) + '\n' +

        '[1] - Adicionar contato\n' +
        '[2] - Listar contatos\n' +
        '[3] - Editar contatos\n' +
        '[4] - Favoritos\n' +
        '[5] - Excluir contato\n' +
        '[6] - Sair\n' +

        ('-'.repeat(23)) + '\n'

    );
}

function formatarContato(contato) {
    const idFormatado = String(contato.id).padStart(2, '0');
    const statusFavorito = contato.favorito ? '⭐' : '';

    return (
        `ID: ${idFormatado}\n` +
        `Nome: ${contato.nome}\n` +
        `Telefone: ${contato.telefone}\n` +
        `Email: ${contato.email}\n` +
        `Favorito: ${statusFavorito}`
    );
}

async function main() {
    let executando = true;

    while (executando) {
        exibirMenu();
        const opcao = (await rl.question('Escolha uma opção: ')).trim();

        if (opcao === '1') {
            const nome = (await rl.question('Nome: ')).trim();
            const telefone = (await rl.question('Telefone: ')).trim();
            const email = (await rl.question('Email: ')).trim();
            const respostaFav = (await rl.question('Marcar como favorito? (s/n): ')).trim().toLowerCase();
            const favorito = respostaFav === 's' || respostaFav === 'sim';

            const resposta = chamarPython('adicionar', { nome, telefone, email, favorito });
            console.log('\nContato salvo com sucesso:\n' + formatarContato(resposta.contato) + '\n');
        } else if (opcao === '2') {
            const resposta = chamarPython('listar');
            if (resposta.erro) {
                console.log('\n' + resposta.erro + '\n');
            } else {
                console.log('\n--- CONTATOS ---');
                for (const contato of resposta.contatos) {
                    console.log(formatarContato(contato));
                    console.log('-'.repeat(23));
                }
            }
        } else if (opcao === '3') {
            const id = Number((await rl.question('ID do contato para editar: ')).trim());
            const nome = (await rl.question('Novo nome (ou Enter para manter): ')).trim();
            const telefone = (await rl.question('Novo telefone (ou Enter para manter): ')).trim();
            const email = (await rl.question('Novo email (ou Enter para manter): ')).trim();

            const resposta = chamarPython('editar', { id, nome, telefone, email });
            if (resposta.erro) {
                console.log('\n' + resposta.erro + '\n');
            } else {
                console.log('\nContato atualizado:\n' + formatarContato(resposta.contato) + '\n');
            }
        } else if (opcao === '4') {
            console.log('\n[1] - Listar contatos favoritos\n[2] - Marcar / Desmarcar favorito\n');
            const subOpcao = (await rl.question('Escolha uma opção: ')).trim();

            if (subOpcao === '1') {
                const resposta = chamarPython('listar_favoritos');
                if (resposta.erro) {
                    console.log('\n' + resposta.erro + '\n');
                } else {
                    console.log('\n--- FAVORITOS ---');
                    for (const contato of resposta.contatos) {
                        console.log(formatarContato(contato));
                        console.log('-'.repeat(23));
                    }
                }
            } else if (subOpcao === '2') {
                const id = Number((await rl.question('ID do contato para favoritar/desfavoritar: ')).trim());
                const resposta = chamarPython('favoritar', { id });
                if (resposta.erro) {
                    console.log('\n' + resposta.erro + '\n');
                } else {
                    console.log('\nStatus de favorito atualizado:\n' + formatarContato(resposta.contato) + '\n');
                }
            } else {
                console.log('\nOpção inválida!\n');
            }
        } else if (opcao === '5') {
            const id = Number((await rl.question('ID do contato para excluir: ')).trim());
            const resposta = chamarPython('excluir', { id });
            if (resposta.erro) {
                console.log('\n' + resposta.erro + '\n');
            } else {
                console.log('\n' + resposta.mensagem + '\n');
            }
        } else if (opcao === '6') {
            executando = false;
            console.log('\nSaindo da agenda...\n');
        } else {
            console.log('\nOpção inválida! Digite um número de 1 a 6.\n');
        }
    }

    rl.close();
}

main();