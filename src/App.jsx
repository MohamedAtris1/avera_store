import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ShopCategory from "./pages/ShopCategory";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Terms from "./pages/Terms";
import Error404 from "./pages/Error404";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* صفحة منتج واحد - لازم يكون قبل التصنيفات */}
        <Route path="/product/:id" element={<Product />} />

        {/* كل المنتجات */}
        <Route path="/products" element={<Products />} />

        {/* التصنيفات - لازم يكون بعد الـ products العادي */}
        <Route path="/products/:category" element={<ShopCategory />} />

        {/* صفحة الكارت */}
        <Route path="/cart" element={<Cart />} />

        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/404" element={<Error404 />} />
        <Route path="*" element={<Error404 />} />
      </Routes>
    </Layout>
  );
}
