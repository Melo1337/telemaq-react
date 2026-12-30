function getDataNow(value) {
    const dataAtual = new Date()

    if (value === "ano") {
        const ano = dataAtual.getFullYear();
        return ano
    }

    if (value === 'mes') {
        const mes = dataAtual.getMonth();
        return mes
    }

    return dataAtual.toLocaleDateString('pt-BR')
}

function getPrimeiroDiaUtil(ano, mes) {
    let data = new Date(ano, mes, 1);
    const diaDaSemana = data.getDay();

    if (diaDaSemana === 6) {
        data.setDate(data.getDate() + 2);
    } else if (diaDaSemana === 0) {
        data.setDate(data.getDate() + 1);
    }

    return data;
}

export {getDataNow, getPrimeiroDiaUtil}