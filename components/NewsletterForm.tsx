"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setDone(true);
    setEmail("");
  };

  if (done) {
    return (
      <div className="bg-lime/10 border border-lime/20 rounded-xl px-3 py-3 text-sm text-lime font-semibold">
        ✓ You&apos;re in! Check your email for your 10% code.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-white/30"
      />
      <button type="submit" className="btn-lime py-2.5 rounded-xl text-sm font-bold">
        Subscribe →
      </button>
    </form>
  );
}
