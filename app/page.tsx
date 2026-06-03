import Image from "next/image";
import Link from "next/link";
import { PRODUCTS, HERO_PRODUCTS } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

const TESTIMONIALS = [
  {
    name: "Arjun S.",
    location: "Delhi",
    rating: 5,
    text: "The height insoles literally changed my life. Added 2 inches and nobody can tell — wore them at a wedding and I've never felt more confident. Bought 3 more pairs.",
    product: "StepX Height Pro Insoles",
    avatar: "AS",
  },
  {
    name: "Priya M.",
    location: "Mumbai",
    rating: 5,
    text: "My plantar fasciitis was killing me. After 3 days with the arch relief insoles, the pain dropped 70%. I can finally stand at my desk without agony. 100% worth it.",
    product: "StepX Arch Relief Insoles",
    avatar: "PM",
  },
  {
    name: "Rahul K.",
    location: "Bangalore",
    rating: 5,
    text: "Used the sport insoles for my marathon training. My knee pain vanished and my mile time actually improved. The cushioning is insane. Not going back to stock insoles.",
    product: "StepX Sport Pro Insoles",
    avatar: "RK",
  },
  {
    name: "Sneha T.",
    location: "Hyderabad",
    rating: 5,
    text: "The Cloud Comfort socks feel unreal. I wear them 12 hours at a job that keeps me on my feet all day. No blisters, no fatigue. My whole team bought them now.",
    product: "StepX Cloud Comfort Socks",
    avatar: "ST",
  },
];

