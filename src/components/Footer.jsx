import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaGooglePlusG,
  FaYoutube,
  FaInstagram,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";

export default function Footer() {
  const usefulLinks = ["About Us", "FAQ", "Location", "Affiliates", "Contact"];

  const categories = ["Men", "Women", "Kids", "Best Seller", "New Arrivals"];

  const accountLinks = [
    "My Account",
    "Discount",
    "Returns",
    "Orders History",
    "Order Tracking",
  ];

  const socialIcons = [
    FaFacebookF,
    FaTwitter,
    FaGooglePlusG,
    FaYoutube,
    FaInstagram,
  ];

  const paymentMethods = ["visa", "mastercard", "paypal", "amex"];

  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-6 md:px-20">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Logo and About */}
        <div>
          <h2 className="text-white text-2xl font-bold flex items-center gap-2">
            <span className="text-3xl">🛒</span> Shopwise
          </h2>
          <p className="mt-4 text-sm">
            If you are going to use of Lorem Ipsum need to be sure there isn't
            hidden of text
          </p>
          <div className="flex gap-4 mt-4 text-xl">
            {socialIcons.map((Icon, index) => (
              <a key={index} href="#" className="hover:text-white">
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Useful Links</h3>
          <ul className="space-y-2 text-sm">
            {usefulLinks.map((link, index) => (
              <li key={index}>
                <a href="#" className="hover:text-white">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Category */}
        <div>
          <h3 className="text-white font-semibold mb-4">Category</h3>
          <ul className="space-y-2 text-sm">
            {categories.map((category, index) => (
              <li key={index}>
                <a href="#" className="hover:text-white">
                  {category}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* My Account */}
        <div>
          <h3 className="text-white font-semibold mb-4">My Account</h3>
          <ul className="space-y-2 text-sm">
            {accountLinks.map((link, index) => (
              <li key={index}>
                <a href="#" className="hover:text-white">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact Info</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <FaMapMarkerAlt /> 123 Street, Old Trafford, New South London, UK
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope /> info@sitename.com
            </li>
            <li className="flex items-center gap-2">
              <FaPhoneAlt /> +457 789 789 65
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center text-sm">
        <p>© 2020 All Rights Reserved by Mohamed Atris</p>
        <div className="flex gap-3 mt-4 md:mt-0">
          {paymentMethods.map((method) => (
            <img
              key={method}
              src={`https://img.icons8.com/color/48/${method}.png`}
              alt={method}
              className="h-6"
            />
          ))}
        </div>
      </div>
    </footer>
  );
}
