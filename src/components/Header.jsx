function Header() {
  return (
    <header style={
        {
            background: "#1e293b", color: "white", padding: "20px" 
        }
            }>
      <h1>Product Catalog</h1>
      <nav style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
        <a href="#accueil" style={{ color: "white" }}>Accueil</a>
        <a href="#produits" style={{ color: "white" }}>Produits</a>
        <a href="#contact" style={{ color: "white" }}>Contact</a>
      </nav>
    </header>
  );
}

export default Header;