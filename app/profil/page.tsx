"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import {
  User,
  Phone,
  MapPin,
  Shield,
  Calendar,
  Loader2,
  CheckCircle
} from "lucide-react";

export default function ProfilePage() {

  const [profile,setProfile] = useState<any>(null);
  const [loading,setLoading] = useState(true);
  const [saving,setSaving] = useState(false);
  const [success,setSuccess] = useState("");

  const [edit,setEdit] = useState<any>({
    full_name:false,
    phone:false,
    address:false
  });

  const [form,setForm] = useState<any>({
    full_name:"",
    phone:"",
    address:""
  });

  useEffect(()=>{
    fetchProfile();
  },[]);

  async function fetchProfile(){

    const {data:{user}} = await supabase.auth.getUser();

    if(!user){
      setLoading(false);
      return;
    }

    const {data,error} = await supabase
      .from("profiles")
      .select("*")
      .eq("id",user.id)
      .single();

    if(error){
      alert(error.message);
      setLoading(false);
      return;
    }

    setProfile(data);

    setForm({
      full_name:data.full_name || "",
      phone:data.phone || "",
      address:data.address || ""
    });

    setLoading(false);
  }

  async function updateField(field:string){

    const {data:{user}} = await supabase.auth.getUser();
    if(!user) return;

    setSaving(true);

    const {error} = await supabase
      .from("profiles")
      .update({
        [field]: form[field]
      })
      .eq("id",user.id);

    setSaving(false);

    if(error){
      alert("Gagal update : "+error.message);
      return;
    }

    setSuccess("Profil berhasil diperbarui");

    setTimeout(()=>{
      setSuccess("");
    },2000);

    setEdit({...edit,[field]:false});
    fetchProfile();
  }

  if(loading){
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-600" size={40}/>
      </div>
    );
  }

  return(
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 p-6 md:p-10">

      <div className="max-w-5xl mx-auto space-y-8">

        {/* SUCCESS TOAST */}
        {success && (
          <div className="fixed top-6 right-6 bg-white shadow-xl border border-green-200 rounded-xl px-6 py-3 flex items-center gap-3 animate-fade">
            <CheckCircle className="text-green-600"/>
            <span className="font-semibold text-slate-900">{success}</span>
          </div>
        )}

        {/* HEADER */}
        <div className="bg-white/70 backdrop-blur-xl border border-blue-100 rounded-3xl p-8 shadow-xl flex flex-col md:flex-row md:items-center md:justify-between gap-6">

          <div className="flex items-center gap-5">

            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
              {profile.full_name?.charAt(0)}
            </div>

            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                {profile.full_name}
              </h1>
              <p className="text-blue-600 font-medium">
                {profile.email}
              </p>
              <p className="text-sm text-indigo-500 mt-1">
                ID Pesanan : {profile.order_id || "-"}
              </p>
            </div>

          </div>

          <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow hover:scale-105 transition">
            Ganti Password
          </button>

        </div>

        {/* FORM GRID */}
        <div className="grid md:grid-cols-2 gap-6">

          <InfoCard
            icon={<User size={18}/>}
            title="Nama Lengkap"
            editing={edit.full_name}
            value={profile.full_name}
            onClick={()=> edit.full_name
              ? updateField("full_name")
              : setEdit({...edit,full_name:true})
            }
          >
            <input
              value={form.full_name}
              onChange={(e)=>setForm({...form,full_name:e.target.value})}
              className="input-modern"
            />
          </InfoCard>

          <InfoCard
            icon={<Phone size={18}/>}
            title="Nomor Telepon"
            editing={edit.phone}
            value={profile.phone || "-"}
            onClick={()=> edit.phone
              ? updateField("phone")
              : setEdit({...edit,phone:true})
            }
          >
            <input
              value={form.phone}
              onChange={(e)=>setForm({...form,phone:e.target.value})}
              className="input-modern"
            />
          </InfoCard>

          <InfoCard
            icon={<MapPin size={18}/>}
            title="Alamat"
            editing={edit.address}
            value={profile.address || "-"}
            onClick={()=> edit.address
              ? updateField("address")
              : setEdit({...edit,address:true})
            }
          >
            <textarea
              value={form.address}
              onChange={(e)=>setForm({...form,address:e.target.value})}
              className="input-modern"
            />
          </InfoCard>

          <div className="bg-white/70 backdrop-blur-xl border border-indigo-100 rounded-2xl p-6 shadow space-y-4">
            <div className="flex items-center gap-2 text-indigo-600 font-semibold">
              <Shield size={18}/>
              Informasi Akun
            </div>

            <p className="text-slate-900 font-medium">
              Role : {profile.role}
            </p>

            <p className="flex items-center gap-2 text-slate-700">
              <Calendar size={16}/>
              Bergabung :
              {new Date(profile.created_at).toLocaleDateString()}
            </p>
          </div>

        </div>

      </div>

      {saving && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center">
          <Loader2 className="animate-spin text-white" size={50}/>
        </div>
      )}

    </div>
  );
}

function InfoCard({
  icon,
  title,
  value,
  editing,
  onClick,
  children
}:any){
  return(
    <div className="bg-white/70 backdrop-blur-xl border border-blue-100 rounded-2xl p-6 shadow space-y-4">

      <div className="flex justify-between items-center">

        <div className="flex items-center gap-2 text-blue-600 font-semibold">
          {icon}
          {title}
        </div>

        <button
          onClick={onClick}
          className="text-indigo-600 font-semibold hover:underline"
        >
          {editing ? "Simpan" : "Edit"}
        </button>

      </div>

      {editing ? children : (
        <p className="text-slate-900 font-semibold">
          {value}
        </p>
      )}

    </div>
  )
}