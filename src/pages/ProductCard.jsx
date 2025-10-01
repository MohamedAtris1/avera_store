import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const price = product.price || 0;
  const disc = product.discountPercentage || 0;
  const final = +(price * (1 - disc / 100)).toFixed(2);

  return (
    <div className="border rounded-lg p-4 flex flex-col shadow-sm hover:shadow-md transition">
      <Link to={`/product/${product.id}`} className="flex-1">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-40 object-contain mb-3"
        />
        <h3 className="font-semibold text-black text-sm line-clamp-2">
          {product.title}
        </h3>
      </Link>

      <div className="mt-2">
        <div className="flex items-center gap-2">
          <span className="font-bold text-black">${final}</span>
          {disc > 0 && (
            <>
              <span className="text-xs text-red-500">-{Math.round(disc)}%</span>
              <span className="text-xs text-gray-500 line-through">
                ${price}
              </span>
            </>
          )}
        </div>
      </div>

      <button
        className="mt-3 bg-blue-600 text-white text-sm px-3 py-2 rounded hover:bg-blue-700 transition"
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}
