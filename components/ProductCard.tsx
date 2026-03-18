// components/ProductCard.tsx

import Image from "next/image";

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID").format(n);
}

type Props = {
  name: string;
  image: string;
  price: number;
  originalPrice: number;
  discount: number;
  voucher?: number;
  size?: string;
};

export default function ProductCard({
  name,
  image,
  price,
  originalPrice,
  discount,
  voucher,
  size,
}: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden group border border-gray-100">

      {/* IMAGE */}
<div className="relative aspect-[4/3] sm:aspect-[4/5] bg-gray-100 overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-105 transition duration-500"
        />

        {/* DISCOUNT BADGE */}
      </div>

      {/* CONTENT */}
<div className="p-3 sm:p-4 space-y-1.5 sm:space-y-2">

<h3 className="font-semibold text-[14px] sm:text-[15px] leading-snug line-clamp-2">
          {name}
        </h3>

        {size && (
          <div className="text-xs text-gray-500 font-medium">
            {size}
          </div>
        )}

        {/* PRICE */}
{/* PRICE ROW */}
<div className="flex items-center gap-2">
  <div className="text-sm text-gray-400 line-through">
    Rp{formatRupiah(originalPrice)}
  </div>

  <div className="bg-red-500 text-white text-[11px] font-bold px-2 py-0.5 rounded">
    {discount}%
  </div>
</div>

<div className="text-lg sm:text-xl font-extrabold text-blue-700">
  Rp{formatRupiah(price)}
</div>


        {/* VOUCHER */}
        {voucher && (
          <div className="inline-block bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-md">
            + Voucher Rp{formatRupiah(voucher * 10000)}
          </div>
        )}

        {/* SHIPPING */}
        <div className="flex items-center gap-2 text-xs text-blue-700 font-semibold pt-1">
          🚚 Gratis Ongkir Bogor & Tanggerang
        </div>

      </div>
    </div>
  );
}
