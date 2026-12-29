import { useEffect, useState, useRef } from "react";
import ObterDadosEndereco from './../components/enderecoCliente'
import { useReactToPrint } from 'react-to-print';
import { getDataNow } from "../services/data";
import FloatTab from '../components/FloatingTab'
import criarOrdemServicoModel from '../models/serviceOrders'

const Chamado = ({ chamado, repositoryCliente, setRepositoryChamados }) => {

    const [valueService, setValueService] = useState('0,00')
    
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

                        <div className="mt-2 mb-20 *:font-bold xl:">
                            <table className="table-auto w-full">
                                <thead>
                                    <tr className="flex justify-evenly *:border-b-2 *:border-black *:m-2">
                                        <th className="w-3/5">Produto/Serviço</th>
                                        <th className="w-1/5">Quantidade</th>
                                        <th className="w-1/5">Valor</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="flex [&_*]:placeholder:text-lg">
                                        <td className="w-3/5">
                                            <input className="w-full text-center" type="text" placeholder="Serviço" />
                                        </td>
                                        <td className="w-1/5">
                                            <input className="w-full text-center" type="number" inputMode="numeric" placeholder="1" />
                                        </td>
                                        <td className="w-1/5">
                                            <input className="w-full text-center" type="text" inputMode="numeric" placeholder="R$ 0,00" onChange={(e) => setValueService(e.target.value)}/>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p className="font-bold float-end underline text-lg">{`TOTAL: R$ ${valueService}`}</p>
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

function RenderizarChamados() {

    const [repositoryChamados, setRepositoryChamados] = useState([]);
    const [repositoryCliente, setRepositoryClientes] = useState([]);
    const [repositoryEquipamentos, setRepositoryEquipamentos] = useState([]);
    const [statusAtual, setStatusAtual] = useState('ORÇAMENTO');
    const [setSearch] = useState('');
    const [cliente, setCliente] = useState(null);
    const [equip, setEquip] = useState(null);

    const [solicitante, setSolicitante] = useState(null);
    const [diagnostico, setDiagnostico] = useState(null);
    const [statusOs, setStatusOs] = useState(null);
    const [obs, setObs] = useState(null);

    const chamadosFiltrados = repositoryChamados.filter(chamado => chamado.status === statusAtual);
    const numberNewOS = repositoryChamados[0]?.codigo != null ? repositoryChamados[0].codigo + 1 : 0;

    useEffect(() => {

        const inicializarComponente = async () => {
            try {
                const response = await fetch("https://vicarly-undeprived-keira.ngrok-free.dev/api/chamados", {
                    method: "GET"
                });
                const dataChamados = await response.json();
                setRepositoryChamados(Array.isArray(dataChamados) ? dataChamados.filter(Boolean) : []);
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
                console.error(error)
            }

            try {
                const response = await fetch('https://vicarly-undeprived-keira.ngrok-free.dev/api/tables/equipamentos', {
                    method: "GET"
                })
                const responseJson = await response.json()
                setRepositoryEquipamentos(responseJson)
            } catch (error) {
                console.error(error)
            }
        };

        inicializarComponente();
    }, []);

    const payload = criarOrdemServicoModel({
        numberNewOS,
        cliente,
        solicitante,
        equip,
        diagnostico,
        statusOs,
        obs,
    });

    async function openOS(e) {
        e.preventDefault();

        try {
            const response = await fetch("https://vicarly-undeprived-keira.ngrok-free.dev/api/openOS", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            const dados = await response.json();

            if (!response.ok) {
                throw new Error(dados.message || `Erro HTTP: ${response.status}`);
            }

            console.log("Resposta do servidor:", dados);
            alert("Chamado aberto com sucesso!");
        } catch (error) {
            console.error("Erro ao abrir OS:", error);
            alert("Erro ao abrir chamado: " + error.message);
        }
    }

    return (
        <>
            <div className="*:mx-4 mb-4">
                <button aria-pressed={statusAtual === 'NOVO'} onClick={() => setStatusAtual('NOVO')} className="aria-pressed:underline underline-offset-4 decoration-2">NOVO</button>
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
            ) : statusAtual && statusAtual === 'NOVO' ? (
                <form onSubmit={openOS} className="*:mb-2 w-full md:w-1/2 flex flex-col bg-gray-200 p-2 rounded-md shadow-xl mb-10">
                    <p className="w-full text-center font-bold">O.S Interna n° {numberNewOS}</p>

                    <div className="*:mr-2">
                        <label htmlFor="">Cliente</label>
                        <div className="flex w-full">
                            <input className="input w-14 bg-gray-100 mr-2" type="number" placeholder="000000" onChange={(e) => setSearch(e.target.value)} defaultValue={cliente && cliente.codigo} />
                            <input className="input w-full bg-gray-100" type="text" value={cliente && cliente.nome} />
                            <FloatTab list={repositoryCliente} onSelect={setCliente} />
                        </div>
                    </div>
                    <div className="*:border">
                        <label htmlFor="">Equipamento</label>
                        <div className="flex w-full">
                            <input className="input w-14 bg-gray-100 mr-2" type="number" placeholder="000000" value={equip && equip.codigo} />
                            <input className="input w-full bg-gray-100" type="text" value={equip && `${equip.marca} ${equip.modelo}`} />
                            <FloatTab list={repositoryEquipamentos} onSelect={setEquip} client={cliente} />
                        </div>
                    </div>

                    <div>
                        <label>Solicitante:</label>
                        <input className="input bg-gray-200 w-[70%]" type="text" onChange={(e) => setSolicitante(e.target.value)} />
                    </div>

                    <div className="flex *:border">
                        <label htmlFor="">Data entrada: </label>
                        <p> {getDataNow()}</p>
                    </div>

                    <div>
                        <label>Status: </label>
                        <select id="selecao" value={statusOs} onChange={(e) => setStatusOs(e.target.value)} className="input bg-gray-200">
                            <option value="ORÇAMENTO">ORÇAMENTO</option>
                            <option value="APROVADO">APROVADO</option>
                            <option value="CANCELADO">CANCELADO</option>
                            <option value="LABORATÓRIO">LABORATÓRIO</option>
                            <option value="CONCLUÍDO">CONCLUÍDO</option>
                        </select>
                    </div>

                    <div className="flex">
                        <label htmlFor="">Obs: </label>
                        <input type="text" className="input w-full bg-gray-200" onChange={(e) => setObs(e.target.value)} />
                    </div>

                    <div>
                        <label htmlFor="">Defeito</label>
                        <textarea rows={3} className="border bg-gray-50 w-full rounded-lg border-slate-300 px-3 py-2 text-sm break-words wrap-break-word focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" placeholder="Digite aqui..." onChange={(e) => setDiagnostico(e.target.value)} />
                    </div>

                    <button type="submit">Enviar</button>
                </form>
            ) : (
                <p>Carregando...</p>
            )}
        </>
    );
}

export default RenderizarChamados