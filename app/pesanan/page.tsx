"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Package, Loader2, Truck } from "lucide-react";

interface Order {
  id: string;
  product_name: string;
  status: string;
  current_progress: number;
  created_at: string;
}

const steps = [
  { value: 20, label: "Pemotongan Material" },
  { value: 50, label: "Perakitan Material" },
  { value: 70, label: "Finishing" },
  { value: 100, label: "Siap Dikirim" },
];

export default function OrdersPage() {

  const [orders,setOrders] = useState<Order[]>([]);
  const [loading,setLoading] = useState(true);

  useEffect(()=>{
    fetchOrders();
  },[]);

  async function fetchOrders(){

    const { data:{ user } } = await supabase.auth.getUser();
    if(!user) return;

    const { data } = await supabase
      .from("orders")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at",{ ascending:false });

    setOrders(data || []);
    setLoading(false);
  }

  if(loading){
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-600" size={40}/>
      </div>
    );
  }

  return (
    <div className="space-y-10">

      <h1 className="text-3xl font-bold text-slate-900">
        Tracking Pesanan
      </h1>

      {orders.map(order => (

        <div
          key={order.id}
          className="bg-white/80 backdrop-blur-xl border border-blue-100 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition"
        >

          {/* HEADER */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                {order.product_name}
              </h2>

              <p className="text-blue-600 text-sm font-medium">
                Order ID : {order.id.slice(0,8)}
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600">
              <Truck size={18}/>
              {order.status}
            </div>

          </div>

          {/* PROGRESS BAR */}
          <div className="mb-8">

            <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
              <span>Progress Produksi</span>
              <span>{order.current_progress}%</span>
            </div>

            <div className="w-full h-4 bg-blue-100 rounded-full overflow-hidden">
              <div
                style={{ width: `${order.current_progress}%` }}
                className="h-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-full transition-all duration-700"
              />
            </div>

          </div>

          {/* TIMELINE */}
          <div className="grid md:grid-cols-4 gap-6">

            {steps.map(step => {

              const active = order.current_progress >= step.value;

              return (

                <div
                  key={step.value}
                  className="relative flex flex-col items-center text-center"
                >

                  {/* LINE */}
                  <div className={`absolute top-5 left-1/2 w-full h-1 -z-10
                    ${active ? "bg-blue-500" : "bg-blue-100"}`}
                  />

                  {/* CIRCLE */}
                  <div
                    className={`w-10 h-10 flex items-center justify-center rounded-full text-sm font-bold
                    ${active
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
                      : "bg-blue-100 text-blue-400"
                    }`}
                  >
                    {step.value}
                  </div>

                  <p className={`mt-3 text-sm font-semibold
                    ${active ? "text-slate-900" : "text-slate-400"}`}>
                    {step.label}
                  </p>

                </div>

              );

            })}

          </div>

        </div>

      ))}

      {orders.length === 0 && (
        <div className="bg-white border border-blue-100 rounded-3xl p-12 text-center shadow">
          <Package className="mx-auto text-blue-600 mb-3" size={40}/>
          <p className="font-semibold text-slate-700">
            Belum ada pesanan
          </p>
        </div>
      )}

    </div>
  );
}