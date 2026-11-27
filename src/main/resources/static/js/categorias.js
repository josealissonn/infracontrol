
const API_CATEGORIAS = '/api/categorias';

async function requisicaoCategoria(url, opcoes = {}) {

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

    const alerta = document.getElementById('mensagemCategoria');

    alerta.className = 'alert alert-' + tipo;
    alerta.textContent = mensagem;
}

async function carregarCategorias() {

    try {

        const categorias = await requisicaoCategoria(API_CATEGORIAS);

        const tabela = document.getElementById('tabelaCategorias');

        tabela.replaceChildren();

        categorias.forEach(categoria => {

            const linha = document.createElement('tr');

            [categoria.id, categoria.nome, categoria.descricao || '-']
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

            editar.href = '/categorias/editar/' + categoria.id;
            editar.className = 'btn btn-sm btn-outline-primary me-1';
            editar.title = 'Editar';
            editar.innerHTML = '<i class="bi bi-pencil"></i>';

            const excluir = document.createElement('button');

            excluir.type = 'button';
            excluir.className = 'btn btn-sm btn-outline-danger';
            excluir.title = 'Excluir';
            excluir.innerHTML = '<i class="bi bi-trash"></i>';

            excluir.addEventListener('click', () => {
                excluirCategoria(categoria.id);
            });

            acoes.append(editar, excluir);

            linha.appendChild(acoes);

            tabela.appendChild(linha);
        });

        if (categorias.length === 0) {

            const linha = document.createElement('tr');
            const coluna = document.createElement('td');

            coluna.colSpan = 4;
            coluna.className = 'text-center text-secondary py-5';
            coluna.textContent = 'Nenhuma categoria cadastrada.';

            linha.appendChild(coluna);
            tabela.appendChild(linha);
        }

        document.getElementById('totalCategorias')
            .textContent = categorias.length;

    } catch (erro) {

        mostrarMensagem(erro.message, 'danger');
    }
}

async function carregarCategoria(id) {

    try {

        const categoria = await requisicaoCategoria(
            API_CATEGORIAS + '/' + id
        );

        document.getElementById('nome').value =
            categoria.nome;

        document.getElementById('descricao').value =
            categoria.descricao || '';

    } catch (erro) {

        mostrarMensagem(erro.message, 'danger');

        document.getElementById('btnSalvarCategoria')
            .disabled = true;
    }
}

async function salvarCategoria(evento) {

    evento.preventDefault();

    const id = document.getElementById('categoriaId').value;

    const categoria = {
        nome: document.getElementById('nome').value.trim(),
        descricao: document.getElementById('descricao').value.trim()
    };

    if (!categoria.nome) {

        mostrarMensagem('Informe o nome da categoria.', 'danger');

        return;
    }

    const botao = document.getElementById('btnSalvarCategoria');

    botao.disabled = true;

    try {

        await requisicaoCategoria(
            id ? API_CATEGORIAS + '/' + id : API_CATEGORIAS,
            {
                method: id ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(categoria)
            }
        );

        sessionStorage.setItem(
            'sucessoCategoria',
            id
                ? 'Categoria atualizada com sucesso!'
                : 'Categoria cadastrada com sucesso!'
        );

        window.location.href = '/categorias';

    } catch (erro) {

        mostrarMensagem(erro.message, 'danger');

    } finally {

        botao.disabled = false;
    }
}

async function excluirCategoria(id) {

    if (!confirm('Deseja realmente excluir esta categoria?')) {
        return;
    }

    try {

        await requisicaoCategoria(
            API_CATEGORIAS + '/' + id,
            { method: 'DELETE' }
        );

        mostrarMensagem(
            'Categoria excluída com sucesso!',
            'success'
        );

        await carregarCategorias();

    } catch (erro) {

        mostrarMensagem(erro.message, 'danger');
    }
}

document.addEventListener('DOMContentLoaded', async () => {

    if (document.getElementById('tabelaCategorias')) {

        const mensagem = sessionStorage.getItem('sucessoCategoria');

        if (mensagem) {

            mostrarMensagem(mensagem, 'success');

            sessionStorage.removeItem('sucessoCategoria');
        }

        await carregarCategorias();
    }

    const formulario = document.getElementById('formCategoria');

    if (formulario) {

        const id = document.getElementById('categoriaId').value;
        const botao = document.getElementById('btnSalvarCategoria');

        formulario.addEventListener('submit', salvarCategoria);

        if (id) {

            botao.disabled = true;

			async function carregarCategoria(id) {

			    try {

			        const categoria = await requisicaoCategoria(
			            API_CATEGORIAS + '/' + id
			        );

			        document.getElementById('nome').value =
			            categoria.nome;

			        document.getElementById('descricao').value =
			            categoria.descricao || '';

			        // Habilitar o botão de salvar
			        document.getElementById('btnSalvarCategoria')
			            .disabled = false;

			    } catch (erro) {

			        mostrarMensagem(erro.message, 'danger');

			        document.getElementById('btnSalvarCategoria')
			            .disabled = true;
			    }
			}

        }
    }
});
