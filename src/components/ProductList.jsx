import ProductCard from "./ProductCard";

const produits = [
  { id: 1, nom: "Clavier", prix: 150, description: "Clavier USB" },
  { id: 2, nom: "Souris", prix: 80, description: "Souris sans fil" },
  { id: 3, nom: "Écran", prix: 1200, description: "Écran 24 pouces" },
];

function ProductList() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center", padding: "20px" }}>
      {produits.map((p) => (
        <ProductCard key={p.id} nom={p.nom} prix={p.prix} description={p.description} />
      ))}
    </div>
  );
}

export default ProductList;