import axios from "axios";

const handleConfirmOrder = async() => {
    if (cart.length === 0) return alert("আপনার কার্ট খালি!");

    if (!formData.name || !formData.phone || !formData.address) {
        return alert("সব তথ্য দিন");
    }

    const orderData = {
        customer: formData,
        items: cart,
        totalPrice: totalPrice
    };

    try {
        const response = await axios.post(
            "http://localhost:5000/api/orders",
            orderData
        );

        if (response.data.success) {
            alert("অর্ডার সফল হয়েছে! ID: " + response.data.orderId);
        }

    } catch (error) {
        console.error(error);
        alert("অর্ডার ব্যর্থ হয়েছে");
    }
};