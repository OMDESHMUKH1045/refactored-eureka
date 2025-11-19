
import Link from 'next/link';
import Image from 'next/image';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-beige rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
      <Link href={`/products/${product.id}`}>
        <div className="relative h-48 w-full">
          <Image
            src={product.image}
            alt={product.name}
            layout="fill"
            objectFit="cover"
          />
        </div>
        <div className="p-4">
          <h3 className="text-lg font-bold text-dark-text">{product.name}</h3>
          <p className="mt-2 text-dark-text">₹{product.price} / {product.weight}</p>
          <button className="mt-4 w-full bg-yellow text-dark-text py-2 rounded-full hover:bg-deep-orange hover:text-white transition-colors">
            View Details
          </button>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
