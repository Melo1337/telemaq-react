
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from 'react';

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
    /*const token = localStorage.getItem("token"); */

    const carrosseisRef = useRef({});

    const rolar = (categoria, direcao) => {
        const container = carrosseisRef.current[categoria];
        if (container) {
            const distanciaPorCard = 235;
            const distancia = direcao === 'esquerda' ? -distanciaPorCard : distanciaPorCard;

            container.scrollBy({
                left: distancia,
                behavior: 'smooth',
            });
        }
    };

    return (
        <>
            <section id="produtos" className="m-0 flex justify-center">
                <div className="w-full max-w-[1200px] m-0 px-4 pt-4">
                    {dados && Object.entries(produtosAgrupados).map(([nomeDaCategoria]) => (
                        <div key={nomeDaCategoria} className={`${nomeDaCategoria} mb-4 relative`}>
                            <h1 className="text-xl font-bold">{nomeDaCategoria}</h1>

                            <button
                                onClick={() => rolar(nomeDaCategoria, 'esquerda')}
                                aria-label="Item anterior"
                                className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md transition -ml-6 text-2xl"
                            ><i class="fa-solid fa-caret-left"></i></button>
                            
                            <div ref={(el) => (carrosseisRef.current[nomeDaCategoria] = el)} className='flex overflow-x-auto gap-3 mt-3 scrollbar-none'>
                                {produtosAgrupados[nomeDaCategoria].map((product) => (
                                    <div className="min-w-56 max-w-56 shadow-md flex flex-col justify-between items-center bg-gray-200 rounded-lg p-4 shrink-0" key={product.codigo}>
                                        <h3 className="font-bold uppercase mb-2 overflow-hidden text-ellipsis [display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical] leading-[1.4em] max-h-[2.8em]">{product.marca}</h3>

                                        <div className="w-full h-[150px] flex justify-center items-center bg-white rounded-lg mb-2">
                                            <img
                                                className="w-[90%] h-[90%] object-contain"
                                                src={product.codigo ? `/img/products/${product.codigo}.webp` : '/img/no-image.webp'}
                                                alt={product.nome}
                                            />
                                        </div>

                                        <p className="whitespace-normal block overflow-hidden text-ellipsis [-webkit-line-clamp:2] [-webkit-box-orient:vertical] max-h-[2.8em] leading-[1.4em] transition-[max-height,color] duration-500 ease-in-out hover:text-black hover:[-webkit-line-clamp:unset] hover:max-h-[500px]">
                                            <strong>Compatível: </strong>{product.descricao}
                                        </p>

                                        {/* <div className="flex justify-evenly w-full mb-1">
                                            <p>Estoque: {product.estoque}</p>
                                            <p>Cod: {product.codigo}</p>
                                        </div> */}

                                        {/*token && <p>Preço: {product.preco_venda}</p> */}

                                        <div className="w-full [&_.btn]:p-[2px] [&_.btn]:mt-[5px]">
                                            <ButtomWhatsapp texto={"Comprar"} link={`Olá! Gostaria de saber mais sobre o ${product.marca} que está anunciada no site!`} styleAdd='py-1' />
                                        </div>
                                    </div>
                                ))}
                            </div>
                            
                            <button
                                    onClick={() => rolar(nomeDaCategoria, 'direita')}
                                    aria-label="Próximo item"
                                    className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md transition -mr-6 text-2xl"
                            ><i class="fa-solid fa-caret-right"></i></button>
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
                                            <Link to={`/impressoras/${product.nome}`} state={{ id: index }} >
                                                <ButtomWhatsapp texto={"Ver detalhes"} styleAdd='p-1' />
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

export default Market
