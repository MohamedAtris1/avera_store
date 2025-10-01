import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const price = product.price || 0;
  const discount = product.discountPercentage || 0;
  const finalPrice = +(price * (1 - discount / 100)).toFixed(2);

  return (
    <div className="bg-white p-4 rounded shadow">
      {discount > 0 && (
        <div className="bg-red-500 text-white text-xs px-2 py-1 rounded inline-block">
          -{Math.round(discount)}%
        </div>
      )}

      <Link to={`/product/${product.id}`}>
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-40 w-full object-contain my-3"
        />
      </Link>

      <h3 className="text-sm font-medium">{product.title}</h3>

      <div className="mt-2 flex justify-between items-center">
        <div className="font-bold">${finalPrice}</div>
        {discount > 0 && (
          <div className="text-sm text-gray-500 line-through">${price}</div>
        )}
      </div>
    </div>
  );
}
