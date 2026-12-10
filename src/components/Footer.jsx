
function Footer() {
    return (
        <footer className="w-full bg-[var(--primary)] text-[var(--white)] py-[50px] pb-5">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[30px] mb-[30px]">
                    <div>
                        <p>Soluções completas em locação de impressoras e multifuncionais para sua empresa.</p>
                        <div className="flex gap-[15px] mt-5">
                            <a href="https://wa.me/5532984195001" className="flex items-center justify-center w-10 h-10 rounded-full text-[var(--white)] bg-white/10 transition-all duration-300 hover:bg-white/20 hover:-translate-y-[3px]">
                                <i className="fab fa-whatsapp"></i>
                            </a>
                            <a href="https://www.instagram.com/telemaqcopiadoras/" className="flex items-center justify-center w-10 h-10 rounded-full text-[var(--white)] bg-white/10 transition-all duration-300 hover:bg-white/20 hover:-translate-y-[3px]">
                                <i className="fab fa-instagram"></i>
                            </a>
                            <a href="https://www.youtube.com/@TelemaqCopiadoras" className="flex items-center justify-center w-10 h-10 rounded-full text-[var(--white)] bg-white/10 transition-all duration-300 hover:bg-white/20 hover:-translate-y-[3px]">
                                <i className="fa-brands fa-youtube"></i>
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-5 text-[1.2rem]">Serviços</h3>
                        <ul className="list-none">
                            <li className="mb-2.5">Locação de Impressoras</li>
                            <li className="mb-2.5">Locação de Multifuncionais</li>
                            <li className="mb-2.5">Manutenção Preventiva</li>
                            <li className="mb-2.5">Assistência Técnica</li>
                            <li className="mb-2.5">Consumíveis</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-5 text-[1.2rem]">Contato</h3>
                        <ul className="list-none">
                            <li className="flex items-start mb-[15px]">
                                <i className="fas fa-phone mr-2.5 mt-[3px]"></i>
                                (32) 98419-5001<br />(32) 98801-5053
                            </li>
                            <li className="flex items-start mb-[15px]">
                                <i className="fas fa-envelope mr-2.5 mt-[3px]"></i>
                                telemaqcopiadoras@gmail.com
                            </li>
                            <li className="flex items-start mb-[15px]">
                                <i className="fas fa-clock mr-2.5 mt-[3px]"></i>
                                Seg-Sex: 8h às 18h
                            </li>
                        </ul>
                    </div>

                    <div>
                        <p>R. Mariano Procópio, 65 - Centro</p>
                        <p>Juiz de Fora - MG</p>
                        <iframe
                            title="Descrição do conteúdo"
                            className="w-full min-h-[200px] border-0"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3705.738322454816!2d-43.35313120000001!3d-21.7516682!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x989c94cb353c81%3A0x7008603facc7a0d2!2sTelemaq%20Copiadoras%20LTDA!5e0!3m2!1spt-BR!2sbr!4v1796927998213!5m2!1spt-BR!2sbr"
                        ></iframe>
                    </div>
                </div>

                <div className="text-center pt-5 border-t border-white/10">
                    <p>&copy; 2026 Telemaq Copiadoras. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