const VALUE_PROPS = [
  {
    icon: "⚡",
    title: "Instant Results",
    desc: "Feel the difference within minutes of wearing StepX products. No break-in period.",
  },
  {
    icon: "🎯",
    title: "Precision Engineered",
    desc: "Every product is designed with sports science and foot biomechanics in mind.",
  },
  {
    icon: "🔄",
    title: "30-Day Returns",
    desc: "Love it or we'll refund it. Zero questions. Zero hassle.",
  },
  {
    icon: "🚀",
    title: "Fast Delivery",
    desc: "Most orders ship within 24 hours and arrive in 2–4 business days pan-India.",
  },
];

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg
          key={s}
          className={`w-3.5 h-3.5 ${s <= rating ? "star-filled" : "star-empty"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function HomePage() {
  const featuredProducts = HERO_PRODUCTS;
  const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);

  return (
    <div>
      {/* ─── HERO ─────────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <div
          className="hero-glow"
          style={{ top: "10%", left: "-100px" }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Copy */}
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 bg-lime/10 border border-lime/20 rounded-full px-4 py-1.5 text-lime text-xs font-bold mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
                50,000+ Happy Customers Across India
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight mb-6">
                Walk{" "}
                <span className="text-lime">Taller.</span>
                <br />
                Perform{" "}
                <span className="text-white">Better.</span>
                <br />
                Feel{" "}
                <span className="text-white/60">Unstoppable.</span>
              </h1>

              <p className="text-base sm:text-lg text-white/60 leading-relaxed mb-8 max-w-md">
                Premium foot comfort, height, and performance products designed
                for modern India. Backed by 50K+ customers who can&apos;t go back to
                ordinary.
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                <Link
                  href="/products"
                  className="btn-lime px-8 py-4 rounded-xl text-base font-black"
                >
                  Shop Now →
                </Link>
                <Link
                  href="/products?cat=height-insoles"
                  className="px-8 py-4 rounded-xl text-base font-bold border border-white/15 hover:border-lime/40 hover:text-lime transition-all"
                >
                  Height Insoles
                </Link>
              </div>

              <div className="flex flex-wrap gap-5 text-sm text-white/40">
                {[
                  "✅ Free shipping ₹999+",
                  "🔒 Secure checkout",
                  "⭐ 4.8 avg rating",
                  "↩️ 30-day returns",
                ].map((t) => (
                  <span key={t} className="font-medium">{t}</span>
                ))}
              </div>
            </div>

            {/* Right: Hero image */}
            <div className="order-1 lg:order-2 relative">
              <div className="relative w-full aspect-square max-w-lg mx-auto lg:ml-auto">
                <div className="absolute inset-0 rounded-3xl overflow-hidden bg-[#181818]">
                  <Image
                    src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85"
                    alt="StepX Hero"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 via-transparent to-transparent" />
                </div>

                {/* Floating review card */}
                <div className="absolute -left-4 sm:-left-8 top-10 glass-card rounded-2xl p-3 shadow-2xl w-40">
                  <StarRow rating={5} />
                  <p className="text-[10px] text-white/60 leading-tight mt-1">
                    &quot;Added 2 inches. No one could tell!&quot;
                  </p>
                  <p className="text-[10px] font-bold text-lime mt-1">
                    — Arjun, Delhi
                  </p>
                </div>

                <div className="absolute -right-2 sm:-right-4 bottom-12 glass-card rounded-2xl p-3 shadow-2xl">
                  <div className="text-2xl font-black text-lime leading-none">50K+</div>
                  <div className="text-[10px] text-white/50 mt-0.5">Happy Customers</div>
                </div>

                <div className="absolute top-4 right-4 bg-lime text-[#0a0a0a] rounded-full px-3 py-1 text-xs font-black">
                  🔥 Trending
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TRUST BAR ────────────────────────────────────────────── */}
      <section className="border-y border-white/5 bg-[#111] py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-6">
            {[
              { icon: "⭐", label: "4.8 Average Rating", sub: "from 12,000+ reviews" },
              { icon: "🚀", label: "24-Hour Shipping", sub: "Pan-India delivery" },
              { icon: "🔒", label: "Secure Payments", sub: "via Razorpay" },
              { icon: "↩️", label: "30-Day Returns", sub: "No questions asked" },
              { icon: "🇮🇳", label: "Made for India", sub: "Affordable premium quality" },
            ].map(({ icon, label, sub }) => (
              <div key={label} className="flex items-center gap-2.5">
                <span className="text-xl">{icon}</span>
                <div>
                  <div className="font-bold text-white text-sm">{label}</div>
                  <div className="text-xs text-white/40">{sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURED PRODUCTS ────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-lime text-xs font-bold uppercase tracking-widest mb-2">
              🔥 Most Popular
            </p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              Bestsellers
            </h2>
          </div>
          <Link href="/products" className="text-sm font-semibold text-lime hover:underline shrink-0">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* ─── HEIGHT INSOLES HIGHLIGHT ─────────────────────────────── */}
      <section className="bg-[#0d1a00] border-y border-lime/10 py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="badge badge-lime mb-4 inline-block">🚀 Viral Product</span>
              <h2 className="text-4xl sm:text-5xl font-black leading-tight mb-4">
                Look <span className="text-lime">2.5 Inches</span>
                <br />Taller Today
              </h2>
              <p className="text-white/60 text-base leading-relaxed mb-6 max-w-md">
                Our Height Pro Insoles give you an invisible confidence boost nobody
                can detect. Three removable layers let you control your lift from 1
                to 2.5 inches. Fits any shoe.
              </p>
              <ul className="space-y-2.5 mb-8">
                {[
                  "Adds up to 2.5 inches instantly",
                  "Hidden inside any shoe — totally invisible",
                  "3 removable layers — you control the lift",
                  "Premium EVA foam for all-day comfort",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-white/80">
                    <span className="w-5 h-5 rounded-full bg-lime/15 text-lime flex items-center justify-center text-xs font-bold shrink-0">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-5">
                <Link
                  href="/products/height-pro-insoles"
                  className="btn-lime px-7 py-3.5 rounded-xl font-black text-sm"
                >
                  Shop Height Insoles →
                </Link>
                <div>
                  <div className="text-2xl font-black text-lime">₹899</div>
                  <div className="text-xs text-white/40 price-original">₹1,499</div>
                </div>
              </div>
            </div>
            <div className="relative aspect-square max-w-sm mx-auto lg:ml-auto rounded-3xl overflow-hidden bg-[#181818]">
              <Image
                src="https://images.unsplash.com/photo-1584735175315-9d5df23be620?auto=format&fit=crop&w=700&q=85"
                alt="Height Increasing Insoles"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHY STEPX ────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-lime text-xs font-bold uppercase tracking-widest mb-2">
            Why Choose Us
          </p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Built Different
          </h2>
          <p className="text-white/50 text-base mt-3 max-w-xl mx-auto">
            While other brands sell generic products, StepX is engineered for
            modern lifestyles, backed by science, and priced fairly.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {VALUE_PROPS.map((vp) => (
            <div
              key={vp.title}
              className="bg-[#181818] border border-white/5 rounded-2xl p-6 hover:border-lime/20 transition-colors"
            >
              <div className="text-3xl mb-4">{vp.icon}</div>
              <h3 className="font-bold text-base mb-2">{vp.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{vp.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── NEW ARRIVALS ─────────────────────────────────────────── */}
      {newArrivals.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-lime text-xs font-bold uppercase tracking-widest mb-2">
                🌟 Just Dropped
              </p>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                New Arrivals
              </h2>
            </div>
            <Link href="/products" className="text-sm font-semibold text-lime hover:underline shrink-0">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {newArrivals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* ─── TESTIMONIALS ─────────────────────────────────────────── */}
      <section className="bg-[#0d0d0d] border-y border-white/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-lime text-xs font-bold uppercase tracking-widest mb-2">
              Real People. Real Results.
            </p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              What Our Customers Say
            </h2>
            <div className="flex items-center justify-center gap-1 mt-3">
              <StarRow rating={5} />
              <span className="text-white/50 text-sm ml-2 font-medium">
                4.8/5 from 12,000+ reviews
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="bg-[#181818] border border-white/5 rounded-2xl p-5 flex flex-col hover:border-lime/20 transition-colors"
              >
                <StarRow rating={t.rating} />
                <p className="text-sm text-white/70 leading-relaxed flex-1 mt-3">
                  &quot;{t.text}&quot;
                </p>
                <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/5">
                  <div className="w-8 h-8 rounded-full bg-lime text-[#0a0a0a] flex items-center justify-center text-xs font-black shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-bold">{t.name}</p>
                    <p className="text-xs text-white/40">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA SECTION ──────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div
          className="relative rounded-3xl overflow-hidden p-10 sm:p-16 text-center"
          style={{
            background: "linear-gradient(135deg, #0d1a00 0%, #111 50%, #0d1a00 100%)",
            border: "1px solid rgba(200, 241, 53, 0.15)",
          }}
        >
          <div
            className="hero-glow"
            style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "400px", height: "400px" }}
          />
          <div className="relative">
            <span className="badge badge-lime mb-4 inline-block">
              Limited Time Offer
            </span>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">
              Your First Order Gets{" "}
              <span className="text-lime">10% Off</span>
            </h2>
            <p className="text-white/60 text-base mb-8 max-w-lg mx-auto leading-relaxed">
              Join 50,000+ Indians who have already made the switch to StepX.
              Use code <span className="text-lime font-black">STEPX10</span> at checkout.
            </p>
            <Link
              href="/products"
              className="btn-lime inline-block px-10 py-4 rounded-xl font-black text-base"
            >
              Shop Now — Use STEPX10 →
            </Link>
            <p className="text-white/30 text-xs mt-5">
              Free shipping on orders ₹999+ · 30-day returns · Secure checkout
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
