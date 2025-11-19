
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-soft-neutral text-dark-text mt-12">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left mb-6 md:mb-0">
            <h3 className="text-xl font-bold font-quicksand">Sandhya Gruhudyog</h3>
            <p className="mt-2">Fresh homemade snacks & sweets crafted with love.</p>
          </div>
          <div className="flex space-x-6">
            <Link href="tel:+91XXXXXXXXXX" className="hover:text-deep-orange transition-colors">
              Phone
            </Link>
            <Link href="https://wa.me/91XXXXXXXXXX" target="_blank" className="hover:text-deep-orange transition-colors">
              WhatsApp
            </Link>
            <Link href="https://instagram.com/sandhya_gruhudyog" target="_blank" className="hover:text-deep-orange transition-colors">
              Instagram
            </Link>
          </div>
        </div>
        <div className="mt-8 border-t border-dark-text pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Sandhya Gruhudyog. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
