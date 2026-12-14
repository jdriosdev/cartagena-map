




export default function Navigation() {
  return (
    <div  className="topbar" aria-label="Main navigation">
        <a className="brand" href="/" aria-label="Cartagena home">
          <span className="brand-mark">C</span>
          <span>CARTAGENA</span>
        </a>
        <div className="nav-links">
          <a className="active" href="/">
            Turismo
          </a>
          <a href="/alojamientos
          ">Alojamientos</a>
          <a href="/precios">Indice Coca-Cola</a>
          <a href="/manifestaciones">Manifestaciones</a>
          <a href="/agradecimientos">Agradecimientos</a>
        </div>
        <button className="menu-button" aria-label="Open menu">
          <span />
          <span />
        </button>
      </div>
  );
}


