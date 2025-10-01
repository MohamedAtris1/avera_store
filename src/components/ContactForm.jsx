import React, { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="bg-white p-6 rounded shadow">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className="w-full border p-2" placeholder="Name" />
        <input className="w-full border p-2" placeholder="Email" />
        <textarea className="w-full border p-2" placeholder="Message" />
        <button className="px-4 py-2 bg-[#0b3d91] text-white rounded">
          Send
        </button>
        {sent && <div className="text-green-600">Sent</div>}
      </form>
    </div>
  );
}
