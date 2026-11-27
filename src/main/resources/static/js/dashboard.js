
async function carregarDashboard() {

    try {

        const resposta = await fetch('/api/dashboard');

        if (!resposta.ok) {
            throw new Error('Erro ao consultar indicadores');
        }

        const dados = await resposta.json();

        // Atualizar indicadores
        document.getElementById('total').textContent =
            dados.total;

        document.getElementById('emOperacao').textContent =
            dados.emOperacao;

        document.getElementById('emManutencao').textContent =
            dados.emManutencao;

        document.getElementById('emEstoque').textContent =
            dados.emEstoque;

        document.getElementById('desativados').textContent =
            dados.desativados;

        // Atualizar distribuição
        atualizarBarra('Operacao', dados.emOperacao, dados.total);

        atualizarBarra('Manutencao', dados.emManutencao, dados.total);

        atualizarBarra('Estoque', dados.emEstoque, dados.total);

        atualizarBarra('Desativados', dados.desativados, dados.total);

        console.log('Dashboard atualizado pela API REST', dados);

    } catch (erro) {

        console.error('Erro ao carregar Dashboard:', erro);

        document.getElementById('erroDashboard')
            .classList.remove('d-none');
    }
}

function atualizarBarra(status, quantidade, total) {

    const percentual = total > 0
        ? (quantidade / total) * 100
        : 0;

    document.getElementById('barra' + status)
        .style.width = percentual + '%';

    document.getElementById('quantidade' + status)
        .textContent = quantidade;
}

document.addEventListener('DOMContentLoaded', carregarDashboard);
