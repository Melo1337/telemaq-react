import { Link } from "react-router-dom";
import { useState, useEffect } from 'react';
import './Market.css';

import listPrinters from "../../data/json/products.json";
import localProducts from "../../data/json/filter.json";
import ButtomWhatsapp from "../ButtomWhatsapp/ButtomWhatsapp";
import { fetchApi } from "../../services/requestApiDataBase";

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
                            <div className={`products ${nomeDaCategoria}`}>

                                {produtosAgrupados[nomeDaCategoria].map((product) => (
                                    <div className="product" key={product.codigo}>
                                        <h3 className="text-lg font-bold uppercase">{product.marca}</h3>
                                        <div className="img">
                                            <img src={product.codigo ? `/img/products/${product.codigo}.webp` : '/img/no-image.webp'} alt={product.nome}
                                                /* onError={(e) => {
                                                    e.target.onerror = null; 
                                                    e.target.src = '/img/imagem-nao-disponivel.webp';
                                                }  }*/
                                            />
                                        </div>
                                        <p className="descricao"><strong>Compatível: </strong>{product.descricao}</p>
                                        <p className="lines">___________________________________</p>
                                        <p>Quantidade disponível: {product.estoque}</p>

                                        <div className={token ? "flex justify-evenly w-full" : ""}>
                                            <p>código: {product.codigo}</p>
                                            {token && <p>Preço: {product.preco_venda}</p>}
                                        </div>

                                        <div className="buttons">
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

                            <div className="products">
                                {listaDeProdutos.map((product, index) => (
                                    <div className="product" key={index}>
                                        <h3 className="font-semibold">{product.nome}</h3>
                                        <div className="img"><img src={`/img/${product.imagemSrc}.jpg`} alt={product.nome} /></div>
                                        <p>{product.descricao}</p>
                                        <p><strong>R$ {product.preco},00</strong></p>

                                        <div className="buttons">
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