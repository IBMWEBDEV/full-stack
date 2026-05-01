import { useState } from "react";
import axios from "axios";
import { useCart } from "../../context/CartContext";

const Checkout = () => {
  const { cart, cartCount } = useCart(); // CartContext থেকে ডেটা আনা

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  // টোটাল প্রাইজ ক্যালকুলেশন
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  // ইনপুট হ্যান্ডলার
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleConfirmOrder = async () => {
    // ১. ভ্যালিডেশন
    if (cart.length === 0) return alert("আপনার কার্ট খালি!");
    if (!formData.name || !formData.phone || !formData.address) {
      return alert("অনুগ্রহ করে সব তথ্য সঠিকভবে দিন (নাম, ফোন এবং ঠিকানা বাধ্যতামূলক)");
    }

    const orderData = {
      customer: formData,
      items: cart,
      totalPrice: totalPrice
    };

    try {
      // ২. ব্যাকএন্ডে ডেটা পাঠানো
      const response = await axios.post(
        "http://localhost:5000/api/orders",
        orderData
      );

      if (response.data.success) {
        alert("অর্ডার সফল হয়েছে! অর্ডার আইডি: " + response.data.orderId);
        // এখানে আপনি চাইলে কার্ট ক্লিয়ার করার ফাংশন কল করতে পারেন
      }
    } catch (error) {
      console.error("Error naming:", error.response ? error.response.data : error.message);
      alert("অর্ডার ব্যর্থ হয়েছে। সার্ভার কানেকশন চেক করুন।");
    }
  };

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <h2 className="text-2xl font-bold mb-6">Checkout</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* ফর্ম অংশ */}
        <div className="bg-white p-6 shadow rounded-lg">
          <h3 className="text-xl font-semibold mb-4">শিপিং ডিটেইলস</h3>
          <div className="space-y-4">
            <input 
              name="name" 
              placeholder="আপনার নাম" 
              className="w-full border p-2 rounded" 
              onChange={handleChange} 
            />
            <input 
              name="email" 
              placeholder="ইমেইল" 
              className="w-full border p-2 rounded" 
              onChange={handleChange} 
            />
            <input 
              name="phone" 
              placeholder="ফোন নম্বর" 
              className="w-full border p-2 rounded" 
              onChange={handleChange} 
            />
            <textarea 
              name="address" 
              placeholder="পুরো ঠিকানা" 
              className="w-full border p-2 rounded" 
              onChange={handleChange} 
            />
          </div>
        </div>

        {/* অর্ডার সামারি */}
        <div className="bg-gray-50 p-6 shadow rounded-lg">
          <h3 className="text-xl font-semibold mb-4">অর্ডার সামারি</h3>
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between mb-2 border-b pb-2">
              <span>{item.name} (x{item.qty})</span>
              <span>৳ {item.price * item.qty}</span>
            </div>
          ))}
          <div className="text-xl font-bold mt-4 flex justify-between">
            <span>মোট:</span>
            <span>৳ {totalPrice}</span>
          </div>
          
          <button 
            onClick={handleConfirmOrder}
            className="w-full bg-blue-600 text-white py-3 rounded-lg mt-6 hover:bg-blue-700 transition"
          >
            অর্ডার কনফার্ম করুন
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;