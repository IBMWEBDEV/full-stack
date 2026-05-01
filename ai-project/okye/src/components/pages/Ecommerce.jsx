import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom'; // এটি অবশ্যই ইমপোর্ট করতে হবে
import one from "../../assets/one.png"
import two from "../../assets/two.png"
import three from "../../assets/three.png"

const products = [
  { id: 1, name: "Premium Headphone", price: 1200, img: one },
  { id: 2, name: "Smart Watch", price: 2500, img: two },
  { id: 3, name: "Wireless Mouse", price: 800, img: three },
];

const Ecommerce = () => {
  const { addToCart, cartCount } = useCart();

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Header with Navigation Link */}
      <header className="bg-white shadow-sm p-4 sticky top-0 z-10">
        <div className="container mx-auto flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-blue-600">E-Shop</Link>
          
          {/* এই অংশটি খেয়াল করুন: span এর বদলে Link ব্যবহার করা হয়েছে */}
          <Link to="/checkout" className="relative cursor-pointer p-2 hover:bg-gray-100 rounded-full transition">
            <span className="text-2xl">🛒</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </header>

      {/* Product Grid */}
      <main className="container mx-auto px-4 py-10">
        <h2 className="text-3xl font-bold mb-8 text-center text-slate-800">Our Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map(product => (
            <div key={product.id} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300">
              <img 
                src={product.img} 
                alt={product.name} 
                className="w-full h-48 object-contain rounded-xl mb-4 bg-gray-50" 
              />
              <h3 className="text-xl font-semibold text-slate-700">{product.name}</h3>
              <p className="text-blue-600 font-bold text-lg mb-4">৳ {product.price}</p>
              <button 
                onClick={() => addToCart(product)}
                className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 active:scale-95 transition-all font-medium shadow-md shadow-blue-200"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Ecommerce;