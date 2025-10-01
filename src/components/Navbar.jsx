import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { getProducts } from "../api/api";
import logo from "../images/logo.png"; // استيراد الصورة مباشرة

export default function Navbar() {
  const [mobile, setMobile] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [loading, setLoading] = useState(false);
  const { cart, removeFromCart, updateQuantity } = useCart();
  const navigate = useNavigate();

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Search products
  useEffect(() => {
    if (searchTerm.length < 2) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }

    const search = async () => {
      setLoading(true);
      try {
        const products = await getProducts(100);
        const filtered = products.filter(
          (product) =>
            product.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.category
              ?.toLowerCase()
              .includes(searchTerm.toLowerCase()) ||
            product.brand?.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setSearchResults(filtered.slice(0, 5));
        setShowResults(true);
      } catch (error) {
        console.error("Search error:", error);
        setSearchResults([]);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(search, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
      setShowResults(false);
      setSearchTerm("");
      setMobile(false);
    }
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const closeDropdowns = (e) => {
      if (!e.target.closest(".search-container")) setShowResults(false);
      if (!e.target.closest(".cart-container")) setShowCart(false);
    };

    document.addEventListener("click", closeDropdowns);
    return () => document.removeEventListener("click", closeDropdowns);
  }, []);

  const changeQuantity = (id, qty) => {
    if (qty < 1) removeFromCart(id);
    else updateQuantity(id, qty);
  };

  const menuItems = [
    { path: "/", label: "Home" },
    { path: "/products", label: "Products", dropdown: true },
    { path: "/contact", label: "Contact" },
  ];

  // التصنيفات المعدلة لتتطابق مع App.jsx
  const categories = [
    {
      name: "Women's Fashion",
      path: "/products/women",
    },
    {
      name: "Men's Fashion",
      path: "/products/men",
    },
    {
      name: "Kids & Toys",
      path: "/products/kids",
    },
    {
      name: "Accessories",
      path: "/products/accessories",
    },
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 flex items-center justify-between py-4">
        {/* Logo & Mobile Menu */}
        <div className="flex items-center gap-5 flex-1 md:flex-none">
          <button
            className="md:hidden text-2xl p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            onClick={() => setMobile(!mobile)}
          >
            ☰
          </button>

          <Link
            to="/"
            className="flex items-center gap-3 no-underline group transition-all duration-300 hover:scale-105"
          >
            <div className="flex items-center">
              <img
                src={logo}
                alt="Avera Logo"
                className="h-12 w-auto object-contain drop-shadow-lg transition-all duration-300 group-hover:drop-shadow-xl"
                onError={(e) => {
                  console.error("Logo image failed to load");
                  e.target.style.display = "none";
                }}
              />
            </div>
            <span className="font-bold text-2xl tracking-wide text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
              Avera
            </span>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-xl mx-6 lg:mx-10 relative search-container">
          <form onSubmit={handleSearch} className="w-full">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onFocus={() => searchTerm.length >= 2 && setShowResults(true)}
                className="w-full pl-12 pr-6 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-500">
                🔍
              </div>

              {/* Search Results */}
              {showResults && (
                <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-2xl shadow-2xl mt-3 z-50">
                  {loading ? (
                    <div className="p-4 text-center">Searching...</div>
                  ) : searchResults.length > 0 ? (
                    <>
                      <div className="p-3 border-b bg-gray-50">
                        <div className="text-sm font-semibold">
                          Found {searchResults.length} products
                        </div>
                      </div>
                      <div className="max-h-80 overflow-y-auto">
                        {searchResults.map((product) => (
                          <Link
                            key={product.id}
                            to={`/product/${product.id}`}
                            className="flex items-center gap-3 p-3 hover:bg-blue-50 border-b"
                            onClick={() => setShowResults(false)}
                          >
                            <img
                              src={product.thumbnail}
                              alt={product.title}
                              className="w-10 h-10 object-cover rounded"
                            />
                            <div className="flex-1">
                              <div className="font-medium text-sm">
                                {product.title}
                              </div>
                              <div className="text-xs text-gray-500">
                                ${product.price}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <div className="p-3 border-t bg-gray-50">
                        <button
                          type="submit"
                          className="w-full bg-blue-600 text-white py-2 rounded-lg"
                        >
                          View all results for "{searchTerm}"
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="p-4 text-center">No products found</div>
                  )}
                </div>
              )}
            </div>
          </form>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {menuItems.map((item) =>
            item.dropdown ? (
              <div key={item.path} className="group relative">
                <Link
                  to={item.path}
                  className="text-gray-700 hover:text-blue-600 flex items-center gap-2 px-3 py-2"
                >
                  {item.label} <span className="text-xs">▾</span>
                </Link>
                <div className="absolute left-0 top-full mt-2 hidden group-hover:block bg-white shadow-xl rounded-2xl p-4 min-w-48 z-50">
                  <div className="space-y-3">
                    {categories.map((cat) => (
                      <div key={cat.path}>
                        <h4 className="font-semibold text-blue-600 text-sm mb-2">
                          {cat.name}
                        </h4>
                        <Link
                          to={cat.path}
                          className="text-sm hover:text-blue-500 block"
                        >
                          All Products
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.path}
                to={item.path}
                className="text-gray-700 hover:text-blue-600 px-3 py-2"
              >
                {item.label}
              </Link>
            )
          )}
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-5 justify-end md:flex-none">
          <button className="md:hidden text-xl p-2">🔍</button>

          <div className="cart-container relative">
            <button
              onClick={() => setShowCart(!showCart)}
              className="relative text-xl p-2 hover:text-blue-600"
            >
              🛒
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Cart Dropdown */}
            {showCart && (
              <div className="absolute right-0 top-full mt-2 w-80 bg-white border rounded-2xl shadow-2xl z-50">
                <div className="p-4 border-b">
                  <h3 className="font-semibold">Shopping Cart</h3>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {cart.length === 0 ? (
                    <div className="p-6 text-center">Your cart is empty</div>
                  ) : (
                    <div className="p-4">
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-3 py-3 border-b"
                        >
                          <img
                            src={item.thumbnail}
                            alt={item.title}
                            className="w-12 h-12 object-cover rounded"
                          />
                          <div className="flex-1">
                            <div className="font-medium text-sm">
                              {item.title}
                            </div>
                            <div className="text-xs text-gray-500">
                              {item.qty} x ${item.price}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() =>
                                changeQuantity(item.id, item.qty - 1)
                              }
                              className="w-6 h-6 border rounded"
                            >
                              -
                            </button>
                            <span className="text-sm w-6 text-center">
                              {item.qty}
                            </span>
                            <button
                              onClick={() =>
                                changeQuantity(item.id, Number(item.qty) + 1)
                              }
                              className="w-6 h-6 border rounded"
                            >
                              +
                            </button>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                {cart.length > 0 && (
                  <div className="p-4 border-t">
                    <div className="flex justify-between mb-4">
                      <span>Subtotal:</span>
                      <span className="font-bold">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <Link
                        to="/cart"
                        className="bg-gray-200 text-center py-2 rounded-lg"
                        onClick={() => setShowCart(false)}
                      >
                        View Cart
                      </Link>
                      <Link
                        to="/checkout"
                        className="bg-blue-600 text-white text-center py-2 rounded-lg"
                        onClick={() => setShowCart(false)}
                      >
                        Checkout
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <Link
            to="/login"
            className="text-gray-700 hover:text-blue-600 px-4 py-2"
          >
            Login
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobile && (
        <div className="bg-white border-t md:hidden">
          <div className="p-4 border-b">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full p-3 border rounded-full"
            />
          </div>
          <div className="py-2">
            {menuItems.flatMap((item) =>
              item.dropdown ? (
                categories.map((cat) => (
                  <Link
                    key={cat.path}
                    to={cat.path}
                    className="block px-6 py-3 hover:bg-blue-50 border-b"
                    onClick={() => setMobile(false)}
                  >
                    {cat.name}
                  </Link>
                ))
              ) : (
                <Link
                  key={item.path}
                  to={item.path}
                  className="block px-6 py-3 hover:bg-blue-50 border-b"
                  onClick={() => setMobile(false)}
                >
                  {item.label}
                </Link>
              )
            )}
          </div>
          <div className="p-4 bg-gray-50 grid grid-cols-2 gap-3">
            <Link
              to="/login"
              className="bg-blue-600 text-white text-center py-2 rounded-lg"
              onClick={() => setMobile(false)}
            >
              Login
            </Link>
            <Link
              to="/cart"
              className="bg-gray-200 text-center py-2 rounded-lg"
              onClick={() => setMobile(false)}
            >
              Cart ({totalItems})
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
