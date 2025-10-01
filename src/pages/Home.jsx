import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import HeroSlider from "../components/HeroSlider";
import { getProducts, getCategories } from "../api/api";
import { useCart } from "../context/CartContext";

// ProductCard component منفصل خارج الـ Home
const ProductCard = React.memo(
  ({ product, isFlashSale = false, addToCart }) => {
    const price = product.price || 0;
    const discount = product.discountPercentage || 0;
    const finalPrice = +(price * (1 - discount / 100)).toFixed(2);

    return (
      <div
        className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 ${
          isFlashSale ? "border-2 border-red-200" : "border border-gray-200"
        }`}
      >
        <Link to={`/product/${product.id}`} className="block">
          <div className="relative overflow-hidden">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-48 object-contain p-2"
            />
            {discount > 0 && (
              <div
                className={`absolute top-2 left-2 text-white px-2 py-1 rounded text-sm font-bold ${
                  isFlashSale ? "bg-red-500 animate-pulse" : "bg-green-500"
                }`}
              >
                -{Math.round(discount)}%
              </div>
            )}
          </div>
        </Link>

        <div className="p-4">
          <Link to={`/product/${product.id}`}>
            <h3 className="font-semibold text-gray-800 text-sm mb-2 hover:text-blue-600 line-clamp-2">
              {product.title}
            </h3>
          </Link>

          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span
                className={`font-bold text-lg ${
                  isFlashSale ? "text-red-600" : "text-gray-900"
                }`}
              >
                ${finalPrice}
              </span>
              {discount > 0 && (
                <span className="text-sm text-gray-500 line-through">
                  ${price}
                </span>
              )}
            </div>
            <div className="flex text-yellow-400 text-sm">
              {"★".repeat(Math.round(product.rating || 4))}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              className={`flex-1 text-white py-2 rounded font-medium transition-colors duration-200 ${
                isFlashSale
                  ? "bg-red-600 hover:bg-red-700"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
            <Link
              to={`/product/${product.id}`}
              className="bg-gray-100 text-gray-800 px-4 py-2 rounded font-medium hover:bg-gray-200 transition-colors duration-200 text-center"
            >
              View
            </Link>
          </div>
        </div>
      </div>
    );
  }
);

// بيانات الفئات الواقعية مع أيقونات وألوان
const realisticCategories = [
  {
    name: "electronics",
    title: "Electronics",
    icon: "📱",
    description: "Smartphones & Gadgets",
    color: "from-blue-50 to-cyan-50",
    hoverColor: "hover:from-blue-100 hover:to-cyan-100",
  },
  {
    name: "fashion",
    title: "Fashion",
    icon: "👕",
    description: "Clothing & Accessories",
    color: "from-pink-50 to-purple-50",
    hoverColor: "hover:from-pink-100 hover:to-purple-100",
  },
  {
    name: "home-kitchen",
    title: "Home & Kitchen",
    icon: "🏠",
    description: "Home Essentials",
    color: "from-green-50 to-emerald-50",
    hoverColor: "hover:from-green-100 hover:to-emerald-100",
  },
  {
    name: "beauty",
    title: "Beauty",
    icon: "💄",
    description: "Cosmetics & Care",
    color: "from-rose-50 to-pink-50",
    hoverColor: "hover:from-rose-100 hover:to-pink-100",
  },
  {
    name: "sports",
    title: "Sports",
    icon: "⚽",
    description: "Fitness & Outdoor",
    color: "from-orange-50 to-red-50",
    hoverColor: "hover:from-orange-100 hover:to-red-100",
  },
  {
    name: "books",
    title: "Books",
    icon: "📚",
    description: "Books & Stationery",
    color: "from-yellow-50 to-amber-50",
    hoverColor: "hover:from-yellow-100 hover:to-amber-100",
  },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [flashSaleProducts, setFlashSaleProducts] = useState([]);
  const [timeLeft, setTimeLeft] = useState({
    hours: 24,
    minutes: 59,
    seconds: 59,
  });
  const [isLoading, setIsLoading] = useState(true);
  const { addToCart } = useCart();

  // تحميل البيانات مرة واحدة فقط
  useEffect(() => {
    console.log("🔄 Home component mounted - Loading data");

    let isMounted = true;
    setIsLoading(true);

    const loadData = async () => {
      try {
        console.log("📦 Fetching all products...");
        const allProducts = await getProducts(50); // نجيب 50 منتج فقط

        if (!isMounted) return;

        console.log(`✅ Got ${allProducts.length} products from API`);

        // Featured Products - أول 8 منتجات
        const featuredProducts = allProducts
          .slice(0, 8)
          .map((product, index) => ({
            ...product,
            uniqueId: `featured-${product.id}-${index}`,
          }));

        // Categories
        console.log("📂 Fetching categories...");
        const categoriesData = await getCategories();

        if (!isMounted) return;

        // Flash Sale Products - منتجات عليها خصم كبير
        const flashSale = allProducts
          .filter((product) => product.discountPercentage > 10) // خصم أقل علشان نجيب منتجات أكتر
          .slice(0, 8)
          .map((product, index) => ({
            ...product,
            uniqueId: `flashsale-${product.id}-${index}`,
          }));

        console.log(
          `🎯 Setting state - Featured: ${
            featuredProducts.length
          }, Flash Sale: ${flashSale.length}, Categories: ${
            categoriesData?.length || 0
          }`
        );

        if (isMounted) {
          setFeatured(featuredProducts);
          setCategories(categoriesData?.slice(0, 6) || []);
          setFlashSaleProducts(flashSale);
          setIsLoading(false);
          console.log("🏠 Home page data loaded successfully");
        }
      } catch (error) {
        console.error("❌ Error loading home page data:", error);
        if (isMounted) {
          setFeatured([]);
          setCategories([]);
          setFlashSaleProducts([]);
          setIsLoading(false);
        }
      }
    };

    loadData();

    return () => {
      console.log("🧹 Home component unmounted - Cleaning up");
      isMounted = false;
    };
  }, []); // Empty dependency array - يحمل مرة واحدة فقط

  // Flash Sale Timer - منفصل تماماً
  useEffect(() => {
    console.log("⏰ Starting flash sale timer");

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              // إعادة الضبط
              hours = 24;
              minutes = 59;
              seconds = 59;
            }
          }
        }

        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => {
      console.log("⏰ Clearing flash sale timer");
      clearInterval(timer);
    };
  }, []);

  const formatTime = (time) => (time < 10 ? `0${time}` : time);

  // Loading State
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading Shopwise...</p>
          <p className="text-sm text-gray-500 mt-2">
            Please wait while we load amazing products for you
          </p>
        </div>
      </div>
    );
  }

  console.log("🎨 Rendering Home page with data");

  return (
    <div className="overflow-hidden">
      <HeroSlider />

      {/* Categories Section - محسنة بمحتوى واقعي */}
      <section className="container mx-auto py-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-blue-600 mb-2">
            Shop By Category
          </h2>
          <p className="text-gray-600">
            Discover our amazing product collections
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {realisticCategories.map((category, index) => (
            <Link
              key={`category-${category.name}-${index}`}
              to={`/products/${category.name}`} // تغيير هنا علشان يروح للـ ShopCategory
              className="group bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-blue-300 transform hover:-translate-y-1"
            >
              <div
                className={`h-24 bg-gradient-to-br ${category.color} ${category.hoverColor} flex items-center justify-center group-hover:scale-105 transition-all duration-300 rounded-t-lg`}
              >
                <span className="text-3xl">{category.icon}</span>
              </div>
              <div className="p-3 text-center">
                <h3 className="font-semibold text-gray-800 text-sm mb-1">
                  {category.title}
                </h3>
                <p className="text-xs text-gray-600 mt-1 group-hover:text-blue-600 transition-colors">
                  {category.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Flash Sale Section */}
      <section className="bg-gradient-to-r from-red-50 to-orange-50 py-12">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
            <div className="text-center md:text-left">
              <h2 className="text-4xl font-bold text-red-600 mb-2">
                ⚡ Flash Sale
              </h2>
              <p className="text-gray-600 text-lg">
                Limited time offers! Don't miss out
              </p>
            </div>

            <div className="bg-red-600 text-white px-6 py-4 rounded-xl shadow-lg">
              <div className="text-center mb-2 text-sm font-medium">
                Time Left
              </div>
              <div className="flex gap-3 items-center">
                <div className="text-center">
                  <div className="text-2xl font-bold bg-red-700 px-3 py-2 rounded">
                    {formatTime(timeLeft.hours)}
                  </div>
                  <div className="text-xs mt-1">Hours</div>
                </div>
                <div className="text-2xl font-bold text-red-200">:</div>
                <div className="text-center">
                  <div className="text-2xl font-bold bg-red-700 px-3 py-2 rounded">
                    {formatTime(timeLeft.minutes)}
                  </div>
                  <div className="text-xs mt-1">Minutes</div>
                </div>
                <div className="text-2xl font-bold text-red-200">:</div>
                <div className="text-center">
                  <div className="text-2xl font-bold bg-red-700 px-3 py-2 rounded">
                    {formatTime(timeLeft.seconds)}
                  </div>
                  <div className="text-xs mt-1">Seconds</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {flashSaleProducts.map((product) => (
              <ProductCard
                key={product.uniqueId}
                product={product}
                isFlashSale={true}
                addToCart={addToCart}
              />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/products"
              className="bg-red-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-red-700 transition-colors duration-200 inline-block shadow-lg hover:shadow-xl"
            >
              View All Sale Items →
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto py-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-green-600 mb-2">
            Featured Products
          </h2>
          <p className="text-gray-600">Handpicked items just for you</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard
              key={product.uniqueId}
              product={product}
              addToCart={addToCart}
            />
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="container mx-auto py-12">
        <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-8 text-center text-white shadow-xl">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl mb-6 opacity-90">
            Get exclusive deals and offers
          </p>
          <div className="flex max-w-md mx-auto bg-white rounded-lg overflow-hidden shadow-lg">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 text-gray-800 focus:outline-none"
              onKeyPress={(e) => {
                if (e.key === "Enter") e.preventDefault();
              }}
            />
            <button
              type="button"
              className="bg-blue-600 px-6 py-3 font-bold hover:bg-blue-700 transition-colors duration-200"
              onClick={(e) => {
                e.preventDefault();
                alert("Thank you for subscribing!");
              }}
            >
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
