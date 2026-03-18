// app/dashboard/page.tsx

"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function Dashboard() {
  const [orders, setOrders] = useState<any[]>([]);
  // const [progressList, setProgressList] = useState<any[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
  const channel = supabase
    .channel("progress-updates")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "order_progress",
      },
      () => {
        fetchData();
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}, []);

const fetchData = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;

  const { data: ordersData, error } = await supabase
    .from("orders")
    .select(`
      *,
      order_progress(*)
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.log(error);
    return;
  }

  setOrders(ordersData || []);
};

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <h1 className="text-3xl font-bold mb-8">Progress Proyek Anda</h1>

      {orders.map((order) => (
        <div key={order.id} className="bg-white p-6 rounded-xl shadow mb-8">
          <h2 className="font-semibold mb-4">{order.product_name}</h2>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 h-4 rounded mb-4">
            <div
              className="bg-green-500 h-4 rounded transition-all"
              style={{ width: `${order.current_progress}%` }}
            />
          </div>

          <p className="mb-6 text-sm">
            Progress: {order.current_progress}%
          </p>

{order.order_progress?.map((p: any) => (
              <div key={p.id} className="border-l-4 border-green-500 pl-4 mb-6">
                <h3 className="font-semibold">
                  {p.title} ({p.progress}%)
                </h3>

                <p className="text-sm text-gray-600 mb-2">
                  {new Date(p.created_at).toLocaleString()}
                </p>

                <p className="mb-3">{p.description}</p>

                {p.photo_url && (
                  <img
                    src={p.photo_url}
                    className="w-64 rounded-lg shadow"
                  />
                )}
              </div>
            ))}
        </div>
      ))}
    </div>
  );
}