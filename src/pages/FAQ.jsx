import React, { useState } from "react";

const faqs = [
  { q: "How can I track my order?", a: "From your account dashboard." },
  { q: "Return policy?", a: "30 day returns on most items." },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="container mx-auto">
      <h1 className="text-3xl font-bold mb-4">FAQ</h1>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="border rounded">
            <button
              className="w-full text-left p-4 font-medium"
              onClick={() => toggleFAQ(index)}
            >
              {faq.q}
              <span className="float-right">
                {openIndex === index ? "−" : "+"}
              </span>
            </button>

            {openIndex === index && (
              <div className="p-4 bg-gray-50">{faq.a}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
