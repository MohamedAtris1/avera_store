import React from "react";

export default function MenuBanner() {
  return (
    <div className="container mx-auto my-6">
      <div className="rounded-lg overflow-hidden shadow-lg">
        <img
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1600&q=80"
          alt="menu banner"
          className="w-full h-48 object-cover"
        />
      </div>
    </div>
  );
}
