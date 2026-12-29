function ProductCard({ nom, prix, description }) {
  return (
    <div style={
        {
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "20px",
            width: "220px" 
            }
            }>
      <h3>{nom}</h3>
      <p>{description}</p>
      <strong>{prix} DH</strong>
    </div>
  );
}

export default ProductCard;