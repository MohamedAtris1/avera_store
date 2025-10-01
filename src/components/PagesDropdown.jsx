import React from "react";
import { Link } from "react-router-dom";

export default function PagesDropdown() {
  const pages = [
    [
      { path: "/about", label: "About Us" },
      { path: "/contact", label: "Contact Us" },
      { path: "/faq", label: "FAQ" },
    ],
    [
      { path: "/login", label: "Login" },
      { path: "/register", label: "Register" },
      { path: "/terms", label: "Terms & Conditions" },
    ],
    [{ path: "/404", label: "404 Error Page" }],
  ];

  return (
    <div className="p-4">
      <div className="grid grid-cols-3 gap-4">
        {pages.map((column, index) => (
          <ul key={index} className="space-y-2">
            {column.map((page) => (
              <li key={page.path}>
                <Link
                  to={page.path}
                  className="block text-black hover:text-blue-600"
                >
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
