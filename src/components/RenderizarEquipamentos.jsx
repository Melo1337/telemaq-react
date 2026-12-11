import { useEffect, useState } from "react";
import { fetchApi } from "../services/requestApiDataBase";

function RenderizarEquipamentos ({ search }) {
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

export default RenderizarEquipamentos