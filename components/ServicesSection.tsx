// components/ServicesSection.tsx

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

/* ============================= */
/* DATA */
/* ============================= */

const layananData = [
  {
    title: "Renovasi Rumah",
    image: "/services/renovasi-rumah.png",
    description:
      "Solusi renovasi menyeluruh untuk hunian agar lebih nyaman, modern, dan bernilai tinggi.",
    items: [
      "Perbaikan & pembongkaran tembok",
      "Perapihan drainase air bersih & kotor",
      "Finishing cat interior & exterior",
      "Perbaikan struktur & plafon",
      "Upgrade instalasi listrik & plumbing",
    ],
  },
  {
    title: "Renovasi Gedung",
    image: "/services/renovasi-gedung.png",
    description:
      "Renovasi profesional untuk gedung komersial, kantor, dan bangunan skala besar.",
    items: [
      "Peremajaan fasad & lobby",
      "Re-layout ruang kerja",
      "Perbaikan struktur & waterproofing",
      "Upgrade sistem elektrikal",
      "Finishing premium sesuai brand identity",
    ],
  },
  {
    title: "Interior",
    image: "/services/interior.png",
    description:
      "Desain dan pengerjaan interior custom yang elegan dan fungsional.",
    items: [
      "Kitchen set & custom furniture",
      "Built-in wardrobe & kabinet",
      "Wallpanel & dekoratif panel",
      "Plafon modern & hidden lighting",
      "Finishing premium (HPL, Duco, Veneer)",
    ],
  },
  {
    title: "Exterior",
    image: "/services/exterior.png",
    description:
      "Penataan dan renovasi tampilan luar bangunan agar terlihat eksklusif.",
    items: [
      "Canopy & pagar minimalis",
      "Teralis & railing custom",
      "Finishing fasad modern",
      "Pengecatan & coating tahan cuaca",
      "Landscape & area taman",
    ],
  },
];

/* MATERIAL */
const material = [
  { title: "Plywood", image: "/materials/plywood.jpg" },
  { title: "MDF", image: "/materials/mdf.jpg" },
  { title: "PVC Board", image: "/materials/pvc-board.jpg" },
  { title: "Blockboard", image: "/materials/blockboard.jpg" },
];

const finishing = [
  { title: "Duco", image: "/materials/duco.jpg" },
  { title: "HPL", image: "/materials/hpl.jpg" },
  { title: "PVC Sheet", image: "/materials/pvc-sheet.jpg" },
  { title: "Veneer", image: "/materials/veneer.jpg" },
];

/* ============================= */
/* COMPONENT */
/* ============================= */

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState("layanan");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const renderGrid = (data: any[]) => (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
      {data.map((item, index) => (
        <motion.div
          key={index}
          whileHover={{ y: -6 }}
          className="relative rounded-2xl overflow-hidden shadow-md"
        >
          <div className="relative h-44">
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-4 left-4">
            <h3 className="text-white font-semibold text-sm lg:text-base">
              {item.title}
            </h3>
          </div>
        </motion.div>
      ))}
    </div>
  );

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-widest">
            Layanan Kami
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900">
            Solusi Profesional Interior & Renovasi
          </h2>
        </div>

        {/* TAB */}
        <div className="flex justify-center gap-10 mb-14 border-b">
          {["layanan", "material"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 font-semibold transition ${
                activeTab === tab
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-700 hover:text-black"
              }`}
            >
              {tab === "layanan" ? "Layanan" : "Material & Finishing"}
            </button>
          ))}
        </div>

        {/* ======================= */}
        {/* LAYANAN SECTION */}
        {/* ======================= */}

        {activeTab === "layanan" && (
          <div className="space-y-6">
            {layananData.map((item, index) => (
              <div key={index} className="border rounded-2xl overflow-hidden">

                {/* HEADER CLICK */}
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between p-6 text-left bg-gray-50 hover:bg-gray-100 transition"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {item.title}
                    </h3>
                  </div>

                  <ChevronDown
                    className={`transition ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* CONTENT */}
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 bg-white grid md:grid-cols-2 gap-8">
                        <div>
                          <p className="text-gray-900 mb-4">
                            {item.description}
                          </p>
                          <ul className="space-y-2">
                            {item.items.map((list, i) => (
                              <li
                                key={i}
                                className="text-gray-800 text-sm flex gap-2"
                              >
                                • {list}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="relative h-56 rounded-xl overflow-hidden">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            ))}
          </div>
        )}

        {/* ======================= */}
        {/* MATERIAL SECTION */}
        {/* ======================= */}

        {activeTab === "material" && (
          <div className="space-y-16">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
                Material
              </h3>
              {renderGrid(material)}
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
                Finishing
              </h3>
              {renderGrid(finishing)}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}