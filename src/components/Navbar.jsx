function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <a className="navbar-brand" href="/">
          FLIXORA
        </a>

        <div className="navbar-nav ms-auto">
          <a className="nav-link active" href="/">
            Início
          </a>
          <a className="nav-link" href="/filmes">
            Filmes
          </a>
          <a className="nav-link" href="/series">
            Séries
          </a>
          <a className="nav-link" href="/favoritos">
            Favoritos
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
