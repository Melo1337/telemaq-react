import { useSearchParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { fetchApi } from '../services/requestApiDataBase';
import ButtomWhatsapp from '../components/ButtomWhatsapp';

function Resultado() {
  const [searchParams] = useSearchParams();
  const busca = searchParams.get('busca')?.toLowerCase() || "";

  const [dados, setDados] = useState([]);

  useEffect(() => {
    const getApi = async () => {
      const data = await fetchApi('filter', "GET");
      setDados(data);
    };
    getApi();
  }, []);

  if (!dados) return <p>Carregando...</p>;

  const todosProdutos = Object.values(dados).flat();

  const resultado = todosProdutos.filter(produto =>
    produto.descricao?.toLowerCase().includes(busca) ||
    produto.observacoes?.toLowerCase().includes(busca) ||
    produto.marca?.toLowerCase().includes(busca)
  );

  return (
    <>
      <Header />
      <h2 className='font-bold my-4'>Resultados para: {busca}</h2>

      <div className='container'>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-6">
          {resultado.length > 0 ? (
            resultado.map(product => (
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

                <div className="flex justify-evenly w-full mb-1">
                  <p>Disponível: {product.estoque}</p>
                  <p>Código: {product.codigo}</p>
                </div>

                {/*token && <p>Preço: {product.preco_venda}</p> */}

                <div className="w-full [&_.btn]:p-[2px] [&_.btn]:mt-[5px]">
                  <ButtomWhatsapp texto={"Comprar"} link={`Olá! Gostaria de saber mais sobre o ${product.marca} que está anunciada no site!`} styleAdd='py-1' />
                </div>
              </div>
            ))
          ) : (
            <p className='flex mb-52'>Nenhum produto encontrado.</p>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Resultado;
