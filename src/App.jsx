import Header from "./components/Header";
import ProductCard from "./components/ProductCard";

function App() {
  return (
    <>
      <Header />
      <ProductCard nom="Clavier" prix={150} description="Clavier USB" />
    </>
  );
}

export default App;