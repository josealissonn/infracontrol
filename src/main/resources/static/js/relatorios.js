
let equipamentos = [];
let resultado = [];

const statusNomes = {
    EM_OPERACAO: 'Em operação',
    EM_MANUTENCAO: 'Em manutenção',
    EM_ESTOQUE: 'Em estoque',
    DESATIVADO: 'Desativado'
};

async function consultar(url) {

    const resposta = await fetch(url);

    if (!resposta.ok) {
        throw new Error('Erro ao consultar os dados.');
    }

    return resposta.json();
}

async function carregarDados() {

    try {

        const [ativos, categorias, setores] = await Promise.all([
            consultar('/api/equipamentos'),
            consultar('/api/categorias'),
            consultar('/api/setores')
        ]);

        equipamentos = ativos;

        categorias.forEach(c => {
            document.getElementById('categoria')
                .add(new Option(c.nome, c.id));
        });

        setores.forEach(s => {
            document.getElementById('setor')
                .add(new Option(s.nome, s.id));
        });

        gerarRelatorio();

    } catch (erro) {

        alert(erro.message);
    }
}

function gerarRelatorio() {

    const categoria = document.getElementById('categoria').value;
    const setor = document.getElementById('setor').value;
    const status = document.getElementById('status').value;

    resultado = equipamentos.filter(e =>

        (!categoria || String(e.categoria?.id) === categoria) &&
        (!setor || String(e.setor?.id) === setor) &&
        (!status || e.status === status)
    );

    const tabela = document.getElementById('tabelaRelatorio');

    tabela.replaceChildren();

    resultado.forEach(e => {

        const linha = document.createElement('tr');

        const valores = [
            e.patrimonio,
            e.nome,
            e.numeroSerie || '-',
            e.enderecoMac || '-',
            e.categoria?.nome || '-',
            e.setor?.nome || '-',
            statusNomes[e.status] || e.status
        ];

        valores.forEach(valor => {

            const coluna = document.createElement('td');

            coluna.textContent = valor;

            linha.appendChild(coluna);
        });

        tabela.appendChild(linha);
    });

    if (resultado.length === 0) {

        const linha = document.createElement('tr');
        const coluna = document.createElement('td');

        coluna.colSpan = 7;
        coluna.className = 'text-center py-4';
        coluna.textContent = 'Nenhum equipamento encontrado.';

        linha.appendChild(coluna);
        tabela.appendChild(linha);
    }

    document.getElementById('totalRelatorio').textContent =
        resultado.length;

    document.getElementById('dataRelatorio').textContent =
        new Date().toLocaleString('pt-BR');
}

function formatarCSV(valor) {

    let texto = String(valor ?? '');

    // Evitar interpretação de fórmulas pelo Excel
    if (/^[\s]*[=+\-@]/.test(texto)) {
        texto = "'" + texto;
    }

    return '"' + texto.replace(/"/g, '""') + '"';
}

function exportarCSV() {

    const linhas = [
        [
            'Patrimônio',
            'Equipamento',
            'Número de série',
            'Endereço MAC',
            'Categoria',
            'Setor',
            'Status'
        ]
    ];

    resultado.forEach(e => {

        linhas.push([
            e.patrimonio,
            e.nome,
            e.numeroSerie,
            e.enderecoMac,
            e.categoria?.nome,
            e.setor?.nome,
            statusNomes[e.status] || e.status
        ]);
    });

    const csv = linhas
        .map(linha => linha.map(formatarCSV).join(';'))
        .join('\r\n');

    const arquivo = new Blob(
        ['\uFEFF', csv],
        { type: 'text/csv;charset=utf-8;' }
    );

    const url = URL.createObjectURL(arquivo);

    const link = document.createElement('a');

    link.href = url;
    link.download = 'InfraControl-Inventario.csv';

    document.body.appendChild(link);

    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

document.addEventListener('DOMContentLoaded', carregarDados);
