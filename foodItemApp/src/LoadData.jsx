import { useEffect, useState } from "react";
import { ProductCard } from "./ProductCard";

export const LoadData = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    let data = fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container">
      {products.map((product) => {
        return (
          <ProductCard
            title={product.title}
            price={product.price}
            image={product.image}
            description={product.description}
          />
        );
      })}
    </div>
  );
};
