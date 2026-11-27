
const API_SETORES = '/api/setores';

async function requisicaoSetor(url, opcoes = {}) {

    const resposta = await fetch(url, opcoes);

    if (!resposta.ok) {

        const dados = await resposta.json().catch(() => ({}));

        throw new Error(
            dados.erro || dados.message ||
            'Erro na operação. HTTP ' + resposta.status
        );
    }

    if (resposta.status === 204) {
        return null;
    }

    return resposta.json();
}

function mostrarMensagem(mensagem, tipo) {

    const alerta = document.getElementById('mensagemSetor');

    alerta.className = 'alert alert-' + tipo;
    alerta.textContent = mensagem;
}

async function carregarSetores() {

    try {

        const setores = await requisicaoSetor(API_SETORES);

        const tabela = document.getElementById('tabelaSetores');

        tabela.replaceChildren();

        setores.forEach(setor => {

            const linha = document.createElement('tr');

            [setor.id, setor.nome, setor.localizacao || '-']
                .forEach((valor, indice) => {

                    const coluna = document.createElement('td');

                    coluna.textContent = valor;

                    if (indice === 1) {
                        coluna.classList.add('fw-semibold');
                    }

                    linha.appendChild(coluna);
                });

            const acoes = document.createElement('td');

            acoes.className = 'text-end text-nowrap';

            const editar = document.createElement('a');

            editar.href = '/setores/editar/' + setor.id;
            editar.className = 'btn btn-sm btn-outline-primary me-1';
            editar.title = 'Editar';
            editar.innerHTML = '<i class="bi bi-pencil"></i>';

            const excluir = document.createElement('button');

            excluir.type = 'button';
            excluir.className = 'btn btn-sm btn-outline-danger';
            excluir.title = 'Excluir';
            excluir.innerHTML = '<i class="bi bi-trash"></i>';

            excluir.addEventListener('click', () => {
                excluirSetor(setor.id);
            });

            acoes.append(editar, excluir);
            linha.appendChild(acoes);
            tabela.appendChild(linha);
        });

        if (setores.length === 0) {

            const linha = document.createElement('tr');
            const coluna = document.createElement('td');

            coluna.colSpan = 4;
            coluna.className = 'text-center text-secondary py-5';
            coluna.textContent = 'Nenhum setor cadastrado.';

            linha.appendChild(coluna);
            tabela.appendChild(linha);
        }

        document.getElementById('totalSetores')
            .textContent = setores.length;

    } catch (erro) {

        mostrarMensagem(erro.message, 'danger');
    }
}

async function carregarSetor(id) {

    try {

        const setor = await requisicaoSetor(
            API_SETORES + '/' + id
        );

        document.getElementById('nome').value =
            setor.nome;

        document.getElementById('localizacao').value =
            setor.localizacao || '';

        document.getElementById('btnSalvarSetor')
            .disabled = false;

    } catch (erro) {

        mostrarMensagem(erro.message, 'danger');

        document.getElementById('btnSalvarSetor')
            .disabled = true;
    }
}

async function salvarSetor(evento) {

    evento.preventDefault();

    const id = document.getElementById('setorId').value;

    const setor = {
        nome: document.getElementById('nome').value.trim(),
        localizacao: document.getElementById('localizacao').value.trim()
    };

    if (!setor.nome) {

        mostrarMensagem('Informe o nome do setor.', 'danger');

        return;
    }

    const botao = document.getElementById('btnSalvarSetor');

    botao.disabled = true;

    try {

        await requisicaoSetor(
            id ? API_SETORES + '/' + id : API_SETORES,
            {
                method: id ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(setor)
            }
        );

        sessionStorage.setItem(
            'sucessoSetor',
            id
                ? 'Setor atualizado com sucesso!'
                : 'Setor cadastrado com sucesso!'
        );

        window.location.href = '/setores';

    } catch (erro) {

        mostrarMensagem(erro.message, 'danger');

    } finally {

        botao.disabled = false;
    }
}

async function excluirSetor(id) {

    if (!confirm('Deseja realmente excluir este setor?')) {
        return;
    }

    try {

        await requisicaoSetor(
            API_SETORES + '/' + id,
            { method: 'DELETE' }
        );

        mostrarMensagem(
            'Setor excluído com sucesso!',
            'success'
        );

        await carregarSetores();

    } catch (erro) {

        mostrarMensagem(erro.message, 'danger');
    }
}

document.addEventListener('DOMContentLoaded', async () => {

    if (document.getElementById('tabelaSetores')) {

        const mensagem = sessionStorage.getItem('sucessoSetor');

        if (mensagem) {

            mostrarMensagem(mensagem, 'success');

            sessionStorage.removeItem('sucessoSetor');
        }

        await carregarSetores();
    }

    const formulario = document.getElementById('formSetor');

    if (formulario) {

        const id = document.getElementById('setorId').value;
        const botao = document.getElementById('btnSalvarSetor');

        formulario.addEventListener('submit', salvarSetor);

        if (id) {

            botao.disabled = true;

            await carregarSetor(id);
        }
    }
});
