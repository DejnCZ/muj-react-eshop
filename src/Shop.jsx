import { products } from './data';
import { useCart } from './context/CartContext';
import { Link } from 'react-router-dom'; // Pro odkaz na košík

export default function Shop() {
  const { addToCart, cartCount } = useCart();

  return (
    <div style={{ padding: "20px" }}>
      {/* Hlavička s odkazem do košíku */}
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
        <h1>Můj E-shop</h1>
        <Link to="/cart" style={{ textDecoration: "none" }}>
            <div style={{ background: "gold", padding: "10px", borderRadius: "5px", fontWeight: "bold", color: "black" }}>
            🛒 Košík: {cartCount} ks
            </div>
        </Link>
      </div>

      {/* Mřížka produktů */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "20px" }}>
        {products.map((product) => (
          <div key={product.id} style={{ border: "1px solid #ccc", padding: "15px", borderRadius: "8px", background: "white" }}>
            <div style={{ fontSize: "50px", textAlign: "center" }}>{product.image}</div>
            <h3>{product.name}</h3>
            <p style={{ color: "gray" }}>{product.description}</p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px" }}>
              <strong>{product.price} Kč</strong>
              <button onClick={() => addToCart(product)} style={{ padding: "8px 15px", background: "black", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                Do košíku
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}