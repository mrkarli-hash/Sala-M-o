import React, { useState } from 'react';
import { PRODUCTS } from '../constants';
import { Product, Category, ProductType } from '../types';
import { ShoppingBag } from 'lucide-react';

interface StoreProps {
  addToCart: (item: any) => void;
}

export const Store: React.FC<StoreProps> = ({ addToCart }) => {
  const [filter, setFilter] = useState<string>('all');

  const filteredProducts = filter === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.type === filter);

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      title: product.name,
      price: product.price,
      quantity: 1,
      category: Category.STORE
    });
    alert(`${product.name} añadido al carrito.`);
  };

  return (
    <div className="pt-20 min-h-screen bg-neutral-50 text-brand-black">
      {/* Header */}
      <div className="bg-neutral-100 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-serif mb-4 text-center">Concept Store</h1>
          <p className="text-gray-500 uppercase tracking-widest text-xs text-center">Merch • Curated Goods • Drops</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <button 
            onClick={() => setFilter('all')}
            className={`px-4 py-2 text-xs uppercase tracking-widest transition-all ${filter === 'all' ? 'bg-black text-white' : 'text-gray-500 hover:text-black border border-gray-200'}`}
          >
            Todo
          </button>
          {Object.values(ProductType).map((type) => (
            <button 
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 text-xs uppercase tracking-widest transition-all ${filter === type ? 'bg-black text-white' : 'text-gray-500 hover:text-black border border-gray-200'}`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-4">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {product.isLimited && (
                  <div className="absolute top-0 right-0 bg-black text-white text-xs uppercase font-bold px-3 py-1">
                    Limited Drop
                  </div>
                )}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <button 
                    onClick={(e) => { e.stopPropagation(); handleAddToCart(product); }}
                    className="bg-white text-black px-6 py-3 uppercase text-xs font-bold tracking-widest hover:bg-black hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 shadow-xl"
                   >
                     Añadir al Carrito
                   </button>
                </div>
              </div>
              
              <div className="text-center">
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">{product.brand}</p>
                <h3 className="text-lg font-serif font-medium text-black mb-2 group-hover:underline decoration-1 underline-offset-4">{product.name}</h3>
                <p className="text-sm font-bold">{product.price}€</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
