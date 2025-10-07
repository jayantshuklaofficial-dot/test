"use client";
import { useState } from "react";
import axios from "axios";

export default function Page() {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ name:"", email:"", password:"" });

  async function submit(e){
    e.preventDefault();
    try{
      if(isSignup){
        await axios.post("/api/auth/signup", form);
        alert("Signup successful — login now");
        setIsSignup(false);
        setForm({name:"",email:"",password:""});
      } else {
        await axios.post("/api/auth/login", { email: form.email, password: form.password });
        window.location.href = "/dashboard";
      }
    } catch(err){
      alert(err?.response?.data?.message || err.message);
    }
  }

  return (
    <main className="flex items-center justify-center h-screen">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-semibold mb-4">Mini CRM</h1>
        <form onSubmit={submit} className="space-y-4">
          {isSignup && (
            <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Full name" required className="w-full p-2 border rounded"/>
          )}
          <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Email" type="email" required className="w-full p-2 border rounded"/>
          <input value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="Password" type="password" required className="w-full p-2 border rounded"/>
          <button className="w-full bg-indigo-600 text-white p-2 rounded">{isSignup ? "Sign up" : "Log in"}</button>
        </form>
        <div className="mt-3 text-sm text-center">
          <button onClick={()=>setIsSignup(!isSignup)} className="text-indigo-600">
            {isSignup ? "Have an account? Log in" : "Create an account"}
          </button>
        </div>
      </div>
    </main>
  );
}
