import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProduct } from "../api/api";
import { useCart } from "../context/CartContext";

export default function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    getProduct(id).then(setProduct);
  }, [id]);

  if (!product) {
    return (
      <div className="container mx-auto p-4">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  const price = product.price || 0;
  const discount = product.discountPercentage || 0;
  const finalPrice = +(price * (1 - discount / 100)).toFixed(2);

  return (
    <div className="container mx-auto p-4 grid md:grid-cols-2 gap-8">
      
      {/* Product Images */}
      <div>
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-80 object-contain"
        />
        <div className="flex gap-2 mt-4">
          {product.images?.slice(0, 4).map((image, index) => (
            <img 
              key={index} 
              src={image} 
              className="w-16 h-16 object-contain border rounded"
              alt={`${product.title} ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Product Details */}
      <div>
        <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
        <div className="text-gray-600 mb-4">
          {product.brand} • {product.category}
        </div>

        <div className="flex items-center gap-3 mb-4">
          <div className="text-2xl font-bold text-blue-600">${finalPrice}</div>
          {discount > 0 && (
            <>
              <div className="bg-red-500 text-white px-2 py-1 rounded text-sm">
                -{Math.round(discount)}%
              </div>
              <div className="text-gray-500 line-through">${price}</div>
            </>
          )}
        </div>

        <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>

        <div className="flex gap-3">
          <button
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
          <button className="border border-gray-300 px-6 py-2 rounded hover:bg-gray-50">
            Wishlist
          </button>
        </div>

        {/* Additional Info */}
        <div className="mt-6 space-y-2 text-sm text-gray-600">
          <div>Rating: ⭐ {product.rating}/5</div>
          <div>Stock: {product.stock} items available</div>
        </div>
      </div>
    </div>
  );
}