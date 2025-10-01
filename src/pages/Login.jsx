import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.email && form.password) {
      alert(`Demo Login Successful!\nEmail: ${form.email}`);
    } else {
      alert("Please fill in all fields");
    }
  };

  const fillDemo = (role) => {
    const accounts = {
      customer: { email: "customer@demo.com", password: "demo123" },
      admin: { email: "admin@demo.com", password: "admin123" },
    };

    setForm(accounts[role]);
    alert(`Demo ${role} credentials filled!`);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="text-4xl font-bold text-blue-900">
            Avera
          </Link>
          <h2 className="mt-4 text-2xl font-bold">Sign in to your account</h2>
          <p className="mt-2 text-gray-600">
            Or{" "}
            <Link to="/register" className="text-blue-600">
              create a new account
            </Link>
          </p>
        </div>

        {/* Login Form */}
        <form
          className="bg-white p-6 rounded-lg shadow-md"
          onSubmit={handleSubmit}
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Email address
              </label>
              <input
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <input
                name="password"
                type="password"
                required
                value={form.password}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your password"
              />
            </div>

            <div className="flex justify-between items-center">
              <label className="flex items-center">
                <input
                  name="rememberMe"
                  type="checkbox"
                  checked={form.rememberMe}
                  onChange={handleChange}
                  className="mr-2"
                />
                <span className="text-sm">Remember me</span>
              </label>
              <a href="#" className="text-sm text-blue-600">
                Forgot password?
              </a>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded-lg font-medium mt-6 hover:bg-blue-700"
          >
            Sign in
          </button>

          {/* Demo Accounts */}
          <div className="mt-6 text-center">
            <div className="text-sm text-gray-500 mb-3">Demo Accounts</div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => fillDemo("customer")}
                className="flex-1 border p-2 rounded text-sm hover:bg-gray-50"
              >
                Demo Customer
              </button>
              <button
                type="button"
                onClick={() => fillDemo("admin")}
                className="flex-1 border p-2 rounded text-sm hover:bg-gray-50"
              >
                Demo Admin
              </button>
            </div>
          </div>

          {/* Social Login */}
          <div className="mt-6 text-center">
            <div className="text-sm text-gray-500 mb-3">Or continue with</div>
            <div className="flex gap-3">
              <button
                type="button"
                className="flex-1 border p-2 rounded hover:bg-gray-50"
              >
                Facebook
              </button>
              <button
                type="button"
                className="flex-1 border p-2 rounded hover:bg-gray-50"
              >
                Google
              </button>
              <button
                type="button"
                className="flex-1 border p-2 rounded hover:bg-gray-50"
              >
                GitHub
              </button>
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="text-center text-sm text-gray-600 mt-4">
          By signing in, you agree to our{" "}
          <Link to="/terms" className="text-blue-600">
            Terms
          </Link>
        </div>
      </div>
    </div>
  );
}
