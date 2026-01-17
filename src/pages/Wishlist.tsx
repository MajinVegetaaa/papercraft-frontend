import React from 'react';
import useStore from '../store';

const Wishlist: React.FC = () => {
  const wishlist = useStore((state) => state.wishlist);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>
      {wishlist.length === 0 ? (
        <p>Your wishlist is empty</p>
      ) : (
        <p>Wishlist items will be displayed here...</p>
      )}
    </div>
  );
};

export default Wishlist;