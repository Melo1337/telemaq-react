import { fetchApi } from "../services/requestApiDataBase";
import { useReactToPrint } from 'react-to-print';
import { useEffect, useState, useRef } from "react";

function RenderRecibos () {
    const [repositoryClientes, setRepositoryClientes] = useState([]);
    const [inputCodigo, setInputCodigo] = useState("");
    const [inputValor, setInputValor] = useState("");
    const [inputNumeroNota, setNumeroNota] = useState(0);
    const [inputNumeroNotaTemporario, setNumeroNotaTemporario] = useState(0);
    const [codigoCliente, setCodigoCliente] = useState("");
    const [nomeCliente, setNomeCliente] = useState("");
    const [setor, setInputSetor] = useState("");
    const [recibo, setRecibo] = useState("locacao");
    const [estaMarcado, setEstaMarcado] = useState("no");

    const dataAtual = new Date()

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
        if (estaMarcado === "yes") {
            setEstaMarcado("no")
        }

        if (estaMarcado === "no") {
            setEstaMarcado("yes")
        }
    }

    return (
        <div className="flex flex-col items-center justify-center">
            <form onSubmit={handleInserirCliente} className="*:p-2 *:mx-2 *:border-b-2 *:border-gray-300">
                <input placeholder="Codigo do cliente" value={inputCodigo} onChange={(e) => setInputCodigo(e.target.value)} />
                <input placeholder="Valor da nota" value={inputValor} onChange={(e) => setInputValor(e.target.value)} />
                {codigoCliente === "94" ? <input placeholder="Escreva o setor" value={setor} onChange={(e) => setInputSetor(e.target.value)} /> : ""}
                <button className="hidden" type="submit">Inserir</button>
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
                    <p>Emissão: {estaMarcado === "yes" ? getPrimeiroDiaUtil(ano, mes).toLocaleDateString('pt-BR') : dataAtual.toLocaleDateString('pt-BR')}</p>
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
            <div className="flex justify-evenly w-full mt-3">
                <div>
                    <select className="border-b-2 border-gray-300 bg-white" value={recibo} onChange={(e) => setRecibo(e.target.value)}>
                        <option value="locacao">Locação</option>
                        <option value="comercial">Comercial</option>
                    </select>
                </div>

                <div>
                    <label className="flex justify-center">
                        <input type="checkbox" onChange={handleChangeData} className="w-6 h-6 mr-2" />Primeiro Dia util
                    </label>
                </div>
                <div>
                    <input className="border-b-2 border-gray-300" type="number" placeholder="N° Nota" onChange={(e) => setNumeroNotaTemporario(Number(e.target.value))} />
                </div>
            </div>
            <button onClick={handlePrint} className="bg-blue-400 p-2 hover:bg-blue-500 rounded-lg border-2 bold font-bold text-white m-8 w-56">IMPRIMIR</button>
        </div>
    );
};

export default RenderRecibos