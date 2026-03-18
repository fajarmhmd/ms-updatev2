// components/category-price-cards.tsx

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";



const categories = [
  {
    title: "Interior",
    slug: "interior",
    image: "/kitcen.png",
    pricePerMeter: 3500000,
    desc: "Interior custom: kitchen set, wardrobe, panel dinding, kabinet dan built-in furniture dengan finishing premium.",
  },
  {
    title: "Exterior",
    slug: "exterior",
    image: "/cat-exterior.png",
    pricePerMeter: 2800000,
    desc: "Exterior & outdoor build: fasad, kanopi, storage luar ruang dan elemen tahan cuaca.",
  },
  {
    title: "Renovasi",
    slug: "renovasi",
    image: "/cat-renovasi.png",
    pricePerMeter: 4200000,
    desc: "Renovasi total & parsial mulai dari bongkar, desain ulang, hingga finishing detail.",
  },
];

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID").format(n);
}

export default function CategoryPriceCards() {
  return (
    <section className="w-full bg-white py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4">

        {/* ================= HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 60, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: 1.1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mb-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8"
        >
          <div className="max-w-2xl">
            <div className="text-xs sm:text-sm font-semibold text-blue-700 tracking-[0.2em] uppercase mb-4">
              Kategori Layanan
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900 leading-tight">
              Pilih Jenis Pekerjaan
              <br className="hidden sm:block" />
              Sesuai Kebutuhan Anda
            </h2>
          </div>

          <p className="text-gray-600 max-w-md text-sm sm:text-base leading-relaxed">
            Estimasi harga menggunakan standar biaya per meter terbaru dan dapat
            disesuaikan material serta kompleksitas desain.
          </p>
        </motion.div>

        {/* ================= GRID ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {categories.map((c, i) => (
            <motion.div
              key={c.slug}
              initial={{
                opacity: 0,
                y: 80,
                scale: 0.95,
                filter: "blur(10px)",
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
                filter: "blur(0px)",
              }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 1,
                delay: i * 0.18,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Link
                href={`/kategori/${c.slug}`}
                className="block group"
              >
                <div className="relative rounded-[28px] bg-white border border-gray-200 shadow-sm transition-all duration-500 overflow-hidden group hover:-translate-y-2 hover:shadow-2xl">

                  {/* IMAGE */}
                  <div className="relative h-56 sm:h-60 md:h-64 overflow-hidden">
                    <Image
                      src={c.image}
                      alt={c.title}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />

                    <div className="absolute top-4 left-4">
                      <div className="bg-white/95 backdrop-blur px-4 py-1.5 rounded-full text-xs font-semibold text-gray-900 shadow-md">
                        {c.title}
                      </div>
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="p-6 flex flex-col gap-6">

                    <p className="text-sm text-gray-600 leading-relaxed min-h-[72px]">
                      {c.desc}
                    </p>

                    <div className="rounded-2xl bg-[#0F172A] text-white p-5 flex items-end justify-between">
                      <div>
                        <div className="text-xs uppercase tracking-wide text-white/70 mb-1">
                          Mulai dari
                        </div>
                        <div className="text-xl sm:text-2xl font-bold tracking-tight">
                          Rp {formatRupiah(c.pricePerMeter)}
                        </div>
                      </div>
                      <div className="text-sm font-semibold text-white/80">
                        / meter
                      </div>
                    </div>

                    <div className="text-sm font-semibold text-gray-900 group-hover:text-blue-700 transition">
                      Lihat Produk →
                    </div>

                  </div>
                </div>
              </Link>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}