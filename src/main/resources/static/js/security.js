
const fetchOriginal = window.fetch.bind(window);

window.fetch = async function (url, opcoes = {}) {

    const metodo = (opcoes.method || 'GET').toUpperCase();

    const destino = new URL(url, window.location.href);

    if (destino.origin === window.location.origin &&
        !['GET', 'HEAD', 'OPTIONS', 'TRACE'].includes(metodo)) {

        const token = document.cookie
            .split('; ')
            .find(item => item.startsWith('XSRF-TOKEN='))
            ?.substring('XSRF-TOKEN='.length);

        const headers = new Headers(opcoes.headers || {});

        if (token) {

            headers.set(
                'X-XSRF-TOKEN',
                decodeURIComponent(token)
            );
        }

        opcoes = {
            ...opcoes,
            headers: headers
        };
    }

    return fetchOriginal(url, opcoes);
};
