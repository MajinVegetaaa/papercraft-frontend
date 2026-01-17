import { useEffect, useState } from "react";
import axios from "axios";

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: string;
  rating: number;
  image: string;
}

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios
      .get('https://papercraft-backend-production.up.railway.app/products')
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load products");
        setLoading(false);
      });
  }, []);

  return { products, loading, error };
};


