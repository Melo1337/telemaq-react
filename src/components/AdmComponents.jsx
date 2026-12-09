import { useEffect, useState, useRef } from "react";
import { fetchApi } from "../services/requestApiDataBase";
import ObterDadosEndereco from './../components/enderecoCliente'
import { useReactToPrint } from 'react-to-print';

const Chamado = ({ chamado, repositoryCliente, setRepositoryChamados }) => {
    const contentRef = useRef(null);

    const reactToPrintFn = useReactToPrint({
        contentRef,
        documentTitle: `OS-${chamado.codigo}`,
    });

    const clienteEncontrado = repositoryCliente.find(
        cliente => cliente.codigo === chamado.codigo_cliente
    );

    const changeChamado = async (codigo, status) => {

        if (status === "CONCLUÍDO") {
            const conclusao = prompt("Qual serviço foi realizado?")
            if (conclusao === null || conclusao.trim() === "") { alert("Operação cancelada ou campo obrigatório não preenchido."); return }

            const retirado_por = prompt("Qual tecnico?")
            if (retirado_por === null || conclusao.trim() === "") { alert("Operação cancelada ou campo obrigatório não preenchido."); return }

            const obs = prompt("Escreva sua observação!")
            if (obs === null || conclusao.trim() === "") { alert("Operação cancelada ou campo obrigatório não preenchido."); return }

            const data_conclusao = new Date()

            const payload = {
                codigo,
                status,
                conclusao,
                retirado_por,
                data_conclusao,
                obs
            };

            try {
                const response = await fetch(`https://vicarly-undeprived-keira.ngrok-free.dev/api/updateChamado`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                }
                );

                if (!response.ok) {
                    throw new Error(`Erro HTTP: ${response.status} ${response.message}`);
                }

                setRepositoryChamados(prev => prev.filter(chamado => chamado.codigo !== codigo));
                console.log('Chamado concluído:', response);

            } catch (error) {

                console.error('Erro ao concluir chamado:', error);
                alert('Não foi possível concluir o chamado.');
            }
        };

        if (status === "APROVADO") {
            try {
                await fetch(`https://vicarly-undeprived-keira.ngrok-free.dev/api/chamados/${status}/${codigo}`, {
                    method: 'PUT',
                })
                setRepositoryChamados(prev => prev.filter(chamado => chamado.codigo !== codigo));
            } catch (error) {
                alert(error)
            }
        }
    }

    if (chamado.nome_cliente !== null) {
        return (
            <div className="w-full md:w-[800px] flex flex-col items-center">
                <div ref={contentRef} className="border-2 p-4 sm:w-full">
                    <div className="header flex-col items-center hidden sm:flex">
                        <h1 className="font-semibold text-xl"><strong>Telemaq Copiadoras Ltda.</strong></h1>
                        <p>Rua Mariano Procópio, 65, Centro, Juiz de Fora - MG (32)98419-5001</p>
                    </div>

                    <div className="flex justify-between">
                        <p><strong>Data: </strong>{chamado.data_entrada?.split('T')[0].split('-').reverse().join('/')}</p>

                        <p><strong>O.S. Número: </strong>{chamado.codigo}</p>
                    </div>

                    <hr className="border-none h-[2px] bg-[#bdbdbd] my-2" />

                    <div>
                        <div className="sm:flex sm:justify-between">

                            <div>
                                <p><strong>Cliente: </strong>{chamado.nome_cliente}</p>

                                <p><strong>Solicitante: </strong>{chamado.solicitante}</p>
                            </div>

                            {clienteEncontrado && (
                                <div>
                                    <p>
                                        <strong>Telefone: </strong>
                                        {clienteEncontrado.telefone}
                                    </p>

                                    <p>
                                        <strong>CPF/CNPJ: </strong>
                                        {clienteEncontrado.cnpj_cpf}
                                    </p>
                                </div>
                            )}

                        </div>

                        <ObterDadosEndereco codigoCliente={chamado.codigo_cliente} />
                    </div>

                    <hr className="border-none h-[2px] bg-[#bdbdbd] my-2" />

                    {chamado.codigo_equipamento === 0 ? (

                        <div className="printerModel">
                            <p>
                                <strong>Modelo equipamento: </strong>
                                {chamado.nome_equipamento}
                            </p>
                        </div>

                    ) : (

                        <div className="printerModel block justify-between ms:flex">

                            <p>
                                <strong>Cod. equip: </strong>
                                {chamado.codigo_equipamento}
                            </p>

                            <p>
                                <strong>Modelo equip: </strong>
                                {chamado.marca_equipamento}{' '}
                                {chamado.modelo_equipamento}
                            </p>

                            <p>
                                <strong>N° Série: </strong>
                                {chamado.n_serie_equipamento}
                            </p>

                        </div>
                    )}

                    <p>
                        <strong>Diagnóstico: </strong>
                        {chamado.diagnostico}
                    </p>

                    <div className="hidden sm:flex sm:flex-col">
                        <p>
                            <strong>Conclusão: </strong>
                            {chamado.conclusao}
                        </p>

                        <div className="justify-between sm:flex">
                            <strong>
                                <p>Data de conclusão:</p>
                            </strong>

                            <p>Ass: _________________________________________</p>
                        </div>
                    </div>


                    <div className="hidden sm:block">
                        <hr className="border-none h-[2px] bg-[#bdbdbd] my-2" />
                        <p className="font-semibold text-xs text-center">
                            AUTORIZO A VENDA DO EQUIPAMENTO 90 DIAS APÓS
                            COMUNICADO CONSERTO, PARA COBRIR DESPESAS
                        </p>

                        <div className="flex justify-between mt-2 mb-20 *:underline *:font-bold xl:">
                            <p>________________________PRODUTOS / SERVIÇOS________________________</p>

                            <p>QUANTIDADE</p>

                            <p>VALOR</p>
                        </div>

                        <p className="font-bold float-end">TOTAL:________________________</p>
                    </div>

                </div>

                <div className="flex justify-between w-full my-2 *:text-white *:px-4 *:py-1 *:rounded *:w-28">
                    {chamado.status === "ORÇAMENTO" ? <button className="bg-green-600" onClick={() => changeChamado(chamado.codigo, "APROVADO")}>Atender</button> : <></>}
                    <button onClick={reactToPrintFn} className="bg-blue-500 rounded hover:bg-blue-700">Print</button>
                    {chamado.status === "ORÇAMENTO" || chamado.status === "APROVADO" || chamado.status === "LABORATÓRIO" ? <button className="bg-red-600" onClick={() => changeChamado(chamado.codigo, "CONCLUÍDO")}>Concluído</button> : <></>}
                </div>

            </div>
        );
    } else {
        return <></>
    }
};

