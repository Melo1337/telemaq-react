
function ButtomWhatsapp({texto, link, icon}) {

    return (
        <a href={`https://wa.me/5532984195001?text=${link}`}>
            <div className="flex items-center justify-center bg-[var(--complementary)] text-[var(--white)] px-5 py-2.5 rounded-[5px] transition-all duration-300 ease-in-out border-0 cursor-pointer font-semibold hover:bg-[#9b5e09] hover:-translate-y-0.5">
                <i className={icon}></i>
                <h4 className="font-bold">{texto}</h4>
            </div>
        </a>
    );
}

export default ButtomWhatsapp;
