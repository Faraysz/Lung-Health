/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Heart, Target, HelpCircle, Phone, Send, CheckCircle2, Trash2, 
  Linkedin, Award, Users, ShieldCheck, Mail, MessageSquare, MapPin 
} from "lucide-react";
import { Developer } from "../types";

const DEVELOPER_TEAM: Developer[] = [
  {
    name: "Atillah Zahra Salsabila",
    role: "Product Architect & UI Researcher",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=60",
    bio: "Pecinta riset kemanusiaan yang berfokus mendesain alur sistem medis yang eling, estetis, dan adaptif untuk kenyamanan pasien respirasi.",
    skills: ["Medical UX Design", "Interaksi Ramah Lansia", "Research Kohesi Sosial"]
  },
  {
    name: "Naylatul Hidayah Ramadhani",
    role: "Lead Frontend Engineer",
    avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=60",
    bio: "Insinyur perangkat lunak dengan kecintaan mendalam pada framework React dan algoritma transisi halus. Bertanggung jawab atas visualisasi mikro-latihan udara.",
    skills: ["React Development", "Arsitektur CSS Tailwind", "Motion Choreography"]
  },
  {
    name: "Siti Nur Hasanah",
    role: "Pulmonary Content Specialist",
    avatarUrl: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=400&auto=format&fit=crop&q=60",
    bio: "Penyusun riset asisten yang tekun membaca jurnal kedokteran respirasi nasional. Memaksimalkan akurasi naskah asuhan TBC dan PCV imunisasi.",
    skills: ["Literasi Kesehatan", "Penyuntingan Naskah Medis", "Verifikator Faskes"]
  },
  {
    name: "Reandry Alifia Ardani",
    role: "QA Engineer & Socio-Health Advocate",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=60",
    bio: "Penggerak integrasi lapangan yang memastikan setiap tombol asisten skrining responsif dan aman bagi layar desktop maupun mobile.",
    skills: ["Uji Validitas Konten", "Advokasi Sahabat Paru", "Responsive Integrity"]
  }
];

interface FeedbackSubmission {
  id: string;
  name: string;
  email: string;
  type: string;
  message: string;
  date: string;
}

