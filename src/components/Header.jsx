import "../styles/Header.css";

function Header() {
  return (
    <header className="site-header">
      <p className="site-brand">Finora | Financial Services</p>

      <nav aria-label="Main navigation" className="site-nav">
        <ul className="nav-list">
          <li>
            <a className="nav-link" href="#home">
              Home
            </a>
          </li>
          <li>
            <a className="nav-link" href="#products">
              Products
            </a>
          </li>
          <li>
            <a className="nav-link" href="#about">
              About
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
