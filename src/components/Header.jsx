
import { Link, useLocation } from "react-router-dom";
import { useState } from 'react';

function Header() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const [busca, setBusca] = useState('')

  return (
    <header className="flex sticky top-0 bg-white shadow-md w-full h-16">
      <div className="container mx-auto flex justify-between items-center py-[15px]">
        <Link to="/" onClick={closeMenu}>
          <div className="flex items-center">
            <h1 className="text-[var(--primary)] text-[2rem] font-extrabold">TELEMAQ</h1>
          </div>
        </Link>

        <form className="hidden lg:flex">
          <input
            className="rounded-l-lg bg-gray-200 rounded-4xl p-1"
            type="text"
            placeholder="Pesquisar produtos..."
            onChange={(e) => setBusca(e.target.value)}
          />
          <Link to={`/resultado?busca=${busca}`}>
            <button className="rounded-r-lg bg-gray-400 text-white p-1 font-semibold" type="submit">
              Pesquisar
            </button>
          </Link>
        </form>

        <nav className="h-full flex items-center">
          <ul className={`flex list-none mt-[-16px] ${isOpen ? 'flex flex-col absolute top-full left-0 w-full bg-[var(--white)] p-5 shadow-lg gap-4' : 'hidden md:flex'}`}>
            {location.pathname === '/' ? (
              <>
                <form className="flex-row md:hidden">
                  <input
                    className="rounded-l-lg bg-gray-200 rounded-4xl p-1"
                    type="text"
                    placeholder="Pesquisar produtos..."
                    onChange={(e) => setBusca(e.target.value)}
                  />
                  <Link to={`/resultado?busca=${busca}`}>
                    <button className="rounded-r-lg bg-gray-400 text-white p-1 font-semibold" type="submit">
                      Pesquisar
                    </button>
                  </Link>
                </form>
                <li className="ml-[30px]"><a className="text-[var(--text)] font-semibold transition-colors duration-300 hover:text-[var(--primary)]" href="#home" onClick={closeMenu}>Início</a></li>
                <li className="ml-[30px]"><a className="text-[var(--text)] font-semibold transition-colors duration-300 hover:text-[var(--primary)]" href="/Tutoriais" onClick={closeMenu}>Tutoriais</a></li>
                <li className="ml-[30px]"><a className="text-[var(--text)] font-semibold transition-colors duration-300 hover:text-[var(--primary)]" href="#sobre" onClick={closeMenu}>Sobre</a></li>
                <li className="ml-[30px]"><a className="text-[var(--text)] font-semibold transition-colors duration-300 hover:text-[var(--primary)]" href="#vantagens" onClick={closeMenu}>Vantagens</a></li>
                <li className="ml-[30px]"><a className="text-[var(--text)] font-semibold transition-colors duration-300 hover:text-[var(--primary)]" href="#produtos" onClick={closeMenu}>Produtos</a></li>
              </>
            ) : (
              <>
                <li className="ml-[30px]"><Link className="text-[var(--text)] font-semibold transition-colors duration-300 hover:text-[var(--primary)]" to="/" onClick={closeMenu}>Início</Link></li>
                <li className="ml-[30px]"><Link className="text-[var(--text)] font-semibold transition-colors duration-300 hover:text-[var(--primary)]" to="/Tutoriais" onClick={closeMenu}>Tutoriais</Link></li>
                <li className="ml-[30px]"><Link className="text-[var(--text)] font-semibold transition-colors duration-300 hover:text-[var(--primary)]" to="/" onClick={closeMenu}>Sobre</Link></li>
                <li className="ml-[30px]"><Link className="text-[var(--text)] font-semibold transition-colors duration-300 hover:text-[var(--primary)]" to="/" onClick={closeMenu}>Vantagens</Link></li>
                <li className="ml-[30px]"><Link className="text-[var(--text)] font-semibold transition-colors duration-300 hover:text-[var(--primary)]" to="/" onClick={closeMenu}>Produtos</Link></li>
              </>
            )}
          </ul>

          <div className="hidden md:hidden text-[1.5rem] cursor-pointer text-[var(--primary)]" onClick={toggleMenu}>
            <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
