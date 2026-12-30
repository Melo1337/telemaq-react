import Market from './Market.jsx'
import ButtomWhatsapp from './ButtomWhatsapp.jsx'
import { useState } from 'react'

function Body() {

    const sectionTitle = 'text-xl font-bold'
    const [isOpen, setIsOpen] = useState(false)

    const handleMarket = () => {
        if (isOpen === true) {
            setIsOpen(false)
            alert("isCose")
        }
    }

    return (
        <div className="w-full">
            <section id="home" className="bg-[linear-gradient(rgba(3,84,138,0.8),rgba(3,84,138,0.8))] bg-cover bg-center text-[var(--white)] text-center py-[60px] md:pt-[70px] md:pb-[50px]">
                <div className="container mx-auto flex flex-col items-center px-4">
                    <h2 className="font-bold text-[1.8rem] sm:text-[2rem] md:text-[2.5rem] mb-5">
                        Soluções em Locação de Impressoras e Multifuncionais
                    </h2>
                    <p className="text-base sm:text-[1.2rem] max-w-[700px] mx-auto mb-[30px]">
                        Oferecemos as melhores soluções em equipamentos de impressão para sua empresa com planos flexíveis e suporte especializado.
                    </p>
                    <ButtomWhatsapp texto="Solicitar Orçamento" link="Ol%C3%A1%2C%20gostaria%20de%20fazer%20um%20or%C3%A7amento%20de%20loca%C3%A7%C3%A3o!" styleAdd="p-3" />
                </div>
            </section>

            <Market />

            <section id="servicos" className="py-8 bg-[var(--light)]">
                <div className="container mx-auto px-4">
                    <h2 className={`mb-4 ${sectionTitle}`}>Nossos Serviços</h2>

                    <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-[30px]">
                        <div className="bg-[var(--white)] rounded-lg overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.1)] transition-transform duration-300 hover:-translate-y-2.5">
                            <img className="w-full h-[200px] object-cover" src={'/img/services1.jpg'} alt="Locação de Impressoras" />
                            <div className="p-5">
                                <h3 className="font-bold text-xl text-[var(--primary)] mb-2.5">Locação de Impressoras</h3>
                                <p>Equipamentos de alta performance para todos os volumes de impressão, desde pequenas empresas até grandes corporações.</p>
                            </div>
                        </div>

                        <div className="bg-[var(--white)] rounded-lg overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.1)] transition-transform duration-300 hover:-translate-y-2.5">
                            <img className="w-full h-[200px] object-cover" src={'/img/services2.jpg'} alt="Locação de Multifuncionais" />
                            <div className="p-5">
                                <h3 className="font-bold text-xl text-[var(--primary)] mb-2.5">Locação de Multifuncionais</h3>
                                <p>Equipamentos completos que imprimem, digitalizam, copiam e enviam fax, otimizando seu espaço e produtividade.</p>
                            </div>
                        </div>

                        <div className="bg-[var(--white)] rounded-lg overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.1)] transition-transform duration-300 hover:-translate-y-2.5">
                            <img className="w-full h-[200px] object-cover" src={'/img/services3.jpg'} alt="Suporte Técnico" />
                            <div className="p-5">
                                <h3 className="font-bold text-xl text-[var(--primary)] mb-2.5">Suporte Técnico</h3>
                                <p>Assistência técnica especializada e preventiva para garantir o perfeito funcionamento dos equipamentos.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="sobre" className="py-8">
                <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-[50px]">
                    <div className="flex-1 rounded-lg overflow-hidden w-full">
                        <img className="w-full h-auto block" src={'/img/sobre-nos.jpg'} alt="Sobre a Telemaq Copiadoras" />
                    </div>

                    <div className="flex-1">
                        <h2 className="text-3xl font-bold text-[var(--primary)] mb-5">Sobre Nós</h2>
                        <p className="mb-4">
                            A Telemaq Copiadoras está no mercado há mais de <strong>20 anos</strong>, oferecendo soluções completas em locação de equipamentos de impressão. Nossa missão é proporcionar aos nossos clientes tecnologia de ponta com custo acessível e suporte especializado.
                        </p>
                        <p>
                            Contamos com uma equipe de profissionais qualificados e uma ampla variedade de equipamentos das melhores marcas do mercado para atender desde pequenos escritórios até grandes corporações.
                        </p>
                    </div>
                </div>
            </section>

            <section id="vantagens" className="py-8 bg-[var(--light)]">
                <div className="container mx-auto px-4">
                    <h2 className={`mb-4 ${sectionTitle}`}>Vantagens de Alugar com a Telemaq</h2>

                    <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[30px]">
                        <div className="text-center p-[30px_20px] bg-[var(--white)] rounded-lg shadow-[0_5px_15px_rgba(0,0,0,0.05)]">
                            <i className="fas fa-sync-alt text-[2.5rem] text-[var(--primary)] mb-5"></i>
                            <h3>Atualização Constante</h3>
                            <p>Troca periódica dos equipamentos por modelos mais modernos sem custo adicional.</p>
                        </div>

                        <div className="text-center p-[30px_20px] bg-[var(--white)] rounded-lg shadow-[0_5px_15px_rgba(0,0,0,0.05)]">
                            <i className="fas fa-headset text-[2.5rem] text-[var(--primary)] mb-5"></i>
                            <h3>Suporte a Distancia</h3>
                            <p>Assistência técnica especializada disponível quando você precisar.</p>
                        </div>

                        <div className="text-center p-[30px_20px] bg-[var(--white)] rounded-lg shadow-[0_5px_15px_rgba(0,0,0,0.05)]">
                            <i className="fas fa-chart-line text-[2.5rem] text-[var(--primary)] mb-5"></i>
                            <h3>Custo Variável</h3>
                            <p>Pague apenas pelo que usar, sem investimento inicial em equipamentos.</p>
                        </div>

                        <div className="text-center p-[30px_20px] bg-[var(--white)] rounded-lg shadow-[0_5px_15px_rgba(0,0,0,0.05)]">
                            <i className="fas fa-truck text-[2.5rem] text-[var(--primary)] mb-5"></i>
                            <h3>Entrega e Instalação</h3>
                            <p>Entregamos, instalamos e configuramos os equipamentos no seu local.</p>
                        </div>
                    </div>
                </div>
            </section>

            <button className="fixed bottom-5 right-5 z-40 flex items-center justify-center p-4 bg-blue-600 text-white text-xl rounded-full cursor-pointer" onClick={() => handleMarket(true)}>
                <i className="fa-solid fa-cart-shopping"></i>
            </button>

            <div className='fixed bottom-5 right-5 z-40 flex flex-col items-center justify-center bg-white rounded-md'>
                <div className='flex'>
                    <p className='bg-blue-900 text-white font-bold'>Seu Carrinho</p>
                    <button className='bg-red-800 text-white p-1 rounded-full'>
                        <i className='fas fa-times'></i>
                    </button>
                </div>

                {/* listaMarket.map */}

                <a href={`https://wa.me/5532984195001?text=`}>
                    <div className={`flex items-center justify-center bg-[var(--complementary)] text-[var(--white)] px-5 rounded-[5px] transition-all duration-300 ease-in-out border-0 cursor-pointer font-semibold hover:bg-[#9b5e09] hover:-translate-y-0.5`}>
                        <h4 className="font-bold">Finalizar pedido</h4>
                    </div>
                </a>
            </div>
        </div>
    );
}

export default Body;