const RenderizarChamados = () => {

    const [repositoryChamados, setRepositoryChamados] = useState([]);
    const [repositoryCliente, setRepositoryClientes] = useState([]);
    const [statusAtual, setStatusAtual] = useState('ORÇAMENTO');

    const chamadosFiltrados = repositoryChamados.filter(chamado => chamado.status === statusAtual);

    useEffect(() => {

        const inicializarComponente = async () => {
            try {
                const response = await fetch("https://vicarly-undeprived-keira.ngrok-free.dev/api/chamados", {
                    method: "GET"
                });
                const dataChamados = await response.json();
                setRepositoryChamados(dataChamados);
            } catch (error) {
                alert(error);
            }

            try {
                const response = await fetch("https://vicarly-undeprived-keira.ngrok-free.dev/api/tables/clientes", {
                    method: "GET"
                })
                const responseJson = await response.json()
                setRepositoryClientes(responseJson)
            } catch (error) {

            }
        };

        inicializarComponente();

    }, []);


    return (
        <>
            <div className="*:mx-4 mb-4">
                <button aria-pressed={statusAtual === 'ORÇAMENTO'} onClick={() => setStatusAtual('ORÇAMENTO')} className="aria-pressed:underline underline-offset-4 decoration-2">ATENDER</button>
                <button aria-pressed={statusAtual === 'APROVADO'} onClick={() => setStatusAtual('APROVADO')} className="aria-pressed:underline underline-offset-4 decoration-2">EM ATENDIMENTO</button>
                <button aria-pressed={statusAtual === 'LABORATÓRIO'} onClick={() => setStatusAtual('LABORATÓRIO')} className="aria-pressed:underline underline-offset-4 decoration-2">LABORATÓRIO</button>
                <button aria-pressed={statusAtual === 'CONCLUÍDO'} onClick={() => setStatusAtual('CONCLUÍDO')} className="aria-pressed:underline underline-offset-4 decoration-2">CONCLUÍDO</button>
            </div>
            {chamadosFiltrados && chamadosFiltrados.length > 0 ? (
                Object.entries(chamadosFiltrados).map(
                    ([chave, chamado]) => (
                        <Chamado key={chamado.codigo ?? chave} chamado={chamado} repositoryCliente={repositoryCliente} setRepositoryChamados={setRepositoryChamados} />
                    )
                )
            ) : (
                <p>Carregando...</p>
            )}
        </>
    );
}

