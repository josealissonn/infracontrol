
const API_EQUIPAMENTOS = '/api/equipamentos';

const STATUS = {
    EM_OPERACAO: {
        nome: 'Em operação',
        classe: 'bg-success'
    },
    EM_MANUTENCAO: {
        nome: 'Em manutenção',
        classe: 'bg-warning text-dark'
    },
    EM_ESTOQUE: {
        nome: 'Em estoque',
        classe: 'bg-info text-dark'
    },
    DESATIVADO: {
        nome: 'Desativado',
        classe: 'bg-danger'
    }
};

async function requisicao(url, opcoes = {}) {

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

    const alerta = document.getElementById('mensagemEquipamento');

    alerta.className = 'alert alert-' + tipo;
    alerta.textContent = mensagem;
}

// LISTAGEM E FILTROS

async function carregarEquipamentos() {

    try {

        const nome = document.getElementById('filtroNome').value.trim();
        const status = document.getElementById('filtroStatus').value;

        const parametros = new URLSearchParams();

        if (nome) {
            parametros.set('nome', nome);
        }

        if (status) {
            parametros.set('status', status);
        }

        const url = API_EQUIPAMENTOS +
            (parametros.size ? '?' + parametros.toString() : '');

        const equipamentos = await requisicao(url);

        const tabela = document.getElementById('tabelaEquipamentos');

        tabela.replaceChildren();

        equipamentos.forEach(equipamento => {

            const linha = document.createElement('tr');

            const valores = [
                equipamento.patrimonio,
                equipamento.nome,
                equipamento.categoria?.nome || '-',
                equipamento.setor?.nome || '-',
                equipamento.enderecoMac || '-'
            ];

            valores.forEach((valor, indice) => {

                const coluna = document.createElement('td');

                coluna.textContent = valor;

                if (indice === 1) {
                    coluna.classList.add('fw-semibold');
                }

                linha.appendChild(coluna);
            });

            // Status

            const colunaStatus = document.createElement('td');

            const badge = document.createElement('span');

            const statusAtual = STATUS[equipamento.status];

            badge.className = 'badge ' +
                (statusAtual?.classe || 'bg-secondary');

            badge.textContent =
                statusAtual?.nome || equipamento.status;

            colunaStatus.appendChild(badge);
            linha.appendChild(colunaStatus);

            // Ações

            const acoes = document.createElement('td');

            acoes.className = 'text-end text-nowrap';

            const editar = document.createElement('a');

            editar.href = '/equipamentos/editar/' + equipamento.id;
            editar.className = 'btn btn-sm btn-outline-primary me-1';
            editar.title = 'Editar';
            editar.innerHTML = '<i class="bi bi-pencil"></i>';

            const excluir = document.createElement('button');

            excluir.type = 'button';
            excluir.className = 'btn btn-sm btn-outline-danger';
            excluir.title = 'Excluir';
            excluir.innerHTML = '<i class="bi bi-trash"></i>';

            excluir.addEventListener('click', () => {
                excluirEquipamento(equipamento.id);
            });

            acoes.append(editar, excluir);
            linha.appendChild(acoes);

            tabela.appendChild(linha);
        });

        if (equipamentos.length === 0) {

            const linha = document.createElement('tr');
            const coluna = document.createElement('td');

            coluna.colSpan = 7;
            coluna.className = 'text-center text-secondary py-5';
            coluna.textContent = 'Nenhum equipamento encontrado.';

            linha.appendChild(coluna);
            tabela.appendChild(linha);
        }

        document.getElementById('totalEquipamentos')
            .textContent = equipamentos.length;

    } catch (erro) {

        mostrarMensagem(erro.message, 'danger');
    }
}

// CARREGAR CATEGORIAS E SETORES

async function carregarOpcoes() {

    const [categorias, setores] = await Promise.all([
        requisicao('/api/categorias'),
        requisicao('/api/setores')
    ]);

    const selectCategoria = document.getElementById('categoria');
    const selectSetor = document.getElementById('setor');

    selectCategoria.replaceChildren(
        new Option('Selecione uma categoria', '')
    );

    selectSetor.replaceChildren(
        new Option('Selecione um setor', '')
    );

    categorias.forEach(categoria => {

        selectCategoria.add(
            new Option(categoria.nome, categoria.id)
        );
    });

    setores.forEach(setor => {

        selectSetor.add(
            new Option(setor.nome, setor.id)
        );
    });

    if (categorias.length === 0 || setores.length === 0) {

        throw new Error(
            'Cadastre pelo menos uma categoria e um setor antes de continuar.'
        );
    }
}

// CARREGAR EQUIPAMENTO PARA EDIÇÃO

