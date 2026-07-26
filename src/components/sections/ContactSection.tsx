"use client";

import { useState } from "react";

export function ContactSection({ whatsappNumber }: { whatsappNumber: string }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const text = `مرحبًا Pixel، أنا ${name || "..."}.\n${message}`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  }

  return (
    <section id="contact" className="mx-auto max-w-4xl px-5 py-20">
      <h2 className="mb-6 text-center text-3xl font-black md:text-4xl">تواصل معنا</h2>
      <p className="mb-8 text-center text-muted">
        عندك مشروع في بالك؟ ابعتلنا التفاصيل وهنرجعلك بسرعة.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mx-auto flex max-w-xl flex-col gap-4 rounded-xl border border-ink-line bg-ink-soft/60 p-6"
      >
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="اسمك"
          className="rounded-lg border border-ink-line bg-ink px-4 py-3 text-sm text-paper outline-none focus:border-accent"
        />
        <textarea
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="اكتب تفاصيل مشروعك..."
          rows={4}
          className="rounded-lg border border-ink-line bg-ink px-4 py-3 text-sm text-paper outline-none focus:border-accent"
        />
        <button
          type="submit"
          className="rounded-full bg-accent px-6 py-3 text-sm font-bold text-ink transition hover:opacity-90"
        >
          ابعت عبر واتساب
        </button>
      </form>

      <div className="mt-8 flex flex-col items-center gap-2 text-sm text-muted">
        <a href={`https://wa.me/${whatsappNumber}`} className="hover:text-accent">
          واتساب: {whatsappNumber}
        </a>
        <a href="mailto:hello@pixel.example" className="hover:text-accent">
          hello@pixel.example (placeholder)
        </a>
      </div>
    </section>
  );
}
