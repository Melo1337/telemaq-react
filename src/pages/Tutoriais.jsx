
import { useSearchParams } from 'react-router-dom';
import Header from '../components/Header'
import Footer from '../components/Footer'
import { dadosImpressoras } from '../data/json/impTutorialList'

const Tutoriais = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const marcaSelecionada = searchParams.get("marca") || "";
  const modeloSelecionado = searchParams.get("modelo") || "";
  const tutorialSelecionado = searchParams.get("tutorial") || "";

  const atualizarUrl = (chave, valor) => {
    setSearchParams(prev => {
      if (valor) {
        prev.set(chave, valor);
      } else {
        prev.delete(chave);
      }
      
      if (chave === "marca") {
        prev.delete("modelo");
        prev.delete("tutorial");
      }
      if (chave === "modelo") {
        prev.delete("tutorial");
      }
      
      return prev;
    }, { replace: true });
  };

  function gerarVideo() {
    if (modeloSelecionado && marcaSelecionada && tutorialSelecionado) {
      const linkVideo = dadosImpressoras[marcaSelecionada][modeloSelecionado][tutorialSelecionado];
      return <iframe className="block mx-auto w-full max-w-[800px] aspect-video h-auto rounded-2xl border-2 border-[#adadad] bg-[#d4d4d4]" width="560" height="315" src={`https://www.youtube.com/embed/${linkVideo}`} title="YouTube video player" frameBorder="0" allowFullScreen></iframe>
    }
    return <iframe className="block mx-auto w-full max-w-[800px] aspect-video h-auto rounded-2xl border-2 border-[#adadad] bg-[#d4d4d4]" width="560" height="315" title="YouTube video player" frameBorder="0"></iframe>
  }

  return (
    <>
      <Header />
      <section className="w-[90%] flex flex-col justify-center mt-[1%]">
        <div className="flex flex-col items-center">
          <h2 className="text-center max-[650px]:text-2xl">Selecione abaixo o modelo do seu equipamento e o tutorial desejado:</h2>
          <p>O vídeo será gerado quando preencher os campos abaixo</p>
        </div>
        <form className="flex w-full justify-center my-4 max-[650px]:flex-col max-[650px]:items-center">
          <div className="flex flex-col ml-[10px] max-[650px]:w-[90%] max-[650px]:ml-0 max-[650px]:mb-2">
            <label htmlFor="marca">Marca da Impressora:</label>
            <select 
              id="marca" 
              className="w-[200px] rounded-full border-2 border-[#adadad] bg-[#dfdfdf] p-[5px] max-[650px]:w-full"
              value={marcaSelecionada} 
              onChange={(e) => atualizarUrl("marca", e.target.value)}
            >
              <option value="">Selecione uma marca</option>
              {Object.keys(dadosImpressoras).map((chave) => (
                <option key={chave} value={chave}>{chave}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col ml-[10px] max-[650px]:w-[90%] max-[650px]:ml-0 max-[650px]:mb-2">
            <label htmlFor="modelo">Modelo da Impressora:</label>
            <select 
              id="modelo" 
              className="w-[200px] rounded-full border-2 border-[#adadad] bg-[#dfdfdf] p-[5px] max-[650px]:w-full"
              value={modeloSelecionado}
              onChange={(e) => atualizarUrl("modelo", e.target.value)} 
              disabled={!marcaSelecionada}
            >
              <option value="">Selecione um modelo</option>
              {marcaSelecionada && Object.keys(dadosImpressoras[marcaSelecionada]).map((modelo) => (
                <option key={modelo} value={modelo}>{modelo}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col ml-[10px] max-[650px]:w-[90%] max-[650px]:ml-0 max-[650px]:mb-2">
            <label htmlFor="tutorial">Tutorial desejado:</label>
            <select 
              id="tutorial" 
              className="w-[200px] rounded-full border-2 border-[#adadad] bg-[#dfdfdf] p-[5px] max-[650px]:w-full"
              value={tutorialSelecionado}
              onChange={(e) => atualizarUrl("tutorial", e.target.value)} 
              disabled={!modeloSelecionado}
            >
              <option value="">Selecione um tutorial</option>
              {modeloSelecionado && marcaSelecionada && Object.keys(dadosImpressoras[marcaSelecionada][modeloSelecionado]).map((tutorial) => (
                <option key={tutorial} value={tutorial}>{tutorial}</option>
              ))}
            </select>
          </div>
        </form>
        
        <div className="flex flex-col items-center">
          <div className="relative mx-auto w-full max-w-[1200px] h-0 pb-[56.25%]">
            {gerarVideo()}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Tutoriais;