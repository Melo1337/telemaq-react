
import { useLocation, Link } from "react-router-dom";
import Header from '../components/Header';
import Footer from '../components/Footer';
import listaProdutos from '../data/json/products.json'
import ButtomWhatsapp from '../components/ButtomWhatsapp';

function Printer() {

    window.scrollTo({ top: 0, behavior: 'smooth' });
    const location = useLocation();
    const IndexClick = location.state || {};

    const itemDetails = listaProdutos.impressoras[IndexClick.id]

    function loadHeadFeatures(headFeatures) {
        return headFeatures.map(item => <li>{item}</li>)
    }

    function loadTable(detalhe) {
        const detalheHTML = Object.entries(detalhe).map(([titulo, valor]) => {
            return (
                <tr>
                    <th className="w-1/2 text-left align-top px-[15px] py-[10px] leading-[1.42857143] font-semibold">{titulo}</th>
                    <td className="w-1/2 text-left align-top px-[15px] py-[10px] leading-[1.42857143]">{valor}</td>
                </tr>
            )
        });
        return detalheHTML
    }

    function loadFeatures() {
        const featuresHTML = Object.entries(itemDetails.feature).map(([tituloFeature, detalhe]) => {
            return (
                <div className="w-full">
                    <div className="flex flex-row justify-between border-b-4 border-[#03548A] text-[#03548A] mt-8 mb-[0.4rem]">
                        <p className="font-semibold m-0">{tituloFeature}</p>
                    </div>
                    <table className="w-full">
                        <tbody className="table-row-group align-middle">
                            {loadTable(detalhe)}
                        </tbody>
                    </table>
                </div>
            )
        });

        return featuresHTML
    }

    return (
        <>
            <Header />
            <div className="w-[98%] max-w-[40rem] h-auto bg-[#ececec] rounded-2xl p-4 my-4 mx-auto">
                <Link to={`/`} className="flex mb-4">
                    <i className="fa-solid fa-arrow-left flex items-center">
                        <p className="ml-[6px]">{"Voltar"}</p>
                    </i>
                </Link>

                <div className="bg-white rounded-[0.4rem] flex flex-col min-[501px]:flex-row justify-around">
                    <img
                        className="my-[0.6rem] mx-auto min-[501px]:mx-0 w-[220px] h-[220px] object-contain"
                        src={`/img/${itemDetails.imagemSrc}.jpg`}
                        alt=""
                    />

                    <div className="flex flex-col justify-evenly p-3">
                        <h1 className="text-[1.7rem]">{itemDetails.nome}</h1>
                        <ul className="pl-5 list-disc">
                            {loadHeadFeatures(itemDetails.headFeatures)}
                        </ul>
                        <h2 className="text-base">Valor: R$ {itemDetails.preco},00</h2>
                        <ButtomWhatsapp link={`Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20a%20impressora%20${itemDetails.nome}!`} texto={"Comprar agora"} />
                    </div>
                </div>

                <div className="flex flex-col items-center">
                    {loadFeatures()}
                </div>
            </div>
            <Footer />
        </>
    )
}

export default Printer;
