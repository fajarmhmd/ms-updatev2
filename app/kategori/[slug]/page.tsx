// app/kategori/[slug]/page.tsx

import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import OrderFlowSection from "@/components/OrderFlowSection";

// ================= MOCK DATA =================
// nanti ganti dari Supabase

const data = {
  interior: {
    title: "Interior Collection",
    subtitle: "Solusi furniture custom interior",
    layout: "card",
    products: [
      { id: 1, name: "Kitchen Set", image: "/cat-interior.png", size: "per meter", price: 3500000, originalPrice: 4200000, discount: 17, voucher: 5 },
      { id: 2, name: "Minibar", image: "/cat-interior.png", size: "per meter", price: 2800000, originalPrice: 3300000, discount: 15, voucher: 4 },
      { id: 3, name: "Lemari Custom", image: "/cat-interior.png", size: "per meter", price: 2600000, originalPrice: 3100000, discount: 16, voucher: 6 },
      { id: 4, name: "Lemari Sliding", image: "/cat-interior.png", size: "per meter", price: 2750000, originalPrice: 3200000, discount: 14, voucher: 5 },
      { id: 5, name: "Wall Backdrop TV", image: "/cat-interior.png", size: "per meter", price: 2400000, originalPrice: 2900000, discount: 18, voucher: 5 },
      { id: 6, name: "Buffet", image: "/cat-interior.png", size: "per meter", price: 2300000, originalPrice: 2700000, discount: 15, voucher: 4 },
      { id: 7, name: "Rak Bawah Tangga", image: "/cat-interior.png", size: "per meter", price: 2100000, originalPrice: 2500000, discount: 16, voucher: 5 },
      { id: 8, name: "Nakas Gantung", image: "/cat-interior.png", size: "per unit", price: 950000, originalPrice: 1200000, discount: 20, voucher: 7 },
    ],
  },

  exterior: {
    title: "Exterior Works",
    subtitle: "Konstruksi & furniture area luar",
    layout: "card",
    products: [
      { id: 1, name: "Canopy", image: "/cat-exterior.png", size: "per m²", price: 850000, originalPrice: 990000, discount: 14, voucher: 5 },
      { id: 2, name: "Pager Besi", image: "/cat-exterior.png", size: "per meter", price: 780000, originalPrice: 920000, discount: 15, voucher: 4 },
      { id: 3, name: "Pintu Teralis", image: "/cat-exterior.png", size: "per unit", price: 1650000, originalPrice: 1950000, discount: 15, voucher: 6 },
      { id: 4, name: "Pintu Aluminium", image: "/cat-exterior.png", size: "per unit", price: 2100000, originalPrice: 2500000, discount: 16, voucher: 5 },
      { id: 5, name: "Kitchen Set Aluminium", image: "/cat-exterior.png", size: "per meter", price: 3200000, originalPrice: 3700000, discount: 13, voucher: 5 },
      { id: 6, name: "Pager Sliding", image: "/cat-exterior.png", size: "per meter", price: 1400000, originalPrice: 1650000, discount: 15, voucher: 5 },
    ],
  },

  // ===== RENOVASI — LAYOUT BERBEDA TOTAL =====
  renovasi: {
    title: "Renovasi & Upgrade Ruang",
    subtitle: "Paket renovasi profesional dengan tahapan kerja jelas",
    layout: "renovasi-pro",
    products: [
      {
        id: 1,
        name: "Renovasi Dapur Premium",
        price: 18500000,
        scope: ["Survey & pengukuran", "Pembongkaran", "Instalasi baru", "Finishing & QC"],
        duration: "10–14 hari",
      },
      {
        id: 2,
        name: "Renovasi Kamar Tidur",
        price: 14500000,
        scope: ["Desain ulang", "Panel & wardrobe", "Lighting", "Finishing"],
        duration: "7–10 hari",
      },
      {
        id: 3,
        name: "Renovasi Ruang Tamu",
        price: 12500000,
        scope: ["Backdrop", "Plafon", "Cat & lighting", "Detail trim"],
        duration: "6–9 hari",
      },
      {
        id: 4,
        name: "Renovasi Full Area",
        price: 32000000,
        scope: ["Multi ruang", "Koordinasi tim", "Manajemen proyek", "Final inspection"],
        duration: "3–5 minggu",
      },
    ],
  },
};

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID").format(n);
}

