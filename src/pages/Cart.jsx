import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, updateQty, removeFromCart, total } = useCart();

  if (cart.length === 0) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Shopping Cart</h1>
        <p>Your cart is empty</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Shopping Cart</h1>

      <div className="grid gap-4">
        {cart.map((item) => (
          <div key={item.id} className="flex items-center gap-4 border-b pb-4">
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-20 h-20 object-contain"
            />

            <div className="flex-1">
              <h2 className="font-bold">{item.title}</h2>
              <p className="text-gray-600">${item.price}</p>

              <div className="flex items-center gap-2 mt-2">
                <button
                  onClick={() => updateQty(item.id, item.qty - 1)}
                  disabled={item.qty <= 1}
                  className="px-2 border rounded"
                >
                  -
                </button>
                <span className="w-8 text-center">{item.qty}</span>
                <button
                  onClick={() => updateQty(item.id, item.qty + 1)}
                  className="px-2 border rounded"
                >
                  +
                </button>
              </div>
            </div>

            <div className="font-bold">
              ${(item.price * item.qty).toFixed(2)}
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 ml-4"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 text-right">
        <h2 className="text-xl font-bold">Total: ${total.toFixed(2)}</h2>
      </div>
    </div>
  );
}
