import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getProducts, getCategories } from "../api/api";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";

export default function ShopCategory() {
  const { category } = useParams();
  const [allFilteredProducts, setAllFilteredProducts] = useState([]);
  const [displayedProducts, setDisplayedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const productsPerPage = 8;

  console.log("Category from URL:", category);

  // تعريف التصنيفات علشان تتوافق مع الـ Navbar والـ Home
  const allCategories = {
    // الفئات من الـ Navbar
    women: {
      title: "Women's Fashion",
      apiCategories: [
        "womens-dresses",
        "womens-shoes",
        "womens-bags",
        "womens-jewellery",
        "tops",
      ],
    },
    men: {
      title: "Men's Fashion",
      apiCategories: ["mens-shirts", "mens-shoes", "mens-watches"],
    },
    kids: {
      title: "Kids & Toys",
      apiCategories: ["tops", "home-decoration"], // استخدام تصنيفات متاحة
    },
    accessories: {
      title: "Accessories",
      apiCategories: [
        "sunglasses",
        "womens-watches",
        "mens-watches",
        "fragrances",
        "womens-bags",
      ],
    },

    // الفئات من الـ Home (Shop By Category)
    electronics: {
      title: "Electronics",
      apiCategories: [
        "smartphones",
        "laptops",
        "tablets",
        "mobile-accessories",
      ],
    },
    fashion: {
      title: "Fashion",
      apiCategories: [
        "womens-dresses",
        "womens-shoes",
        "mens-shirts",
        "mens-shoes",
        "tops",
      ],
    },
    "home-kitchen": {
      title: "Home & Kitchen",
      apiCategories: ["furniture", "home-decoration", "kitchen-accessories"],
    },
    beauty: {
      title: "Beauty",
      apiCategories: ["fragrances", "skincare", "beauty"],
    },
    sports: {
      title: "Sports",
      apiCategories: ["sports", "fitness", "outdoor"],
    },
    books: {
      title: "Books",
      apiCategories: ["books", "stationery"],
    },
  };

  // جلب البيانات الأولية
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setCurrentPage(1);

    const currentCategory = allCategories[category];
    if (!currentCategory) {
      console.log(`Category "${category}" not found in mapping`);
      navigate("/");
      return;
    }

    getProducts(100)
      .then((allProducts) => {
        if (!isMounted) return;

        // أولاً: أشوف كل التصنيفات المتاحة في الـ API
        const allAPICategories = [
          ...new Set(allProducts.map((p) => p.category)),
        ];
        console.log("ALL API CATEGORIES:", allAPICategories);

        console.log(`Looking for products in:`, currentCategory.apiCategories);

        // فلترة المنتجات حسب الـ API categories
        const filteredProducts = allProducts.filter((p) =>
          currentCategory.apiCategories.includes(p.category)
        );

        console.log(
          `Found ${filteredProducts.length} products for ${currentCategory.title}`
        );

        setAllFilteredProducts(filteredProducts);

        // عرض أول مجموعة من المنتجات
        const initialProducts = filteredProducts.slice(0, productsPerPage);
        setDisplayedProducts(initialProducts);
        setLoading(false);
      })
      .catch((error) => {
        if (!isMounted) return;
        console.error("Error:", error);
        setAllFilteredProducts([]);
        setDisplayedProducts([]);
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [category, navigate]);

  // دالة تحميل المزيد من المنتجات
  const loadMoreProducts = () => {
    setLoadingMore(true);

    setTimeout(() => {
      const nextPage = currentPage + 1;
      const nextProducts = allFilteredProducts.slice(
        0,
        nextPage * productsPerPage
      );

      setDisplayedProducts(nextProducts);
      setCurrentPage(nextPage);
      setLoadingMore(false);
    }, 500);
  };

  // حساب إذا في منتجات زيادة علشان نعرض زر Load More
  const hasMoreProducts = displayedProducts.length < allFilteredProducts.length;
  const currentCategory = allCategories[category];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4 text-center py-16">
          <div className="inline-flex items-center gap-3">
            <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            <span className="text-gray-600">
              Loading {currentCategory?.title}...
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header مع زر الرجوع */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-blue-600 hover:text-blue-800 transition-colors p-2 rounded-lg hover:bg-blue-50"
          >
            <span className="mr-2">←</span>
            Back
          </button>

          <div className="flex-1 text-center">
            <h1 className="text-3xl font-bold text-gray-800">
              {currentCategory?.title}
            </h1>
            <p className="text-gray-600 mt-2">
              Showing {displayedProducts.length} of {allFilteredProducts.length}{" "}
              products
            </p>
          </div>

          <div className="w-20"></div>
        </div>

        {displayedProducts.length > 0 ? (
          <>
            {/* شبكة المنتجات */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
              {displayedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  addToCart={addToCart}
                />
              ))}
            </div>

            {/* زر تحميل المزيد */}
            {hasMoreProducts && (
              <div className="text-center">
                <button
                  onClick={loadMoreProducts}
                  disabled={loadingMore}
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors duration-200 disabled:bg-blue-400 disabled:cursor-not-allowed flex items-center gap-2 mx-auto"
                >
                  {loadingMore ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Loading...
                    </>
                  ) : (
                    <>
                      <span>Load More Products</span>
                      <span className="text-sm bg-blue-500 px-2 py-1 rounded">
                        +{allFilteredProducts.length - displayedProducts.length}
                      </span>
                    </>
                  )}
                </button>

                {/* تقدم التحميل */}
                <div className="mt-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{
                        width: `${
                          (displayedProducts.length /
                            allFilteredProducts.length) *
                          100
                        }%`,
                      }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    {displayedProducts.length} of {allFilteredProducts.length}{" "}
                    products loaded
                  </p>
                </div>
              </div>
            )}

            {/* رسالة عندما نوصل لآخر منتج */}
            {!hasMoreProducts && allFilteredProducts.length > 0 && (
              <div className="text-center py-8">
                <div className="text-green-600 text-lg font-semibold mb-2">
                  🎉 All products loaded!
                </div>
                <p className="text-gray-600">
                  You've viewed all {allFilteredProducts.length} products in
                  this category.
                </p>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">😔</div>
            <h3 className="text-xl font-bold mb-2">No Products Found</h3>
            <p className="text-gray-600 mb-6">
              No products available in {currentCategory?.title} category.
            </p>

            {/* عرض التصنيفات المتاحة من الـ API */}
            <div className="mt-6">
              <p className="text-sm text-gray-500 mb-4">
                Available categories from API:
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                {Object.entries(allCategories).map(([catKey, catInfo]) => (
                  <Link
                    key={catKey}
                    to={`/products/${catKey}`}
                    className="bg-blue-100 text-blue-600 px-4 py-2 rounded-lg text-sm hover:bg-blue-200 transition duration-200"
                  >
                    {catInfo.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
