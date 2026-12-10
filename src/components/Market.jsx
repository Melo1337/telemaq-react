
import { Link } from "react-router-dom";
import { useState, useEffect } from 'react';

import listPrinters from "../data/json/products.json";
import localProducts from "../data/json/filter.json";
import ButtomWhatsapp from "./ButtomWhatsapp";
import { fetchApi } from "../services/requestApiDataBase";

function Market() {
    const [dados, setDados] = useState(localProducts);

    useEffect(() => {
        const getApi = async () => {
            const data = await fetchApi('/filter', "GET");
            setDados(data);
        };
        getApi();
    }, []);

    const listaSegura = Array.isArray(dados) ? dados : [];
    const produtosAgrupados = Object.groupBy(listaSegura, (item) => item.grupo || 'SEM GRUPO');
    const token = localStorage.getItem("token");

    return (
        <>
            <section id="produtos">
                <div className="container">
                    {dados && Object.entries(produtosAgrupados).map(([nomeDaCategoria]) => (
                        <div key={nomeDaCategoria} className={`${nomeDaCategoria} mb-4`}>
                            <h1 className="text-xl font-bold">{nomeDaCategoria}</h1>

                            <div className={`flex overflow-x-auto gap-[30px] py-5 px-[10px] scroll-smooth [scrollbar-width:thin] [&::-webkit-scrollbar-thumb]:bg-[#ccc] [&::-webkit-scrollbar-thumb]:rounded-[10px]`}>
                                {produtosAgrupados[nomeDaCategoria].map((product) => (
                                    <div className="min-w-[265px] max-w-[265px] shadow-[0_5px_15px_rgba(0,0,0,0.15)] flex flex-col justify-between items-center bg-[rgb(241,241,241)] rounded-lg p-4 shrink-0" key={product.codigo}>
                                        <h3 className="text-lg font-bold uppercase mb-2 block overflow-hidden text-ellipsis [display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical] leading-[1.4em] max-h-[2.8em]">{product.marca}</h3>

                                        <div className="w-full h-[150px] flex justify-center items-center bg-white rounded-lg mb-2">
                                            <img
                                                className="w-[90%] h-[90%] object-contain"
                                                src={product.codigo ? `/img/products/${product.codigo}.webp` : '/img/no-image.webp'}
                                                alt={product.nome}
                                            />
                                        </div>

                                        <p className="whitespace-normal block overflow-hidden text-ellipsis [display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical] max-h-[2.8em] leading-[1.4em] transition-[max-height,color] duration-500 ease-in-out hover:text-black hover:[-webkit-line-clamp:unset] hover:max-h-[500px]">
                                            <strong>Compatível: </strong>{product.descricao}
                                        </p>

                                        <p className="mt-[-1rem]">___________________________________</p>
                                        <p>Quantidade disponível: {product.estoque}</p>

                                        <div className={token ? "flex justify-evenly w-full" : ""}>
                                            <p>código: {product.codigo}</p>
                                            {token && <p>Preço: {product.preco_venda}</p>}
                                        </div>

                                        <div className="w-full [&_.btn]:p-[2px] [&_.btn]:mt-[5px]">
                                            <ButtomWhatsapp texto={"Comprar"} link={`Olá! Gostaria de saber mais sobre o ${product.marca} que está anunciada no site!`} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}

                    {Object.entries(listPrinters).map(([nomeDaCategoria, listaDeProdutos]) => (
                        <div key={nomeDaCategoria} className={nomeDaCategoria}>
                            <h1 className="text-xl font-bold uppercase">Impressoras</h1>

                            <div className="flex overflow-x-auto gap-[30px] py-5 px-[10px] scroll-smooth [scrollbar-width:thin] [&::-webkit-scrollbar-thumb]:bg-[#ccc] [&::-webkit-scrollbar-thumb]:rounded-[10px]">
                                {listaDeProdutos.map((product, index) => (
                                    <div className="min-w-[265px] max-w-[265px] shadow-[0_5px_15px_rgba(0,0,0,0.15)] flex flex-col justify-between items-center bg-[rgb(241,241,241)] rounded-lg p-4 shrink-0" key={index}>
                                        <h3 className="font-semibold mb-2">{product.nome}</h3>

                                        <div className="w-full h-[150px] flex justify-center items-center bg-white rounded-lg mb-2">
                                            <img className="w-[90%] h-[90%] object-contain" src={`/img/${product.imagemSrc}.jpg`} alt={product.nome} />
                                        </div>

                                        <p className="whitespace-normal">{product.descricao}</p>
                                        <p><strong>R$ {product.preco},00</strong></p>

                                        <div className="w-full [&_.btn]:p-[2px] [&_.btn]:mt-[5px]">
                                            <ButtomWhatsapp texto={"Comprar"} link={`Olá! Gostaria de saber mais sobre a impressora ${product.nome} que está anunciada no site!`} />
                                            <Link to={`/impressoras/${product.nome}`} state={{ id: index }}>
                                                <ButtomWhatsapp texto={"Ver detalhes"} />
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}

export default Market;