import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <section
        className="relative min-h-screen bg-cover bg-center flex items-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1523958203904-cdcb402031fd?auto=format&fit=crop&w=1920&q=80')" }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-white max-w-3xl">
            Your Fast Track To Incorporation
          </h1>
          <p className="text-white/90 mt-4 max-w-2xl">
            Form your LLC, C‑Corp, S‑Corp, or DBA with transparent pricing and expert guidance.
          </p>
          <div className="mt-8 flex gap-4 flex-wrap">
            <Link to='/intake' className="inline-block bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-xl shadow">
              Get Started
            </Link>
            <Link to="/services" className="inline-block bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-xl">
              View Services
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-6">
        {[
          {t:'All 50 States', d:'State‑specific rules baked in with live fee logic.'},
          {t:'Admin Editor', d:'Update pricing rules from a secure dashboard.'},
          {t:'Fast Support', d:'Email notifications straight to info@corp-xpress.com.'},
        ].map((c,i)=>(
          <div key={i} className="p-6 rounded-2xl shadow bg-white">
            <div className="text-lg font-semibold">{c.t}</div>
            <p className="text-gray-600 mt-2">{c.d}</p>
          </div>
        ))}
      </section>
    </>
  );
}
