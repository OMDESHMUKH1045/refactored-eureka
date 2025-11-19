
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

const ProductsPage = () => {
  const categories = ['Snacks', 'Sweets', 'Festive Combos'];

  return (
    <div className="bg-beige">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold text-center text-dark-text mb-12">Our Products</h1>
        {categories.map(category => (
          <section key={category} className="mb-12">
            <h2 className="text-3xl font-bold text-dark-text mb-8">{category}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {products.filter(p => p.category === category).map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
};

export default ProductsPage;
