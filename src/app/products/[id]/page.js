
'use client';

import { useParams } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { products } from '@/data/products';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';

const ProductDetailPage = () => {
  const { id } = useParams();
  const product = products.find(p => p.id.toString() === id);
  const { addToCart } = useCart();

  if (!product) {
    return (
      <div className="bg-beige">
        <Header />
        <main className="container mx-auto px-6 py-12 text-center">
          <h1 className="text-4xl font-bold text-dark-text">Product not found</h1>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-beige">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="relative h-96">
            <Image
              src={product.image}
              alt={product.name}
              layout="fill"
              objectFit="cover"
              className="rounded-lg"
            />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-dark-text">{product.name}</h1>
            <p className="mt-4 text-2xl text-deep-orange">₹{product.price} / {product.weight}</p>
            <p className="mt-6 text-lg text-dark-text">{product.description}</p>
            <div className="mt-6">
              <h2 className="text-2xl font-bold text-dark-text">Ingredients</h2>
              <ul className="list-disc list-inside mt-2 text-dark-text">
                {product.ingredients.map(ingredient => (
                  <li key={ingredient}>{ingredient}</li>
                ))}
              </ul>
            </div>
            <button
              onClick={() => addToCart(product)}
              className="mt-8 w-full bg-yellow text-dark-text py-3 rounded-full text-lg hover:bg-deep-orange hover:text-white transition-colors"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetailPage;
