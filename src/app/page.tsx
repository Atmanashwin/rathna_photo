"use client";

import { useMemo, useState } from "react";

type Product = {
  id: string;
  name: string;
  brand: string;
  price: number;
  rating: number;
  tags: string[];
  image: string;
};

const PRODUCTS: Product[] = [
  { id: "a1", name: "Canon EOS R5", brand: "Canon", price: 339900, rating: 4.8, tags: ["Mirrorless", "8K Video"], image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop" },
  { id: "a2", name: "Sony A7 IV", brand: "Sony", price: 249900, rating: 4.6, tags: ["Hybrid", "4K60"], image: "https://images.unsplash.com/photo-1519183071298-697f823f3c56?q=80&w=1200&auto=format&fit=crop" },
  { id: "a3", name: "Nikon1 Z8", brand: "Nikon", price: 399900, rating: 4.7, tags: ["Pro Body"], image: "https://images.unsplash.com/photo-1519183071298-a2962be96f83?q=80&w=1200&auto=format&fit=crop" },
];

function formatINR(n: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
}

export default function Home() {
  const [q, setQ] = useState("");
  const [brand, setBrand] = useState("All");
  const [cart, setCart] = useState<{ id: string; qty: number }[]>([]);
  const [authOpen, setAuthOpen] = useState(false);

  const filtered = useMemo(
    () => PRODUCTS.filter((p) => (brand === "All" || p.brand === brand) && p.name.toLowerCase().includes(q.toLowerCase())),
    [q, brand]
  );

  const add = (id: string) =>
    setCart((c) => {
      const e = c.find((i) => i.id === id);
      return e ? c.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)) : [...c, { id, qty: 1 }];
    });

  const subtotal = cart.reduce((s, i) => s + PRODUCTS.find((p) => p.id === i.id)!.price * i.qty, 0);

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Top Bar */}
      <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-black" />
            <span className="text-lg font-semibold">Rathna Photo Impex</span>
            <span className="ml-2 rounded bg-neutral-200 px-2 py-0.5 text-xs">Chennai</span>
          </div>
          <div className="flex items-center gap-3">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search cameras…"
              className="h-9 w-64 rounded border px-3 text-sm"
            />
            <select value={brand} onChange={(e) => setBrand(e.target.value)} className="h-9 rounded border px-2 text-sm">
              {["All", "Canon", "Sony", "Nikon"].map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
            <button onClick={() => setAuthOpen(true)} className="h-9 rounded border px-3 text-sm">
              Sign In / Up
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <div className="mb-3 inline-block rounded bg-neutral-200 px-2 py-1 text-xs">Rathna Photo Impex • Chennai</div>
            <h1 className="text-4xl font-bold leading-tight">
              Capture the moment with <span className="text-neutral-500">pro-grade</span> gear
            </h1>
            <p className="mt-3 text-neutral-600">
              Shop mirrorless bodies, fast primes, zooms, and studio accessories. Frequented for Trust n Fortune.
            </p>
            <div className="mt-6 flex gap-3">
              <button className="rounded bg-black px-4 py-2 text-white">Shop Bestsellers</button>
              <button className="rounded border px-4 py-2">View Bundles</button>
            </div>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-neutral-600">
              <span>✅ 2-year warranty</span>
              <span>✅ Free returns (30 days)</span>
              <span>✅ EMI available</span>
            </div>
          </div>
          <div>
            <div className="aspect-[4/3] overflow-hidden rounded-xl border bg-white shadow">
              <img
                alt="Storefront"
                className="h-full w-full object-cover"
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1600&auto=format&fit=crop"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <div key={p.id} className="overflow-hidden rounded-xl border bg-white shadow-sm">
              <img src={p.image} alt={p.name} className="h-56 w-full object-cover" />
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-base font-semibold">{p.name}</div>
                    <div className="text-xs text-neutral-500">{p.tags.join(" • ")}</div>
                  </div>
                  <div className="text-right font-semibold">{formatINR(p.price)}</div>
                </div>
                <div className="mt-3">
                  <button onClick={() => add(p.id)} className="w-full rounded bg-black px-4 py-2 text-sm text-white">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Simple Cart Summary */}
        <div className="mx-auto mt-10 max-w-md rounded-xl border bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="text-sm text-neutral-600">Items: {cart.reduce((n, i) => n + i.qty, 0)}</div>
            <div className="font-semibold">Subtotal: {formatINR(subtotal)}</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-neutral-600">
          New No.50, Old No.61, Ellis Road, Chennai – 600 002 · +91 94440 02558 · rathnamama@gmail.com
          <div className="mt-2">© {new Date().getFullYear()} Rathna Photo Impex Center.</div>
        </div>
      </footer>

      {/* Very basic auth modal (UI only) */}
      {authOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/50">
          <div className="w-full max-w-sm rounded-xl bg-white p-5">
            <div className="mb-3 text-lg font-semibold">Sign In / Sign Up</div>
            <input placeholder="Email or Mobile" className="mb-2 h-10 w-full rounded border px-3 text-sm" />
            <button className="mb-2 w-full rounded bg-black px-4 py-2 text-sm text-white">Continue</button>
            <button className="mb-2 w-full rounded border px-4 py-2 text-sm">Continue with Google</button>
            <button className="mb-2 w-full rounded border px-4 py-2 text-sm">Continue with Facebook</button>
            <button className="w-full rounded border px-4 py-2 text-sm">Continue with Instagram</button>
            <button onClick={() => setAuthOpen(false)} className="mt-3 w-full text-sm text-neutral-500">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
