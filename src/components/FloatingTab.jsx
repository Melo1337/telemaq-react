import { useState } from "react"

function FloatTab({ list, onSelect, client}) {

    const [search, setSearch] = useState('');
    const [pageStatus, setPageStatus] = useState(false);       

    const termo = search.toLowerCase()
    const filterClient = (search !== '') ? (list.filter(cliente => cliente.nome?.toLowerCase().includes(termo) || cliente.nome_fantasia?.toLowerCase().includes(termo))) : list
    
    const filterEquip = (search === '') ? (list.filter(equip => equip.descricao?.toLowerCase().includes(client && client.nome.toLowerCase()))) : (list.filter(cliente => cliente.descricao?.toLowerCase().includes(termo)))

    if (pageStatus === false) {
        return <button onClick={() => setPageStatus(true)} className="text-sm p-1 bg-gray-100 border border-gray-400 rounded-">BUSCAR</button>
    }

    if (Object.keys(list).length > 1000) {
        return <div onClick={() => setPageStatus(false)}className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
            <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-lg shadow-xl w-full max-w-xl p-6 relative">
                <h2 className="text-xl font-bold text-gray-800 mb-2">Buscar cliente</h2>

                <input type="text" placeholder="Buscar cliente por nome ou numero" onChange={(e) => setSearch(e.target.value)} />

                <div className="w-full h-80 overflow-y-auto snap-y snap-mandatory scroll-smooth border border-gray-300 rounded-lg divide-y divide-gray-200 bg-white shadow-sm">
                    {filterClient.map((cliente) => {
                        return <div className="w-full gap-4 bg-gray-200 rounded-md p-4 mb-4 flex">
                            <div>
                                <p><strong className="text-blue-500 mr-2">{cliente.codigo}.</strong>{cliente.nome}</p>
                                {cliente.nome_fantasia !== null && (<p><strong className="mr-2">Fantasia:</strong>{cliente.nome_fantasia}</p>)}
                                <p><strong className="mr-2">Doc:</strong>{cliente.cnpj_cpf}</p>
                                <p><strong className="mr-2">Tel:</strong>{cliente.telefone}</p>
                            </div>
                            <button onClick={() => {
                                setPageStatus(false)
                                onSelect(cliente)
                            }}>SELECIONAR</button>
                        </div>
                    })}
                </div>

                <div className="flex justify-end">
                    <button
                        onClick={() => setPageStatus(false)}
                        className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded transition-colors cursor-pointer"
                    >
                        Fechar
                    </button>
                </div>
            </div>
        </div>
    }

    if (Object.keys(list).length < 1000) {
        return <div onClick={() => setPageStatus(false)}
            className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
            <div
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-lg shadow-xl w-full max-w-xl p-6 relative"
            >
                <h2 className="text-xl font-bold text-gray-800 mb-2">Buscar equipamento</h2>

                <input type="text" placeholder="Buscar cliente por nome ou numero" onChange={(e) => setSearch(e.target.value)} />

                <div className="w-full h-80 overflow-y-auto snap-y snap-mandatory scroll-smooth border border-gray-300 rounded-lg divide-y divide-gray-200 bg-white shadow-sm">
                    {filterEquip.map((equip) => {
                        return <div className="w-full gap-4 bg-gray-200 rounded-md p-4 mb-4 flex">
                            <div>
                                <p><strong className="text-blue-500 mr-2">{equip.codigo}.</strong>{equip.descricao}</p>
                                <p><strong className="mr-2">marca:</strong>{equip.marca}</p>
                                <p><strong className="mr-2">modelo:</strong>{equip.modelo}</p>
                                <p><strong className="mr-2">n_serie:</strong>{equip.n_serie}</p>
                            </div>
                            <button onClick={() => {
                                setPageStatus(false)
                                onSelect(equip)
                            }}>SELECIONAR</button>
                        </div>
                    })}
                </div>

                <div className="flex justify-end">
                    <button
                        onClick={() => setPageStatus(false)}
                        className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded transition-colors cursor-pointer"
                    >
                        Fechar
                    </button>
                </div>
            </div>
        </div>
    }


}

export default FloatTab