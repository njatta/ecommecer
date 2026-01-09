import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      {products.map(p => (
        <div key={p.id}>
          <h4>{p.title}</h4>
          <p>${p.price}</p>
          <Link to={`/product/${p.id}`}>View</Link>
        </div>
      ))}
    </div>
  );
}