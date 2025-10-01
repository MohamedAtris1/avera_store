import React, { useEffect, useState } from "react";
import { getProducts } from "../api/api";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("default");

  // جلب المنتجات الأولى
  useEffect(() => {
    setLoading(true);
    getProducts(20)
      .then((data) => {
        setItems(data || []);
        setHasMore(data.length === 20);
      })
      .catch((error) => {
        console.error("Error:", error);
        setItems([]);
      })
      .finally(() => setLoading(false));
  }, []);

  // تحميل المزيد من المنتجات
  const loadMore = () => {
    if (loadingMore || !hasMore) return;

    setLoadingMore(true);
    getProducts(20)
      .then((newProducts) => {
        setItems((prev) => [...prev, ...newProducts]);
        setHasMore(newProducts.length === 20);
      })
      .catch((error) => {
        console.error("Error loading more:", error);
      })
      .finally(() => setLoadingMore(false));
  };

  // فلترة وترتيب المنتجات
  const filteredItems = items
    .filter(
      (item) =>
        item.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.brand?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "name":
          return a.title?.localeCompare(b.title);
        default:
          return 0;
      }
    });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-600 mb-2">
            All Products
          </h1>
          <p className="text-gray-600">Browse our complete collection</p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white p-4 rounded-lg shadow-md mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                  🔍
                </div>
              </div>
            </div>

            <div className="flex gap-4 items-center">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="default">Sort by</option>
                <option value="name">Name A-Z</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>

              <div className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded">
                {filteredItems.length} products
              </div>
            </div>
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="text-center py-8">
            <div className="inline-flex items-center gap-2">
              <div className="w-6 h-6 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
              <span>Loading products...</span>
            </div>
          </div>
        ) : (
          <>
            {/* Products Grid */}
            {filteredItems.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                  {filteredItems.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Load More */}
                <div className="text-center">
                  {loadingMore ? (
                    <div className="inline-flex items-center gap-2 py-4">
                      <div className="w-5 h-5 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                      <span>Loading more...</span>
                    </div>
                  ) : hasMore ? (
                    <button
                      onClick={loadMore}
                      className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700"
                    >
                      Load More Products
                    </button>
                  ) : (
                    <div className="py-4 text-gray-600">
                      All products loaded! ({filteredItems.length} products)
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="text-center py-8">
                <div className="text-4xl mb-2">😔</div>
                <h3 className="text-xl font-bold mb-2">No products found</h3>
                <p className="text-gray-600">Try different search terms</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