async function carregarEquipamento(id) {

    const equipamento = await requisicao(
        API_EQUIPAMENTOS + '/' + id
    );

    document.getElementById('patrimonio').value =
        equipamento.patrimonio;

    document.getElementById('fabricante').value =
        equipamento.fabricante;

    document.getElementById('modelo').value =
        equipamento.modelo;

    document.getElementById('numeroSerie').value =
        equipamento.numeroSerie || '';

    document.getElementById('enderecoMac').value =
        equipamento.enderecoMac || '';

    document.getElementById('status').value =
        equipamento.status;

    document.getElementById('categoria').value =
        equipamento.categoria.id;

    document.getElementById('setor').value =
        equipamento.setor.id;
}

// CADASTRAR OU ATUALIZAR

async function salvarEquipamento(evento) {

    evento.preventDefault();

    const id = document.getElementById('equipamentoId').value;

    const equipamento = {

        patrimonio:
            document.getElementById('patrimonio').value.trim(),

        fabricante:
            document.getElementById('fabricante').value.trim(),

        modelo:
            document.getElementById('modelo').value.trim(),

        numeroSerie:
            document.getElementById('numeroSerie').value.trim(),

        enderecoMac:
            document.getElementById('enderecoMac')
                .value.trim().toUpperCase().replace(/-/g, ':'),

        status:
            document.getElementById('status').value,

        categoria: {
            id: Number(document.getElementById('categoria').value)
        },

        setor: {
            id: Number(document.getElementById('setor').value)
        }
    };

    if (!equipamento.patrimonio ||
        !equipamento.fabricante ||
        !equipamento.modelo ||
        !equipamento.status ||
        !equipamento.categoria.id ||
        !equipamento.setor.id) {

        mostrarMensagem(
            'Preencha todos os campos obrigatórios.',
            'danger'
        );

        return;
    }

    const regexMac = /^([0-9A-F]{2}:){5}[0-9A-F]{2}$/;

    if (equipamento.enderecoMac &&
        !regexMac.test(equipamento.enderecoMac)) {

        mostrarMensagem(
            'Endereço MAC inválido. Utilize o formato AA:BB:CC:DD:EE:FF.',
            'danger'
        );

        return;
    }

    const botao = document.getElementById('btnSalvarEquipamento');

    botao.disabled = true;

    try {

        await requisicao(
            id ? API_EQUIPAMENTOS + '/' + id : API_EQUIPAMENTOS,
            {
                method: id ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(equipamento)
            }
        );

        sessionStorage.setItem(
            'sucessoEquipamento',
            id
                ? 'Equipamento atualizado com sucesso!'
                : 'Equipamento cadastrado com sucesso!'
        );

        window.location.href = '/equipamentos';

    } catch (erro) {

        mostrarMensagem(erro.message, 'danger');

    } finally {

        botao.disabled = false;
    }
}

// EXCLUIR EQUIPAMENTO

async function excluirEquipamento(id) {

    if (!confirm('Deseja realmente excluir este equipamento?')) {
        return;
    }

    try {

        await requisicao(
            API_EQUIPAMENTOS + '/' + id,
            { method: 'DELETE' }
        );

        mostrarMensagem(
            'Equipamento excluído com sucesso!',
            'success'
        );

        await carregarEquipamentos();

    } catch (erro) {

        mostrarMensagem(erro.message, 'danger');
    }
}

// INICIALIZAÇÃO

document.addEventListener('DOMContentLoaded', async () => {

    if (document.getElementById('tabelaEquipamentos')) {

        const mensagem =
            sessionStorage.getItem('sucessoEquipamento');

        if (mensagem) {

            mostrarMensagem(mensagem, 'success');

            sessionStorage.removeItem('sucessoEquipamento');
        }

        document.getElementById('formFiltros')
            .addEventListener('submit', evento => {

                evento.preventDefault();

                carregarEquipamentos();
            });

        document.getElementById('btnLimparFiltros')
            .addEventListener('click', () => {

                document.getElementById('formFiltros').reset();

                carregarEquipamentos();
            });

        await carregarEquipamentos();
    }

    const formulario = document.getElementById('formEquipamento');

    if (formulario) {

        const botao =
            document.getElementById('btnSalvarEquipamento');

        botao.disabled = true;

        formulario.addEventListener('submit', salvarEquipamento);

        try {

            await carregarOpcoes();

            const id =
                document.getElementById('equipamentoId').value;

            if (id) {

                await carregarEquipamento(id);
            }

            botao.disabled = false;

        } catch (erro) {

            mostrarMensagem(erro.message, 'danger');
        }
    }
});