const RenderizarEquipamentos = ({ search }) => {
    const [repositoryEquipamentos, setRepositoryEquipamentos] = useState([]);

    useEffect(() => {
        const inicializarComponente = async () => {
            try {
                const dataEquipamentos = await fetchApi('/tables/equipamentos', "GET");
                setRepositoryEquipamentos(dataEquipamentos);
            } catch (error) {
                alert(error)
            }
        }
        inicializarComponente();
    }, [])

    const equipFiltrados = search ? repositoryEquipamentos.filter(equip => {
        const termo = search.toLowerCase().replace(/\s+/g, '');
        const normalizar = (valor) => valor ? valor.toString().toLowerCase().replace(/\s+/g, '') : '';
        return (
            normalizar(equip.codigo).includes(termo) ||
            normalizar(equip.descricao).includes(termo) ||
            normalizar(equip.modelo).includes(termo) ||
            normalizar(equip.n_serie).includes(termo)
        );
    })
        : repositoryEquipamentos;

    if (equipFiltrados.length === 0) {
        return <p>Nenhum equipamento encontrado</p>;
    }

    return equipFiltrados.map((equip) => (
        <div key={equip.codigo || equip.n_serie} className="md:flex md:w-2/3 w-full gap-4 bg-gray-200 rounded-md p-4 mb-4 md:*:w-1/4">
            <p><strong className="text-blue-500 font-bold mr-2">{`${equip.codigo}.`}</strong>{equip.descricao}</p>
            <p><strong>Marca: </strong>{equip.marca}</p>
            <p><strong>Modelo: </strong>{equip.modelo}</p>
            <p><strong>N° de Série: </strong>{equip.n_serie}</p>
        </div>
    ));
};

