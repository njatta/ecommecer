import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import ProductDetails from "./pages/ProductDetails";
import Products from "./components/ProductList";
import ProductCard from "./components/ProductCard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/login" element={<Login />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/productcard" element={<ProductCard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;