// components/Footer.tsx

"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Facebook,
  Instagram,
  Youtube,
  Phone,
  Mail,
  Clock,
  MapPin,
} from "lucide-react";

/* ================= DATA ================= */

const paymentLogos = [
  "atm-bersama.png",
  "bca.png",
  "bank-transfer.png",
  "gopay.png",
  "ovo.png",
  "logo-bri.png",
];

const shippingLogos = [
  "jne.png",
  "jnt.png",
  "gosend.png",
  "footer-sicepat.png",
];

/* ================= LOGO ITEM ================= */

function LogoItem({ src }: { src: string }) {
  return (
    <div className="flex items-center justify-center h-9">
      <Image
        src={src}
        alt="logo"
        width={75}
        height={28}
        className="object-contain max-h-7 w-auto"
      />
    </div>
  );
}

/* ================= FOOTER ================= */

export default function Footer() {
  return (
    <footer className="bg-[#3F5B8E] text-white pt-14">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="max-w-7xl mx-auto px-4"
      >

        {/* ================= DESKTOP ================= */}
        <div className="hidden lg:grid grid-cols-3 gap-12">

          {/* ===== LEFT ===== */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <Image src="/logo-inisial.png" alt="Logo" width={36} height={36}/>
              <Image src="/logo-full.png" alt="Modulo Space" width={130} height={30}/>
            </div>

            <div className="space-y-3 text-sm text-white/80">
              <div className="flex gap-2">
                <MapPin size={16}/>
                <p>Pajajaran XI No.66, Parung Panjang, Kab.Bogor, Jawa Barat 16330</p>
              </div>
              <div className="flex gap-2"><Clock size={16}/> Senin–Minggu (09:00–21:00)</div>
              <div className="flex gap-2"><Phone size={16}/> +62 811-3084-2365</div>
              <div className="flex gap-2"><Mail size={16}/> hello@modulospace.id</div>
            </div>

            <div className="flex gap-3 mt-5">
              {[Facebook, Instagram, Youtube].map((Icon, i) => (
                <div key={i} className="w-8 h-8 bg-white/10 hover:bg-white/20 rounded flex items-center justify-center transition">
                  <Icon size={15}/>
                </div>
              ))}
            </div>
          </div>

          {/* ===== CENTER ===== */}
          <div className="flex flex-col gap-8">

            {/* Metode Pembayaran */}
            <div>
              <h3 className="font-semibold mb-4">Metode Pembayaran</h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 place-items-center">
                {paymentLogos.map((p, i) => (
                  <LogoItem key={i} src={`/payments/${p}`} />
                ))}
              </div>
            </div>

            {/* Modulo Space */}
            <div>
              <h4 className="font-semibold mb-3">Modulo Space</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><Link href="#">Tentang Kami</Link></li>
                <li><Link href="#">Program Mitra</Link></li>
                <li><Link href="#">Desain Interior</Link></li>
                <li><Link href="#">Artikel</Link></li>
                <li><Link href="#">Karir</Link></li>
              </ul>
            </div>

          </div>

          {/* ===== RIGHT ===== */}
          <div className="flex flex-col gap-8">

            {/* Jasa Pengiriman */}
            <div>
              <h3 className="font-semibold mb-4">Jasa Pengiriman</h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 place-items-center">
                {shippingLogos.map((s, i) => (
                  <LogoItem key={i} src={`/shipping/${s}`} />
                ))}
              </div>
            </div>

            {/* Bantuan */}
            <div>
              <h4 className="font-semibold mb-3">Bantuan</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><Link href="#">Cara Belanja</Link></li>
                <li><Link href="#">Pembayaran & Cicilan</Link></li>
                <li><Link href="#">Jasa Rakit</Link></li>
                <li><Link href="#">Syarat & Ketentuan</Link></li>
              </ul>
            </div>

          </div>

        </div>

        {/* ================= MOBILE ================= */}
{/* ================= MOBILE ================= */}
<div className="lg:hidden space-y-10">

  {/* ===== LOGO + CONTACT (MOBILE) ===== */}
  <div>
    <div className="flex items-center gap-3 mb-4">
      <Image src="/logo-inisial.png" alt="Logo" width={30} height={30}/>
      <Image src="/logo-full.png" alt="Modulo Space" width={110} height={26}/>
    </div>

    <div className="space-y-2 text-xs text-white/80">
      <div className="flex gap-2">
        <MapPin size={14}/>
                <p>Pajajaran XI No.66, Parung Panjang, Kab.Bogor, Jawa Barat 16330</p>
      </div>
      <div className="flex gap-2"><Phone size={14}/> +62 811-3084-2365</div>
      <div className="flex gap-2"><Mail size={14}/> hello@modulospace.id</div>
    </div>

    <div className="flex gap-3 mt-4">
      {[Facebook, Instagram, Youtube].map((Icon, i) => (
        <div key={i} className="w-7 h-7 bg-white/10 rounded flex items-center justify-center">
          <Icon size={14}/>
        </div>
      ))}
    </div>
  </div>

  {/* ===== Metode Pembayaran ===== */}
  <div>
    <h3 className="font-semibold mb-4">Metode Pembayaran</h3>
    <div className="grid grid-cols-3 gap-2 place-items-center">
      {paymentLogos.map((p, i) => (
        <LogoItem key={i} src={`/payments/${p}`} />
      ))}
    </div>
  </div>

  {/* ===== Jasa Pengiriman ===== */}
  <div>
    <h3 className="font-semibold mb-4">Jasa Pengiriman</h3>
    <div className="grid grid-cols-3 gap-2 place-items-center">
      {shippingLogos.map((s, i) => (
        <LogoItem key={i} src={`/shipping/${s}`} />
      ))}
    </div>
  </div>

  {/* ===== Links sejajar ===== */}
  <div className="grid grid-cols-2 gap-8">
    <div>
      <h4 className="font-semibold mb-3">Modulo Space</h4>
      <ul className="space-y-2 text-sm text-white/80">
        <li><Link href="#">Tentang Kami</Link></li>
        <li><Link href="#">Program Mitra</Link></li>
        <li><Link href="#">Desain Interior</Link></li>
        <li><Link href="#">Artikel</Link></li>
        <li><Link href="#">Karir</Link></li>
      </ul>
    </div>

    <div>
      <h4 className="font-semibold mb-3">Bantuan</h4>
      <ul className="space-y-2 text-sm text-white/80">
        <li><Link href="#">Cara Belanja</Link></li>
        <li><Link href="#">Pembayaran & Cicilan</Link></li>
        <li><Link href="#">Jasa Rakit</Link></li>
        <li><Link href="#">Syarat & Ketentuan</Link></li>
      </ul>
    </div>
  </div>

</div>

      </motion.div>

      {/* Bottom */}
      <div className="border-t border-white/20 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between text-sm text-white/70">
          <div>© 2026 Modulo Space</div>
          <div>Hak Cipta Dilindungi</div>
        </div>
      </div>

    </footer>
  );
}