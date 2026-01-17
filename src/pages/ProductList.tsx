import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import useStore from '../store';
import ChatWidget from '../chat/ChatWidget';
import { useProducts } from '../hooks/useProducts';

const ProductList: React.FC = () => {
  const { category } = useParams();
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const wishlist = useStore((state) => state.wishlist);
  const { products, loading, error } = useProducts();
  // console.log(products)
  if (loading) return <p>Loading products...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  let filteredProducts;
  if(category==="all"){
  filteredProducts = products;
  }
  else{
  filteredProducts = products.filter(
    (product) => product.category.toLowerCase() === category
  );
}
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
        Products in {category}
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          
          <div key={product.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
            <Link to={`/product/${product.id}`}>
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
            </Link>
            <div className="p-4">
              <Link to={`/product/${product.id}`}>
                <h2 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                  {product.name}
                </h2>
              </Link>
              <p className="text-gray-600 dark:text-gray-300 mb-2">${product.price}</p>
              <div className="flex items-center justify-between">
                <button
                  className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
                  onClick={() => useStore.getState().addToCart(product)}
                >
                  Add to Cart
                </button>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-2 rounded-full ${
                    wishlist.includes(product.id)
                      ? 'text-red-500 hover:text-red-600'
                      : 'text-gray-400 hover:text-gray-500'
                  }`}
                >
                  <Heart className="h-6 w-6" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <ChatWidget/>
    </div>
  );
};

export default ProductList;
