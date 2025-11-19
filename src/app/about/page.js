
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { aboutUsContent } from '@/data/content';

const AboutPage = () => {
  return (
    <div className="bg-beige">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold text-center text-dark-text mb-12">About Us</h1>
        <div className="max-w-3xl mx-auto">
          <p className="text-lg text-dark-text text-center">
            {aboutUsContent.story}
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
