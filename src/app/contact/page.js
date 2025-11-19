
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const ContactPage = () => {
  return (
    <div className="bg-beige">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold text-center text-dark-text mb-12">Contact Us</h1>
        <div className="max-w-lg mx-auto bg-white p-8 rounded-lg shadow-md">
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-dark-text">Phone</h2>
              <a href="tel:+91XXXXXXXXXX" className="text-lg text-deep-orange hover:underline">+91-XXXXXXXXXX</a>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-dark-text">WhatsApp</h2>
              <a href="https://wa.me/91XXXXXXXXXX" target="_blank" className="text-lg text-deep-orange hover:underline">+91-XXXXXXXXXX</a>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-dark-text">Instagram</h2>
              <a href="https://instagram.com/sandhya_gruhudyog" target="_blank" className="text-lg text-deep-orange hover:underline">@sandhya_gruhudyog</a>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-dark-text">Operating Hours</h2>
              <p className="text-lg text-dark-text">Mon – Sat: 9 AM to 7 PM</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;
