import React, { useEffect, useState } from "react";
import { getRandomProducts } from "../api/api";

export default function FlashSale() {
  const [items, setItems] = useState([]);
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    getRandomProducts(6).then(setItems);

    const key = "flash_v3";
    let expiryTime = sessionStorage.getItem(key);

    if (!expiryTime) {
      expiryTime = Date.now() + 24 * 3600 * 1000;
      sessionStorage.setItem(key, expiryTime);
    }

    setTimeLeft(expiryTime - Date.now());
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1000 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  function formatTime(ms) {
    if (ms <= 0) return "Expired";

    const seconds = Math.floor(ms / 1000);
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${hours}h ${minutes}m ${secs}s`;
  }

  if (items.length === 0) return null;

  return (
    <section className="container mx-auto my-8">
      <div className="bg-white p-6 rounded shadow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold">Flash Sale</h3>
          <div className="text-red-600">{formatTime(timeLeft)}</div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {items.map((item) => (
            <div key={item.id} className="bg-gray-50 p-3 rounded">
              <img
                src={item.thumbnail}
                className="h-28 object-contain mx-auto"
                alt={item.title}
              />
              <div className="text-sm mt-2 text-black">{item.title}</div>
              <div className="text-sm text-gray-500">${item.price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