// ================= PAGE =================

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = data[slug.toLowerCase() as keyof typeof data];

  if (!cat) return <div className="p-20">Kategori tidak ditemukan</div>;

  return (
    <div className="bg-white text-black">
      {/* HEADER — HIGH CONTRAST */}
{/* ===== MODERN CATEGORY HERO HEADER ===== */}
{/* ===== COMPACT CATEGORY HEADER ===== */}
<section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100 border-b border-gray-200">

  {/* soft accent */}
  <div className="absolute -top-20 -right-20 w-72 h-72 bg-blue-100/40 rounded-full blur-3xl" />

  <div className="relative max-w-7xl mx-auto px-4 py-8 md:py-12
">

    {/* breadcrumb */}
    <Link
      href="/"
      className="text-sm font-medium text-gray-500 hover:text-gray-900 transition"
    >
      ← Beranda
    </Link>

    <div className="mt-5 flex flex-col md:flex-row md:items-end md:justify-between gap-6">

      {/* LEFT */}
      <div className="max-w-2xl">

        <div className="inline-block mb-3 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[11px] font-semibold tracking-wide uppercase">
          Modulo Space
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl
 font-extrabold tracking-tight text-gray-900">
          {cat.title}
        </h1>

        <p className="mt-2 text-sm md:text-base text-gray-600">
          Solusi custom & pengerjaan profesional dengan standar finishing premium.
        </p>
      </div>

      {/* RIGHT — MINI TRUST BADGES */}
      <div className="flex flex-wrap gap-2 text-xs font-medium text-gray-700">
        <div className="px-3 py-1 rounded-full bg-white border border-gray-200">
          Material Premium
        </div>
        <div className="px-3 py-1 rounded-full bg-white border border-gray-200">
          Custom Ukuran
        </div>
        <div className="px-3 py-1 rounded-full bg-white border border-gray-200">
          Tim Profesional
        </div>
      </div>

    </div>
  </div>
</section>



      {/* ===== CARD GRID — INTERIOR & EXTERIOR ===== */}
{cat.layout === "card" && (
  <section className="max-w-7xl mx-auto px-4 py-16">
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
      {cat.products.map((p: any) => (
        <ProductCard
          key={p.id}
          name={p.name}
          image={p.image}
          price={p.price}
          originalPrice={p.originalPrice}
          discount={p.discount}
          voucher={p.voucher}
          size={p.size}
        />
      ))}
    </div>
  </section>
)}


      {/* ===== RENOVASI — PREMIUM PACKAGE LAYOUT ===== */}
      {cat.layout === "renovasi-pro" && (
        <section className="max-w-6xl mx-auto px-4 py-20">
          <div className="grid md:grid-cols-2 gap-10">
            {cat.products.map((p: any) => (
              <div key={p.id} className="rounded-3xl border border-black/10 p-8 hover:shadow-2xl transition bg-white">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-extrabold">{p.name}</h3>
                  <div className="text-lg font-bold">{p.duration}</div>
                </div>

                <div className="space-y-2 mb-6">
                  {p.scope.map((s: string) => (
                    <div key={s} className="flex items-center gap-3 text-sm font-medium">
                      <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      {s}
                    </div>
                  ))}
                </div>

                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-sm font-semibold opacity-70">Estimasi Paket</div>
                    <div className="text-2xl font-extrabold">Rp {formatRupiah(p.price)}</div>
                  </div>

                  <button className="rounded-xl bg-black text-white px-6 py-3 font-semibold hover:opacity-90 transition">
                    Lihat Scope Detail
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <OrderFlowSection />
    </div>
  );
}
