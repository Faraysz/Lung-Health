/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Wind, ShieldAlert, PhoneCall, HelpCircle, Activity } from "lucide-react";
import Header from "./components/Header";
import KondisiView from "./components/KondisiView";
import EdukasiView from "./components/EdukasiView";
import PencegahanView from "./components/PencegahanView";
import TentangKamiView from "./components/TentangKamiView";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("kondisi");

  // Automatically scroll to top when changing views
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTab]);

  const renderActiveView = () => {
    switch (activeTab) {
      case "kondisi":
        return <KondisiView />;
      case "edukasi":
        return <EdukasiView />;
      case "pencegahan":
        return <PencegahanView />;
      case "tentang-kami":
        return <TentangKamiView />;
      default:
        return <KondisiView />;
    }
  };

  return (
    <div className="min-h-screen bg-clinical-50/20 text-slate-900 font-sans flex flex-col justify-between selection:bg-clinical-500 selection:text-white">
      
      {/* Global Clinical Top Announcement Ribbons */}
      <div className="bg-clinical-900 text-white text-xs py-2 px-4 text-center font-semibold tracking-wide font-mono flex items-center justify-center gap-1.5 leading-normal">
        <Activity className="w-3.5 h-3.5 text-teal-300 animate-pulse" />
        <span>LUNGHEALTH DETEKSI: Tetap sehat di cuaca pancaroba. Kenali gejala dini TBC, Asma & Pneumonia seakurat mungkin. Laporan gratis OAT di Puskesmas!</span>
      </div>

      {/* Primary Navigation Bar */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Multi-Screen Content Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global High-Fidelity Clinical Footer containing Safety Disclaimers */}
      <footer className="bg-sage-dark text-white border-t border-clinical-900 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Branding Column */}
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white/10 rounded-xl">
                  <Wind className="w-6 h-6 text-teal-300 animate-pulse" />
                </div>
                <span className="font-display text-xl font-bold tracking-tight">
                  Lung<span className="text-teal-400">Health</span>
                </span>
              </div>
              <p className="text-xs text-slate-300/85 leading-relaxed font-sans max-w-sm">
                Pelopor literatur kesehatan paru nasional. Mengabdi demi memutus mata rantai penyebaran tuberkulosis, melegakan sesak asma, dan melindungi tunas bangsa dari dekapan pneumonia parah.
              </p>
            </div>

            {/* Quick Links Column */}
            <div className="md:col-span-3 space-y-3.5">
              <h5 className="text-xs uppercase font-bold text-teal-400 font-mono tracking-widest pl-1">
                Navigasi Literasi
              </h5>
              <div className="flex flex-col space-y-2 text-xs text-slate-300 font-semibold font-sans">
                <button 
                  onClick={() => setActiveTab("kondisi")} 
                  className="hover:text-teal-400 text-left transition-colors cursor-pointer"
                >
                  Memahami TBC, Asma & Pneumonia
                </button>
                <button 
                  onClick={() => setActiveTab("edukasi")} 
                  className="hover:text-teal-400 text-left transition-colors cursor-pointer"
                >
                  Cek Kesehatan Paru Mandiri
                </button>
                <button 
                  onClick={() => setActiveTab("pencegahan")} 
                  className="hover:text-teal-400 text-left transition-colors cursor-pointer"
                >
                  Kalkulator Henti Rokok & Latihan
                </button>
                <button 
                  onClick={() => setActiveTab("tentang-kami")} 
                  className="hover:text-teal-400 text-left transition-colors cursor-pointer"
                >
                  Tim Pengembang Atillah dkk
                </button>
              </div>
            </div>

            {/* Direct Medical Call / Puskesmas Support lines */}
            <div className="md:col-span-5 space-y-4 bg-white/5 border border-white/10 p-5 rounded-2xl">
              <div className="flex items-center gap-2 text-teal-300 font-bold font-display text-sm">
                <PhoneCall className="w-4 h-4 animate-bounce" />
                Rujukan Hotline Kementerian Kesehatan (Kemenkes)
              </div>
              <p className="text-[11px] text-slate-300/95 leading-normal font-sans">
                Hubungi saluran darurat Kemenkes RI di nomor <strong>119</strong> (Ext. 8) atau kunjungi Unit DOTS Puskesmas terdekat di kecamatan Anda untuk pemeriksaan sputum dahak gratis dan rujukan program pengobatan antituberkulosis (OAT).
              </p>
              <div className="text-[10px] font-mono text-slate-400 bg-black/20 p-2 rounded-lg">
                Hotline Tuberculosis Nasional: 08111-500-567
              </div>
            </div>

          </div>

          {/* CRITICAL CLINICAL SAFETY DISCLAIMER PANEL */}
          <div className="border-t border-white/5 pt-8">
            <div className="bg-white/5 rounded-2xl p-5 border border-white/10 text-[11px] leading-relaxed text-slate-300/90 space-y-2 max-w-5xl">
              <div className="flex items-center gap-2 text-teal-300 font-extrabold text-xs uppercase font-mono tracking-wide">
                <ShieldAlert className="w-4 h-4" /> Pernyataan Batasan Tanggung Jawab Hukum (Disclaimer Medis)
              </div>
              <p className="font-sans">
                Segala bentuk asisten visualisasi sirkulasi udara, data skrining mandiri, kalkulator harian berhenti rokok, dan pustaka artikel yang dimuat dalam aplikasi <strong>Lung Health</strong> ditujukan sebagai instrumen edukasi penunjang serta pilar advokasi kesadaran sirkulasi literasi kesehatan masyarakat murni.
              </p>
              <p className="font-sans">
                Informasi-informasi di platform ini tidak dapat dianggap sebagai, menyubstitusi, atau bertindak sebagai anjuran medis formal, diagnosis patologis klinis, resep obat antituberkulosis (OAT), maupun nasehat rekomendasi fungsional dari dokter spesialis pulmonologi / faskes resmi berlisensi. Harap berkonsultasi secara mendalam dengan dokter ahli atau spesialis paru jika Anda mengalami batuk berdahak konstan selama lebih dari 14 hari, sesak dada cekung parah pada anak, atau gejala asfiksia lainnya.
              </p>
            </div>
          </div>

          {/* Copyright Section */}
          <div className="flex flex-col sm:flex-row justify-between items-center text-[11px] text-slate-400 border-t border-white/5 pt-6 gap-2">
            <div>
              &copy; 2026 <strong>Lung Health</strong>. Didesain oleh Tim Mahasiswa Jurusan Kesehatan. Hak Cipta Dilindungi.
            </div>
            <div className="flex space-x-4">
              <span>Promosi Kesehatan</span>
              <span>•</span>
              <span>Politeknik Negeri Jember</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
