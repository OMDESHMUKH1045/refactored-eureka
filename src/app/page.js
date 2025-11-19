
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { aboutUsContent, testimonials } from '@/data/content';

export default function Home() {
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="bg-beige">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-yellow text-center py-20">
          <div className="container mx-auto px-6">
            <h1 className="text-4xl font-bold text-dark-text mb-4">
              Fresh homemade snacks & sweets crafted with love, purity, and authentic Maharashtrian flavor.
            </h1>
            <p className="text-lg text-dark-text">
              Experience the taste of tradition, delivered to your doorstep.
            </p>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center text-dark-text mb-8">Featured Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-soft-neutral py-16">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center text-dark-text mb-8">What Our Customers Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {testimonials.map(testimonial => (
                <div key={testimonial.id} className="bg-beige p-6 rounded-lg shadow-md">
                  <p className="text-dark-text">"{testimonial.quote}"</p>
                  <p className="mt-4 font-bold text-right text-deep-orange">- {testimonial.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Brand Story */}
        <section className="py-16">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-dark-text mb-4">Our Story</h2>
            <p className="max-w-3xl mx-auto text-lg text-dark-text">
              {aboutUsContent.story}
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