export default function TentangKamiView() {
  // Feedback Form State
  const [formName, setFormName] = useState<string>("");
  const [formEmail, setFormEmail] = useState<string>("");
  const [formType, setFormType] = useState<string>("Umpan Balik");
  const [formMessage, setFormMessage] = useState<string>("");
  
  const [submissions, setSubmissions] = useState<FeedbackSubmission[]>(() => {
    const saved = localStorage.getItem("mavenlung_community_feedback");
    return saved ? JSON.parse(saved) : [];
  });
  
  const [showSuccessGlow, setShowSuccessGlow] = useState<boolean>(false);

  // Form submission handler
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim() || !formMessage.trim()) return;

    const newFeedback: FeedbackSubmission = {
      id: "feedback-" + Date.now(),
      name: formName,
      email: formEmail,
      type: formType,
      message: formMessage,
      date: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    };

    const updated = [newFeedback, ...submissions].slice(0, 10); // keep top 10
    setSubmissions(updated);
    localStorage.setItem("mavenlung_community_feedback", JSON.stringify(updated));

    // Clear form
    setFormName("");
    setFormEmail("");
    setFormMessage("");
    setFormType("Umpan Balik");

    // Success banner
    setShowSuccessGlow(true);
    setTimeout(() => {
      setShowSuccessGlow(false);
    }, 5000);
  };

  const deleteFeedback = (id: string) => {
    const updated = submissions.filter(s => s.id !== id);
    setSubmissions(updated);
    localStorage.setItem("mavenlung_community_feedback", JSON.stringify(updated));
  };

  return (
    <div className="space-y-16 pb-20">
      
      {/* SECTION Hero / Header */}
      <section className="text-center max-w-4xl mx-auto space-y-4 px-4 pt-8">
        <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold bg-clinical-50 text-clinical-700 tracking-wide uppercase font-mono border border-clinical-100">
          <Heart className="w-3.5 h-3.5 mr-1.5 text-clinical-600 fill-clinical-600" /> Mengenal Visi & Misi Kami
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-sage-dark leading-tight">
          Memberdayakan Setiap Anggota Paru <span className="text-clinical-600 bg-gradient-to-r from-clinical-600 to-teal-600 bg-clip-text text-transparent">Melalui Edukasi</span>
        </h1>
        <p className="text-lg text-sage-dark/75 max-w-2xl mx-auto font-sans">
          Menggabungkan keahlian klinis pulmonologi dengan kekuatan teknologi inklusif guna menjamin sirkulasi informasi kesehatan fungsional bebas biaya.
        </p>
      </section>

      {/* SECTION Visi Misi and Strategic Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Pillar 1 */}
          <div className="bg-white rounded-2xl border border-clinical-100 p-6 sm:p-8 clinical-shadow-lg flex flex-col justify-between scale-99 hover:scale-100 transition-transform duration-300">
            <div className="space-y-4">
              <span className="w-10 h-10 rounded-xl bg-clinical-50 text-clinical-600 border border-clinical-100 flex items-center justify-center font-display font-extrabold text-sm font-mono">
                01
              </span>
              <h4 className="font-display text-lg font-bold text-sage-dark">
                Inklusi Informasi Terakreditasi
              </h4>
              <p className="text-xs text-sage-dark/70 leading-relaxed font-sans">
                Setiap naskah esai, gejala dasar, dan peta unit DOTS rujukan TBC disiapkan setaraf literasi profesional yang disederhanakan tanpa batasan paywall iklan komersial.
              </p>
            </div>
            <div className="mt-6 flex items-center text-[10px] uppercase tracking-wider font-bold text-clinical-600 font-mono">
              <ShieldCheck className="w-3.5 h-3.5 mr-1.5" /> PANDUAN STANDAR NASIONAL
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="bg-white rounded-2xl border border-clinical-100 p-6 sm:p-8 clinical-shadow-lg flex flex-col justify-between scale-99 hover:scale-100 transition-transform duration-300">
            <div className="space-y-4">
              <span className="w-10 h-10 rounded-xl bg-clinical-50 text-clinical-600 border border-clinical-100 flex items-center justify-center font-display font-extrabold text-sm font-mono">
                02
              </span>
              <h4 className="font-display text-lg font-bold text-sage-dark">
                Pencegahan Dini Mandiri
              </h4>
              <p className="text-xs text-sage-dark/70 leading-relaxed font-sans">
                Menciptakan ruang simulasi aman di kamar, melatih asupan vitalitas pernapasan lewat asisten, dan melacak tabungan pencegahan asap rokok secara berdaya guna.
              </p>
            </div>
            <div className="mt-6 flex items-center text-[10px] uppercase tracking-wider font-bold text-clinical-600 font-mono">
              <Target className="w-3.5 h-3.5 mr-1.5" /> TINDAKAN PRA-FASKES EFFICIENCY
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="bg-white rounded-2xl border border-clinical-100 p-6 sm:p-8 clinical-shadow-lg flex flex-col justify-between scale-99 hover:scale-100 transition-transform duration-300">
            <div className="space-y-4">
              <span className="w-10 h-10 rounded-xl bg-clinical-50 text-clinical-600 border border-clinical-100 flex items-center justify-center font-display font-extrabold text-sm font-mono">
                03
              </span>
              <h4 className="font-display text-lg font-bold text-sage-dark">
                Rantai Cerita Motivasi
              </h4>
              <p className="text-xs text-sage-dark/70 leading-relaxed font-sans">
                Memutus mata rantai asma dan TBC di masyarakat. Kami menggandeng alumni pasien tangguh untuk membagikan resep kedisiplinan hidup guna menanggulangi kepanikan.
              </p>
            </div>
            <div className="mt-6 flex items-center text-[10px] uppercase tracking-wider font-bold text-clinical-600 font-mono">
              <Users className="w-3.5 h-3.5 mr-1.5" /> KOMUNITAS RESPIRASI AKTIF
            </div>
          </div>

        </div>
      </section>

      {/* SECTION Developer Profiles: Di Balik MavenLung */}
      <section className="bg-sage-backdrop border-y border-clinical-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span className="text-[10px] bg-clinical-100 text-clinical-800 px-2.5 py-1 rounded-md font-mono font-bold tracking-wider uppercase">
              STRUKTUR DIVISI PENGEMBANG
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-sage-dark">
              Di Balik Keasrian MavenLung
            </h3>
            <p className="text-xs text-sage-dark/70 leading-relaxed font-sans">
              Tim pengembang utama kami mendedikasikan waktu, empati, dan kepiawaian pemrograman guna menciptakan ekosistem literasi paru tepercaya.
            </p>
          </div>

          {/* Profile Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DEVELOPER_TEAM.map((dev, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-2xl border border-clinical-100 overflow-hidden clinical-shadow-lg flex flex-col justify-between group translate-y-0 hover:-translate-y-1.5 duration-300"
              >
                <div className="space-y-4">
                  
                  {/* Photo Banner with Placeholder Referral */}
                  <div className="h-44 bg-clinical-50 relative overflow-hidden">
                    <img
                      src={dev.avatarUrl}
                      alt={dev.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 duration-500 ease-out grayscale hover:grayscale-0"
                    />
                    <div className="absolute top-2.5 right-2.5 bg-white/90 text-clinical-600 p-1.5 rounded-full shadow-sm hover:text-clinical-800 cursor-pointer">
                      <Linkedin className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="px-5 space-y-2">
                    <span className="text-[10px] font-mono font-bold text-clinical-600 block bg-clinical-50 px-2 py-0.5 rounded-md w-max">
                      {dev.role}
                    </span>
                    <h4 className="font-display font-extrabold text-sm text-sage-dark leading-tight group-hover:text-clinical-600">
                      {dev.name}
                    </h4>
                    <p className="text-[11px] text-sage-dark/70 leading-relaxed line-clamp-4 font-sans">
                      {dev.bio}
                    </p>
                  </div>
                </div>

                {/* Skills tags footer */}
                <div className="px-5 py-4 border-t border-clinical-50 mt-5 space-y-1.5">
                  <div className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest">
                    KEAHLIAN MAKLUMAT:
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {dev.skills.map((skill, sIdx) => (
                      <span 
                        key={sIdx} 
                        className="bg-slate-50 text-slate-600 text-[9px] font-medium font-sans px-2 py-0.5 rounded border border-slate-100"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION Contact / Contributor Feedback Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left instructions block */}
          <div className="lg:col-span-5 bg-gradient-to-br from-clinical-900 to-clinical-950 text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xl relative overflow-hidden">
            <div className="absolute top-1/4 right-0 w-32 h-32 bg-clinical-500/10 rounded-full blur-3xl" />
            
            <div className="space-y-4">
              <span className="inline-block px-2.5 py-1 bg-white/10 text-white font-mono text-[9px] font-semibold tracking-wider uppercase rounded">
                KOLABORASI ALIANSI PARU
              </span>
              <h3 className="font-display text-2xl font-bold leading-snug">
                Mari Berkontribusi dalam Kesehatan Paru!
              </h3>
              <p className="text-xs text-white/80 leading-relaxed font-sans">
                Apakah Anda seorang dokter spesialis pulmonologi, pengelola unit kesehatan puskesmas, donatur buku nutrisi anak, atau sekadar penyintas asma yang bersemangat menyalurkan tips kesembuhan? Kami terbuka lebar atas sinergi kebaikan Anda.
              </p>
            </div>

            <div className="space-y-4 my-6">
              <div className="flex items-center space-x-3.5 text-xs text-white/85">
                <Mail className="w-5 h-5 text-clinical-300 flex-shrink-0" />
                <div>
                  <span className="block text-[10px] text-white/50 font-mono">E-MAIL ADVOKASI RESMI:</span>
                  alun@lunghealth.or.id
                </div>
              </div>

              <div className="flex items-center space-x-3.5 text-xs text-white/85">
                <MapPin className="w-5 h-5 text-clinical-300 flex-shrink-0" />
                <div>
                  <span className="block text-[10px] text-white/50 font-mono">KANTOR UTAMA LUNGHEALTH:</span>
                  Yogyakarta - Bandung - Jakarta Raya, Indonesia
                </div>
              </div>
            </div>

            <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-[10px] leading-relaxed text-white/60">
              Formulir di samping terhubung langsung ke basis pemantauan relawan kami. Tim advokat internal Atillah dkk akan menanggapi permohonan Anda dalam 48 jam fungsional.
            </div>
          </div>

          {/* Right Form panel */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-clinical-100 clinical-shadow-lg p-6 sm:p-8 space-y-6 flex flex-col justify-between">
            
            <div>
              <h4 className="font-display text-lg font-bold text-sage-dark flex items-center gap-1.5">
                <MessageSquare className="w-5 h-5 text-clinical-600" />
                Saluran Kemitraan & Ide Anda
              </h4>
              <p className="text-[11px] text-slate-500 leading-normal mt-1">
                Kirimkan pesan dukungan, rujukan faskes baru, atau sumbang saran konten ilmiah edukasi langsung kepada kami.
              </p>
            </div>

            {/* Success alert glow */}
            <AnimatePresence>
              {showSuccessGlow && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-4 bg-emerald-50 text-emerald-800 text-xs font-medium rounded-xl border border-emerald-100 flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span><strong>BERHASIL DIKIRIM!</strong> Terima kasih, data Anda telah diarsipkan di local-cache. Pengembang Lung Health akan mengkaji kemitraan Anda secara saksama.</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* actual form */}
            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Full name input */}
                <div className="space-y-1">
                  <label className="block font-bold text-sage-dark font-mono text-[10px] uppercase">
                    Nama Lengkap Anda:
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: dr. Setiawan, Sp.P"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full border border-clinical-100 p-2.5 rounded-xl bg-clinical-50/20 focus:outline-none focus:border-clinical-600 font-medium"
                  />
                </div>

                {/* Email input */}
                <div className="space-y-1">
                  <label className="block font-bold text-sage-dark font-mono text-[10px] uppercase">
                    Alamat E-mail Aktif:
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="nama@email.com"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    className="w-full border border-clinical-100 p-2.5 rounded-xl bg-clinical-50/20 focus:outline-none focus:border-clinical-600 font-medium"
                  />
                </div>

              </div>

              {/* Contrib style dropdown */}
              <div className="space-y-1">
                <label className="block font-bold text-sage-dark font-mono text-[10px] uppercase">
                  Jenis Minat Kontribusi:
                </label>
                <select
                  value={formType}
                  onChange={(e) => setFormType(e.target.value)}
                  className="w-full border border-clinical-100 p-2.5 rounded-xl bg-clinical-50/20 focus:outline-none focus:border-clinical-600 font-medium font-sans cursor-pointer"
                >
                  <option value="Umpan Balik">Masukan / Kritik Umum</option>
                  <option value="Kemitraan Faskes">Kerjasama Pendataan Klinik DOTS Baru</option>
                  <option value="Sumbangsih Artikel">Sumbang Ide Artikel Kedokteran Respirasi</option>
                  <option value="Sahabat Paru">Ingin membagikan kisah alumni pulih TBC/Asma</option>
                </select>
              </div>

              {/* Message textarea */}
              <div className="space-y-1">
                <label className="block font-bold text-sage-dark font-mono text-[10px] uppercase">
                  Tulis Pesan / Ajakan Sinergi Anda:
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Ketikkan ide pengayaan, rujukan naskah tulisan, atau pesan hangat Anda di sini secara detail..."
                  value={formMessage}
                  onChange={(e) => setFormMessage(e.target.value)}
                  className="w-full border border-clinical-100 p-2.5 rounded-xl bg-clinical-50/20 focus:outline-none focus:border-clinical-600 font-medium font-sans"
                />
              </div>

              {/* Submit button */}
              <button
                id="btn-submit-feedback"
                type="submit"
                className="w-full bg-clinical-500 hover:bg-clinical-600 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow"
              >
                <Send className="w-3.5 h-3.5" />
                Kirim Permohonan Kolaborasi
              </button>

            </form>

            {/* List of past submissions as interactive tracker */}
            {submissions.length > 0 && (
              <div className="border-t border-clinical-100 pt-4 mt-2">
                <h5 className="font-display text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 font-mono">
                  ARSIP KONTRIBUSI ANDA (CACHED):
                </h5>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {submissions.map((sub) => (
                    <div 
                      key={sub.id} 
                      className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex justify-between items-start gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-bold text-sage-dark text-[11px]">{sub.name}</span>
                          <span className="bg-clinical-100 text-clinical-800 font-mono text-[8px] font-bold px-1.5 py-0.2 rounded uppercase">
                            {sub.type}
                          </span>
                          <span className="text-slate-400 text-[9px] font-mono">{sub.date}</span>
                        </div>
                        <p className="text-[10px] text-slate-600 line-clamp-1 italic font-sans">
                          &ldquo;{sub.message}&rdquo;
                        </p>
                      </div>
                      
                      <button
                        onClick={() => deleteFeedback(sub.id)}
                        id={`btn-delete-feedback-${sub.id}`}
                        className="text-slate-350 hover:text-rose-600 transition-colors p-1 rounded hover:bg-rose-50"
                        title="Hapus Arsip"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>
      </section>

    </div>
  );
}
