import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Shop from './Shop';
import Cart from './Cart';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Když je adresa "/", ukaž Obchod */}
        <Route path="/" element={<Shop />} />
        
        {/* Když je adresa "/cart", ukaž Košík */}
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;