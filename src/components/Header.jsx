import "../style/header.css";

function Header() {
  return (
    <header>
        <h1 className="header-title">Meu Portfólio</h1>
    <nav className="header-nav">
      <ul>
        <li><a href="#inicio">Início</a></li>
        <li><a href="#sobre">Sobre</a></li> 
        </ul>
        </nav>
    </header>
  );
}

export default Header;  