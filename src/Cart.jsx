import { useCart } from './context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
  // 1. Tady si vytáhneme i funkci pro mazání
  const { cartItems, removeFromCart } = useCart(); 

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h1>Váš Nákupní košík</h1>
      
      {cartItems.length === 0 ? (
        <p>Košík je prázdný. <Link to="/">Jít nakupovat</Link></p>
      ) : (
        <>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {/* Posíláme i 'index', abychom věděli, kolikátou položku mažeme */}
                {cartItems.map((item, index) => (
                <div key={index} style={{ display: "flex", justifyContent: "space-between", padding: "15px", border: "1px solid #eee", background: "white", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <span style={{ fontSize: "24px" }}>{item.image}</span>
                        <span style={{ fontWeight: "bold" }}>{item.name}</span>
                    </div>
                    
                    <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                        <span>{item.price} Kč</span>
                        
                        {/* 2. Červené tlačítko pro smazání */}
                        <button 
                            onClick={() => removeFromCart(index)}
                            style={{ 
                                background: "red", 
                                color: "white", 
                                border: "none", 
                                padding: "5px 10px", 
                                borderRadius: "4px", 
                                cursor: "pointer" 
                            }}>
                            Odstranit
                        </button>
                    </div>
                </div>
                ))}
            </div>

            <div style={{ marginTop: "20px", textAlign: "right", fontSize: "24px", fontWeight: "bold" }}>
                Celkem: {total} Kč
            </div>

            <Link to="/" style={{ display: "inline-block", marginTop: "20px", color: "blue" }}>
                ← Zpět do obchodu
            </Link>
        </>
      )}
    </div>
  );
}