const GerarRecibos = () => {
    const [repositoryClientes, setRepositoryClientes] = useState([]);
    const [inputCodigo, setInputCodigo] = useState("");
    const [inputValor, setInputValor] = useState("");
    const [inputNumeroNota, setNumeroNota] = useState(0);
    const [inputNumeroNotaTemporario, setNumeroNotaTemporario] = useState(0);
    const [codigoCliente, setCodigoCliente] = useState("");
    const [nomeCliente, setNomeCliente] = useState("");
    const [setor, setInputSetor] = useState("");
    const [recibo, setRecibo] = useState("locacao");
    const [estaMarcado, setEstaMarcado] = useState("");

    const dataAtual = new Date();

    const ano = dataAtual.getFullYear();
    const mes = dataAtual.getMonth();

    useEffect(() => {
        const inicializarComponente = async () => {
            try {
                const dataClientes = await fetchApi('/tables/clientes', "GET");
                setRepositoryClientes(dataClientes);
            } catch (error) {
                alert(error);
            }
        };
        inicializarComponente();

        const getCounter = async () => {
            try {
                const response = await fetch("https://vicarly-undeprived-keira.ngrok-free.dev/api/counter")
                const dados = await response.json()
                setNumeroNota(dados)
                setNumeroNotaTemporario(dados)
            } catch (error) {
                alert(error);
            }
        }
        getCounter()
    }, []);

    useEffect(() => {
        if (!codigoCliente) {
            setNomeCliente("");
            return;
        }

        const listaClientes = repositoryClientes;
        if (listaClientes && listaClientes.length > 0) {
            const cliente = listaClientes.find(c => Number(c.codigo) === Number(codigoCliente));
            if (cliente) {
                setNomeCliente(codigoCliente === "94" ? cliente.nome : cliente.nome);
            } else {
                setNomeCliente("Cliente Invalido");
            }
        }
    }, [codigoCliente, repositoryClientes]);

    const contentDocument = useRef();

    const handlePrint = useReactToPrint({
        contentRef: contentDocument,
        documentTitle: codigoCliente && nomeCliente ? `${inputNumeroNota} - ${nomeCliente}` : "sem nome",
        onAfterPrint: () => {
            updateCounter()
        }
    });

    const updateCounter = async () => {
        console.log(inputNumeroNota)
        console.log(inputNumeroNotaTemporario)

        let proximoNumero = inputNumeroNota + 1

        if (inputNumeroNotaTemporario !== inputNumeroNota) {
            const resposta = window.confirm("Você deseja mudar o contador para o numero que escreveu?")
            if (resposta) {
                try {
                    const response = await fetch("https://vicarly-undeprived-keira.ngrok-free.dev/api/counter", {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ novoValor: inputNumeroNotaTemporario })
                    })
                    setNumeroNota(inputNumeroNotaTemporario)
                    alert("Numero da nota atualizado!")

                    if (!response.ok) {
                        alert("Erro ao atualizar Numero da nota");
                    }

                } catch (error) {
                    console.error("Erro ao atualizar contador:", error);
                    throw error;
                }
            } else {
                alert("Numero da nota não foi atualizado!")
            }
        } else {
            setNumeroNotaTemporario(proximoNumero)
            try {
                const response = await fetch("https://vicarly-undeprived-keira.ngrok-free.dev/api/counter", {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ novoValor: proximoNumero })
                })
                setNumeroNota(proximoNumero)

                if (!response.ok) {
                    alert("Erro ao atualizar Numero da nota");
                }

            } catch (error) {
                console.error("Erro ao atualizar contador:", error);
                throw error;
            }
        }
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

    const handleInserirCliente = (e) => {
        e.preventDefault();
        setCodigoCliente(inputCodigo);
    };

    const renderSelecterClient = () => {
        const listaClientes = repositoryClientes;
        const cliente = listaClientes.find(c => Number(c.codigo) === Number(codigoCliente));

        if (!codigoCliente) {
            return (
                <table className="table-fixed w-full border-2 border-gray-400 *:border-gray-400 *:border-2 *:font-bold">
                    <tbody>
                        <tr>
                            <td>
                                <div>Endereço:</div>
                                <div>Município:</div>
                                <div>CNPJ/CPF:</div>
                            </td>
                            <td>
                                <div>Bairro:</div>
                                <div>Estado:</div>
                                <div>Inscrição:</div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            );
        } else {
            if (!cliente) {
                return <h1 className="text-red-600 font-bold text-4xl">CODIGO DO CLIENTE INVALIDO!!!</h1>;
            } else {
                return (
                    <table className="table-fixed w-full border-2 border-gray-400 *:border-gray-400 *:border-2">
                        <tbody>
                            <tr className="font-bold text-xl border-2 border-gray-400">
                                <td colSpan="2">{codigoCliente === "94" ? `${cliente.nome} - ${setor}` : `${cliente.nome}`}</td>
                            </tr>
                            <tr>
                                <td>
                                    <div><strong>Endereço: </strong> {cliente.endereco}</div>
                                    <div><strong>Município: </strong> {cliente.cidade}</div>
                                    <div><strong>CNPJ/CPF: </strong> {cliente.cnpj_cpf}</div>
                                </td>
                                <td>
                                    <div><strong>Bairro: </strong> {cliente.bairro}</div>
                                    <div><strong>Estado: </strong> {cliente.uf}</div>
                                    <div><strong>Inscrição: </strong> {cliente.inscr_ident}</div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                );
            }
        }
    };

    const handleChangeData = () => {
        setEstaMarcado("yes")
    }

    return (
        <div className="flex flex-col items-center justify-center">
            <form onSubmit={handleInserirCliente} className="*:p-2 *:radious- *:border *:border-gray-500 *:mx-2">
                <select value={recibo} onChange={(e) => setRecibo(e.target.value)}>
                    <option value="locacao">Locação</option>
                    <option value="comercial">Comercial</option>
                </select>
                <input placeholder="Codigo do cliente" value={inputCodigo} onChange={(e) => setInputCodigo(e.target.value)} />
                <input placeholder="Valor da nota" value={inputValor} onChange={(e) => setInputValor(e.target.value)} />
                {codigoCliente === "94" ? <input placeholder="Escreva o setor" value={setor} onChange={(e) => setInputSetor(e.target.value)} /> : ""}
                <button type="submit">Inserir</button>
            </form>

            <div ref={contentDocument} className="w-[800px] p-8 border *:mb-4 bg-white">
                <h1 className="text-center font-black text-4xl text-blue-800 mb-2">TELEMAQ COPIADORAS</h1>
                <div className="flex">
                    <div className="w-1/2">
                        {recibo === "locacao" ? <p className="text-xl font-bold">RECIBO DE LOCAÇÃO</p> : <p className="text-3xl font-bold">RECIBO COMERCIAL</p>}
                        <p className="font-semibold">{recibo === "locacao" ? "ALUGUEL DE IMPRESSORA E MULTIFUNCIONAL" : ""}</p>
                        <p className="font-semibold">{recibo === "locacao" ? "Natureza da Operação: Locação" : "Natureza da Operação: Venda"}</p>
                        <p>{"(32)98419-5001"} / {"(32)98801-5053"}</p>
                    </div>
                    <div className="w-1/2">
                        <p>RUA MARIANO PROCÓPIO 65, CENTRO</p>
                        <p>Cep. 36.045-010 - Juiz de Fora - Minas Gerais</p>
                        <p>CNPJ: 05.370.410/0001-48</p>
                        <p className="text-sm">Insc. Estadual 3672205330013 - CMC 093 027/00-1</p>
                    </div>
                </div>
                <p className="font-semibold text-red-700 text-sm text-center">DISPENSADA DE EMISSÃO DE NOTA FISCAL DE SERVIÇO CONFORME LEI COMPLEMENTAR 116 DE 31/07/2003</p>
                <p className="text-red-700 text-xl text-center font-bold">Recibo válido com comprovação de pagamento</p>
                <div className="flex justify-between *:font-bold *:text-xl">
                    <p>Emissão: {getPrimeiroDiaUtil(ano, mes).toLocaleDateString('pt-BR')}</p>
                    <p>Nº: {inputNumeroNotaTemporario ? inputNumeroNotaTemporario : inputNumeroNota}</p>
                </div>
                <div>
                    {renderSelecterClient()}
                </div>
                <div>
                    <table className="table-fixed w-full border-2 border-gray-400">
                        <thead>
                            <tr className="bg-gray-200">
                                <th>Descriminação</th>
                                <th>Preço Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="p-2">Locação de impressora</td>
                                <td className="p-2">{inputValor ? (`R$ ${inputValor}`) : "R$ 0,00"}</td>
                            </tr>
                            {[...Array(5)].map((_, index) => (
                                <tr key={index} className="*:p-5 even:bg-[#eeeeee]">
                                    <td></td>
                                    <td></td>
                                </tr>
                            ))}
                        </tbody></table>
                </div>
                <p className="float-right font-bold underline text-xl">Total deste recibo: {inputValor ? (`R$ ${inputValor}`) : "R$ 0,00"}</p>
            </div>
            <div>
                <div>
                    <div>
                        <div>
                            <label>
                                <input type="checkbox" setEstaMarcado={estaMarcado} onChange={handleChangeData}/>Primeiro Dia util</label>
                            {estaMarcado && (
                                <p>Você marcou a caixa! Agora pode continuar.</p>
                            )}
                    </div>
                    <div>
                        <label htmlFor="">N° NOTA:</label>
                        <input className="p-2 radious- border border-gray-500 mx-2" type="number" placeholder="Numero da nota" onChange={(e) => setNumeroNotaTemporario(Number(e.target.value))} />
                    </div>
                </div>
                </div>
                <button onClick={handlePrint} className="bg-blue-200 p-2 rounded-lg border-2 border-blue-400 bold font-bold text-slate-500 m-8 w-56">imprimir</button>
            </div>
        </div>
    );
};

export { GerarRecibos, RenderizarEquipamentos, RenderizarChamados };