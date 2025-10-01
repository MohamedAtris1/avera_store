import React, { useEffect, useState } from "react";
import { getRandomProducts } from "../api/api";

export default function HeroSlider() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    getRandomProducts(6).then(setItems);
  }, []);

  if (items.length === 0) return null;

  return (
    <div className="container mx-auto mb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white p-6 rounded-lg flex items-center gap-4"
          >
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">{item.title}</h2>
              <p className="mb-3">
                {(item.description || "").slice(0, 120)}...
              </p>
              <a
                href={`/product/${item.id}`}
                className="bg-white text-blue-600 px-4 py-2 rounded inline-block"
              >
                Shop Now
              </a>
            </div>
            <div className="w-48 flex-shrink-0">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="object-contain h-36 w-full"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
