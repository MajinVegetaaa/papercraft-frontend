// src/api/products.ts
import axios from 'axios';
import { Product } from '../types';

// Fetch all products from the backend
export const fetchProducts = async (): Promise<Product[]> => {
  const { data } = await axios.get<Product[]>('http://localhost:4000/products');
  return data;
};
