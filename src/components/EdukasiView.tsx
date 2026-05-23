/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BookOpen, Clock, Calendar, ThumbsUp, X, CheckSquare, RefreshCw, 
  Award, HelpCircle, Heart, ArrowRight, ShieldCheck, ChevronRight, AlertTriangle 
} from "lucide-react";
import { QuizQuestion, Article } from "../types";

// Dynamic educational articles
const ARTICLES_DATABASE: Article[] = [
  {
    id: "art-1",
    title: "Panduan PMO: 6 Kunci Sukses Mengawal Kesembuhan TBC",
    category: "TBC",
    readTime: "5 Menit",
    date: "20 Mei 2026",
    excerpt: "Peran Pengawas Menelan Obat (PMO) sangat krusial dalam mencegah resistensi obat pada pasien TBC. Kenali strategi terapinya.",
    content: [
      "Pengawas Menelan Obat (PMO) adalah pahlawan tanpa tanda jasa di balik kesembuhan pasien TBC. Tanpa pengawasan ketat, banyak pasien tergoda menghentikan konsumsi obat setelah bulan ketiga karena tubuh terasa bugar, padahal bakteri Mycobacterium belum tuntas diberantas.",
      "1. Pengaturan Jadwal yang Presisi: Infeksi bakteri membutuhkan tekanan konsisten dari senyawa antibiotik. Usahakan OAT ditelan pada jam yang sama setiap hari, idealnya sebelum sarapan pagi untuk penyerapan optimal.",
      "2. Dokumentasi Buku Saku: Buat tabel check-list fisik atau digital. Tiap kali dosis berhasil ditelan, coret tanggal tersebut bersama PMO sebagai jaminan disiplin.",
      "3. Deteksi Efek Samping Ringan: Mengantuk, urin kemerahan (efek rifampisin yang normal), atau sedikit mual ringan harus diantisipasi. Namun jika terjadi mata menguning, gatal hebat, atau gangguan penglihatan, segera lapor ke puskesmas terdekat.",
      "4. Berikan Motivasi Psikologis: Pengobatan 6 bulan rentan memicu jenuh. Bangkitkan semangat pasien dengan terus mengulangi slogan 'TBC Bisa Sembuh Total!'"
    ],
    imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=60",
    likes: 54
  },
  {
    id: "art-2",
    title: "Menguak Bedanya Sesak Napas Asma vs Korban Polusi Udara PM2.5",
    category: "Asma",
    readTime: "7 Menit",
    date: "18 Mei 2026",
    excerpt: "Apakah batuk berulang Anda sekadar pengaruh cuaca buruk perkotaan atau indikasi asma bronkial sensitif? Pelajari perbedaannya.",
    content: [
      "Sering kali kita mengeluh dada sesak setelah pulang bekerja melewati kemacetan kota. Polusi partikulat PM2.5 memang merusak jaringan pernapasan, akan tetapi ada batas klinis tegas yang membedakannya dari asma bronkiale asli.",
      "Asma ditandai dengan hiper-responsivitas bronkus. Saluran udara menyempit drastis secara tiba-tiba akibat penyulut spesifik seperti bulu kucing, asap rokok, atau udara ditiup angin AC dingin.",
      "Ciri khas asma yang tidak dimiliki batuk polusi biasa adalah bunyi 'mengi' atau 'ngik-ngik' yang nyaring saat mengembuskan napas. Selain itu, serangan asma cenderung berpola nokturnal – memuncak di jam 2 pagi ketika kadar hormon adrenalin pencari napas menurun drastis.",
      "Sebaliknya, iritasi PM2.5 polusi urban bersifat konstan. Batuknya berdahak abu-abu kotor, mata perih, dan sesaknya membaik begitu kita berada di dalam ruangan berfilter udara HEPA selama beberapa jam.",
      "Gunakan alat saku Spirometri di BBKPM terdekat untuk mengetahui Volume Ekspirasi Paksa (VEP1) Anda guna mendapatkan kepastian diagnosis."
    ],
    imageUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&auto=format&fit=crop&q=60",
    likes: 82
  },
  {
    id: "art-3",
    title: "Vaksinasi PCV Pada Balita: Melindungi Paru Generasi Emas",
    category: "Pneumonia",
    readTime: "4 Menit",
    date: "14 Mei 2026",
    excerpt: "Pneumonia adalah momok terbesar pemicu mortalitas balita global. Ketahui efektivitas program imunisasi PCV nasional.",
    content: [
      "Pneumonia atau sering dikenal sebagai paru-paru basah menyumbang angka kematian yang tinggi pada anak berusia di bawah 5 tahun di negara berkembang. Infeksi kuman Pneumokokus menyelimuti paru halus bayi dengan lendir kental penutup napas.",
      "Mengapa Vaksin PCV (Pneumococcal Conjugate Vaccine) menjadi jawara pelindung? Vaksin ini melatih antibodi sel tubuh mengenali lapisan luar bakteri Streptococcus pneumoniae sebelum mereka sempat menginvasi sirkulasi darah paru.",
      "Kementerian Kesehatan RI telah menggratiskan pemberian vaksin PCV di Posyandu dan Puskesmas pada usia 2 bulan, 3 bulan, dan dosis penguat (booster) di usia 12 bulan. Jangan lewatkan jadwal ini demi tumbuh kembang anak.",
      "Banyak orang tua takut bayinya mengalami demam pascaimunisasi (KIPI). Gejala tersebut wajar dan akan reda dalam 24 jam dengan kompres hangat dan parasetamol dosis petunjuk dokter. Manfaat proteksinya seumur hidup!"
    ],
    imageUrl: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&auto=format&fit=crop&q=60",
    likes: 91
  }
];

// Interactive Self Assessment Quiz Questions
const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Berapa lama Anda mengalami batuk secara konstan tanpa henti akhir-akhir ini?",
    options: [
      { text: "Hampir tidak pernah batuk, paru terasa bersih", score: 0, tip: "Sangat sehat. Jaga tetap demikian!" },
      { text: "Kadang batuk kering gatal jika terpapar debu tebal/asap rokok", score: 1, tip: "Indikasi alergi debu ringan." },
      { text: "Batuk berdahak konstan selama lebih dari 2 minggu", score: 4, tip: "Lampu kuning pemeriksaan sputum TBC." }
    ]
  },
  {
    id: 2,
    question: "Bagaimanakah pola sesak napas yang Anda rasakan di kehidupan sehari-hari?",
    options: [
      { text: "Napas selalu lega bahkan saat berolahraga intensif", score: 0, tip: "Bagus, elastisitas paru Anda optimal." },
      { text: "Sering sesak tiba-tiba disertai bunyi bersiul ('mengi') terutama saat dingin", score: 3, tip: "Gejala khas asma bronkial sensitif." },
      { text: "Sesak terasa berat di dada disertai demam menggigil hebat dan keringat dingin malam", score: 5, tip: "Indikasi berat infeksi aktif paru (TBC/Pneumonia)." }
    ]
  },
  {
    id: 3,
    question: "Apakah Anda memiliki riwayat kebiasaan merokok aktif atau tinggal serumah dengan perokok berat?",
    options: [
      { text: "Sama sekali tidak merokok dan lingkungan bebas asap rokok", score: 0, tip: "Paru terbebas dari tar merusak silia." },
      { text: "Perokok pasif (sering menghirup asap rokok di rumah atau kantor)", score: 2, tip: "Bahaya laten! Tar menumpuk pasif." },
      { text: "Perokok aktif (lebih dari 5 batang sehari)", score: 4, tip: "Risiko PPOK, bronkitis kronis, dan kanker paru melonjak tajam." }
    ]
  },
  {
    id: 4,
    question: "Apakah Anda pernah mengalami nyeri tajam di dada yang tertusuk saat menghirup oksigen dalam-dalam?",
    options: [
      { text: "Tidak pernah nyeri dada saat bernapas", score: 0, tip: "Pleura (selaput paru) sehat." },
      { text: "Kadang pegal di dada akibat kelelahan otot luar", score: 1, tip: "Nyeri otot dada biasa karena aktivitas berat." },
      { text: "Ya, nyeri tajam seperti menusuk pleura paru yang memburuk ketika batuk", score: 4, tip: "Indikasi radang pleura atau paru-paru basah dipenuhi cairan." }
    ]
  }
];

export default function EdukasiView() {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [likesState, setLikesState] = useState<{ [key: string]: number }>(() => {
    const saved = localStorage.getItem("mavenlung_article_likes");
    if (saved) return JSON.parse(saved);
    // fallback
    return ARTICLES_DATABASE.reduce((acc, art) => {
      acc[art.id] = art.likes;
      return acc;
    }, {} as { [key: string]: number });
  });

  // Quiz States
  const [quizStep, setQuizStep] = useState<number>(0); // 0 = start card, 1-4 = questions, 5 = result card
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [quizTips, setQuizTips] = useState<string[]>([]);

  const handleLike = (articleId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const currentLikes = likesState[articleId] || 0;
    const updated = { ...likesState, [articleId]: currentLikes + 1 };
    setLikesState(updated);
    localStorage.setItem("mavenlung_article_likes", JSON.stringify(updated));
  };

  const startQuiz = () => {
    setQuizStep(1);
    setQuizAnswers([]);
    setQuizTips([]);
  };

  const selectQuizAnswer = (score: number, tip: string) => {
    const nextAnswers = [...quizAnswers, score];
    const nextTips = [...quizTips, tip];
    setQuizAnswers(nextAnswers);
    setQuizTips(nextTips);

    if (quizStep < QUIZ_QUESTIONS.length) {
      setQuizStep(quizStep + 1);
    } else {
      setQuizStep(QUIZ_QUESTIONS.length + 1); // Redirects to results step
    }
  };

  const getQuizResult = () => {
    const totalScore = quizAnswers.reduce((sum, current) => sum + current, 0);
    if (totalScore <= 2) {
      return {
        level: "Rendah (Paru Prima)",
        color: "text-emerald-700 bg-emerald-50 border-emerald-200",
        advice: "Paru-paru Anda menunjukkan indikator vitalitas yang prima! Tetap pertahankan gaya hidup bebas asap rokok, rutin berolahraga lari atau berenang, dan konsumsi makanan berserat. Cegah penyempitan dengan sirkulasi udara bersih harian.",
        action: "Lakukan latihan napas 4-7-8 secara mandiri di menu 'Panduan Pencegahan' untuk menjaga asupan vitalitas paru."
      };
    } else if (totalScore <= 6) {
      return {
        level: "Sedang (Sensitivitas Alergi)",
        color: "text-amber-700 bg-amber-50 border-amber-200",
        advice: "Ada kecenderungan paru-paru Anda sensitif terhadap penimbunan alergen, debu halus, atau polutan kota. Gejala asma ringan atau radang napas akut dapat terstimulasi sewaktu-waktu.",
        action: "Gunakan masker medis saat berkendara, kelola kebersihan kamar dari bantal berbulu kotor, dan sediakan tanaman indoor penyaring zat toksik."
      };
    } else {
      return {
        level: "Tinggi (Alert Skrining Medis)",
        color: "text-rose-700 bg-rose-50 border-rose-200-solid",
        advice: "Perhatian tinggi! Skor akumulasi Anda membuktikan adanya keluhan sirkulasi napas dada yang signifikan (seperti riwayat batuk 2 minggu+, nyeri menusuk pleura paru, atau kebiasaan merokok berat ganda). Kondisi ini sangat direkomendasikan untuk uji diagnosis di faskes.",
        action: "Segera lakukan cek laboratorium sputum dahak TCM (Tes Cepat Molekuler) atau kunjungi Unit DOTS di Puskesmas terdekat Anda untuk penanganan dini bebas biaya."
      };
    }
  };

  return (
    <div className="space-y-16 pb-20">
      
      {/* SECTION Hero / Header */}
      <section className="text-center max-w-4xl mx-auto space-y-4 px-4 pt-8">
        <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold bg-clinical-50 text-clinical-700 tracking-wide uppercase font-mono border border-clinical-100">
          <BookOpen className="w-3.5 h-3.5 mr-1.5 text-clinical-600" /> Pusat Literasi Paru Sehat
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-sage-dark leading-tight">
          Pengetahuan adalah Langkah Utama <span className="text-clinical-600 bg-gradient-to-r from-clinical-600 to-teal-600 bg-clip-text text-transparent">Menuju Napas Lega</span>
        </h1>
        <p className="text-lg text-sage-dark/75 max-w-2xl mx-auto font-sans">
          Membekali diri dengan ilmu terverifikasi medis membebaskan kita dari kepanikan. Pahami penanganan dini penyakit pernapasan hari ini.
        </p>
      </section>

      {/* SECTION Interactive Quiz & Infographic Dashboard (Flex-row) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block: Interactive Self-Assessment Quiz */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-clinical-100 clinical-shadow-lg p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            
            {/* Background design elements */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-clinical-50/40 rounded-full blur-2xl pointer-events-none" />

            {quizStep === 0 && (
              <div className="space-y-6 my-auto text-center py-6">
                <div className="mx-auto w-16 h-16 bg-clinical-50 text-clinical-600 rounded-2xl flex items-center justify-center">
                  <HelpCircle className="w-9 h-9" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-sage-dark">
                    Cek Kesehatan Paru Mandiri
                  </h3>
                  <p className="text-xs text-sage-dark/70 max-w-md mx-auto leading-relaxed">
                    Khawatir dengan batuk berkepanjangan atau sesak dada akhir-akhir ini? Jawab 4 pertanyaan literasi kami untuk mendeteksi tingkat risiko pernapasan Anda.
                  </p>
                </div>
                <div className="p-4 bg-amber-50 rounded-2xl text-amber-800 text-[11px] font-medium leading-relaxed max-w-md mx-auto border border-amber-100">
                  <AlertTriangle className="w-4 h-4 inline-block mr-1.5 text-amber-600 flex-shrink-0 align-text-bottom" />
                  <strong>PENTING:</strong> Penilaian mandiri ini bersifat asisten edukatif murni untuk meningkatkan kesadaran literasi, bukan diagnosa klinis medis formal resmi.
                </div>
                <button
                  id="btn-start-quiz"
                  onClick={startQuiz}
                  className="px-6 py-3 text-xs font-bold text-white bg-clinical-500 rounded-full hover:bg-clinical-600 transition-all inline-flex items-center gap-1"
                >
                  Mulai Skrining Mandiri
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {quizStep > 0 && quizStep <= QUIZ_QUESTIONS.length && (
              <div className="space-y-6 flex-1 flex flex-col justify-between">
                
                {/* Quiz Progress header */}
                <div className="flex justify-between items-center text-xs border-b border-clinical-50 pb-4">
                  <span className="font-mono font-bold text-clinical-600">
                    PERTANYAAN {quizStep} DARI {QUIZ_QUESTIONS.length}
                  </span>
                  <div className="w-1/3 bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-clinical-500 h-full transition-all duration-300"
                      style={{ width: `${(quizStep / QUIZ_QUESTIONS.length) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Question Text */}
                <div className="space-y-4">
                  <h4 className="font-display text-base sm:text-lg font-bold text-sage-dark leading-snug">
                    {QUIZ_QUESTIONS[quizStep - 1].question}
                  </h4>
                  
                  {/* Options List */}
                  <div className="space-y-3">
                    {QUIZ_QUESTIONS[quizStep - 1].options.map((opt, idx) => (
                      <button
                        key={idx}
                        id={`quiz-opt-${idx}`}
                        onClick={() => selectQuizAnswer(opt.score, opt.tip)}
                        className="w-full text-left p-4 rounded-xl border border-clinical-100 hover:border-clinical-400 hover:bg-clinical-50/40 text-xs font-medium text-sage-dark transition-all flex items-center justify-between group"
                      >
                        <span className="leading-relaxed">{opt.text}</span>
                        <ChevronRight className="w-4 h-4 text-clinical-300 group-hover:text-clinical-600 transition-colors ml-2 flex-shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Abort button / Back button */}
                <div className="border-t border-clinical-50 pt-4 flex justify-between text-xs font-semibold">
                  <button
                    onClick={() => setQuizStep(0)}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    Batalkan Tes
                  </button>
                  <span className="text-clinical-400 font-mono">Lung health Evaluator</span>
                </div>

              </div>
            )}

            {quizStep > QUIZ_QUESTIONS.length && (
              <div className="space-y-6 flex-1 flex flex-col justify-between">
                
                <div className="text-center space-y-4 py-4">
                  <div className="inline-flex p-3 bg-clinical-50 text-clinical-600 rounded-full">
                    <Award className="w-7 h-7" />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-sage-dark">
                    Hasil Analisis Literasi Paru Anda
                  </h3>
                </div>

                {/* Score Alert Segment */}
                <div className={`p-5 rounded-2xl border text-xs leading-relaxed space-y-2.5 ${getQuizResult().color}`}>
                  <div className="flex justify-between items-center font-bold">
                    <span>KELAS RISIKO ANDA:</span>
                    <span className="underline font-mono uppercase text-sm tracking-wider font-extrabold">{getQuizResult().level}</span>
                  </div>
                  <p className="font-sans font-medium text-slate-800">
                    {getQuizResult().advice}
                  </p>
                  <div className="border-t border-slate-200/50 pt-2 text-[11px] font-bold text-slate-800">
                    <span className="block mb-1 underline">Rekomendasi Tindakan:</span>
                    {getQuizResult().action}
                  </div>
                </div>

                {/* Tips Accumulation Details accordion */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 max-h-32 overflow-y-auto">
                  <h5 className="font-display text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">
                    CATATAN PERBAIKAN SEBELUMNYA:
                  </h5>
                  <ul className="space-y-1.5 text-[10px] text-slate-600 leading-relaxed font-sans">
                    {quizTips.map((tip, i) => (
                      <li key={i} className="flex items-start">
                        <CheckSquare className="w-3 h-3 text-clinical-500 mr-1.5 mt-0.5 flex-shrink-0" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Reset Quiz Button */}
                <button
                  id="btn-reset-quiz"
                  onClick={() => setQuizStep(0)}
                  className="w-full bg-clinical-500 hover:bg-clinical-600 text-white font-bold text-xs py-3 rounded-xl transition-all flex items-center justify-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Uji Ulang Skrining
                </button>

              </div>
            )}

          </div>

          {/* Right Block: Educational Impact Infographic Dashboard */}
          <div className="lg:col-span-5 bg-gradient-to-br from-clinical-900 to-clinical-950 rounded-3xl p-6 sm:p-8 text-white flex flex-col justify-between shadow-xl relative overflow-hidden">
            {/* Background absolute decor graphics */}
            <div className="absolute -bottom-8 -left-8 w-44 h-44 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="space-y-4">
              <span className="text-[10px] bg-white/10 px-2.5 py-1 rounded font-mono tracking-wider font-semibold">
                LITERASI MENCETAK DAMPAK
              </span>
              <h3 className="font-display text-2xl font-bold leading-tight">
                Mengapa Kesadaran Paru Sangat Menentukan?
              </h3>
              <p className="text-xs text-white/75 leading-relaxed font-sans">
                Kesehatan paru nasional sering kali terhambat bukan karena ketiadaan teknologi obat, melainkan hilangnya akses masyarakat ke literasi dasar yang memadai.
              </p>
            </div>

            {/* Metric Blocks Stack */}
            <div className="space-y-4 my-6">
              <div className="flex items-center space-x-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10">
                <div className="font-display text-2xl font-extrabold text-clinical-200">
                  80%
                </div>
                <div className="text-[11px] text-white/80 leading-snug">
                  Mortalitas pneumonia balita berkurang drastis berkat edukasi tanggap rujukan napas orang tua di pekan pertama demam.
                </div>
              </div>

              <div className="flex items-center space-x-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10">
                <div className="font-display text-2xl font-extrabold text-clinical-200">
                  1/4
                </div>
                <div className="text-[11px] text-white/80 leading-snug">
                  Pasien asma perkotaan berhasil meniadakan kebutuhan obat inhaler darurat setelah diajak melacak kebiasaan tungau debu rumah.
                </div>
              </div>

              <div className="flex items-center space-x-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10">
                <div className="font-display text-2xl font-extrabold text-clinical-200">
                  0 Rp
                </div>
                <div className="text-[11px] text-white/80 leading-snug">
                  Biaya yang ditarik dari seluruh puskesmas nasional untuk obat TBC jenis OAT. Informasi gratis ini jarang diketahui penderita!
                </div>
              </div>
            </div>

            <div className="bg-white/10 p-3.5 rounded-xl text-[10px] leading-relaxed italic text-white/70">
              &ldquo;Paru-paru kita menyaring sekitar 11.000 liter udara kotor setiap hari. Rawatlah organ vital ini selayaknya sebuah taman hayati.&rdquo;
            </div>
          </div>

        </div>
      </section>

      {/* SECTION Popular Articles list */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between sm:items-end border-b border-clinical-100 pb-4 gap-2">
            <div>
              <h3 className="font-display text-2xl font-bold text-sage-dark flex items-center gap-2">
                Artikel Terpopuler
              </h3>
              <p className="text-xs text-sage-dark/70 mt-1">
                Koleksi naskah esai kesehatan paru yang disunting langsung oleh praktisi respirasi dan klinisi.
              </p>
            </div>
            <span className="text-xs text-clinical-600 font-bold bg-clinical-50 px-3 py-1 rounded-full border border-clinical-100 font-mono">
              3 Artikel Aktif
            </span>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ARTICLES_DATABASE.map((art) => {
              const currentLikes = likesState[art.id] ?? art.likes;
              return (
                <article
                  key={art.id}
                  id={`article-card-${art.id}`}
                  onClick={() => setSelectedArticle(art)}
                  className="bg-white rounded-2xl border border-clinical-100 overflow-hidden clinical-shadow-lg flex flex-col justify-between hover:border-clinical-400 cursor-pointer group transition-all duration-300 scale-99 hover:scale-100"
                >
                  <div className="space-y-4">
                    {/* Image Header */}
                    <div className="h-44 relative overflow-hidden">
                      <img
                        src={art.imageUrl}
                        alt={art.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 duration-500 ease-out"
                      />
                      <div className="absolute top-3 left-3 bg-clinical-500 text-white text-[9px] font-mono tracking-widest px-2.5 py-1 rounded font-extrabold uppercase shadow">
                        {art.category}
                      </div>
                    </div>

                    <div className="px-5 space-y-2.5">
                      <div className="flex items-center text-[10px] text-slate-400 space-x-3.5 font-mono">
                        <span className="flex items-center">
                          <Clock className="w-3.5 h-3.5 mr-1" /> {art.readTime}
                        </span>
                        <span className="flex items-center">
                          <Calendar className="w-3.5 h-3.5 mr-1" /> {art.date}
                        </span>
                      </div>
                      <h4 className="font-display text-sm font-bold text-sage-dark leading-snug group-hover:text-clinical-600 transition-colors">
                        {art.title}
                      </h4>
                      <p className="text-xs text-sage-dark/70 leading-relaxed line-clamp-3">
                        {art.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-4.5 border-t border-clinical-50 mt-5 flex justify-between items-center text-xs">
                    <button
                      onClick={(e) => handleLike(art.id, e)}
                      id={`btn-like-${art.id}`}
                      className="inline-flex items-center text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-full font-bold transition-all gap-1.5"
                    >
                      <Heart className="w-3.5 h-3.5 fill-rose-600 text-rose-600" />
                      {currentLikes} Suka
                    </button>
                    <span className="text-clinical-600 font-semibold group-hover:translate-x-1.5 transition-transform duration-300 flex items-center gap-1">
                      Baca Naskah <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION Full Reading Screen Overlay Sheet/Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-hidden border border-clinical-100 flex flex-col justify-between clinical-shadow-lg"
            >
              
              {/* Modal Banner */}
              <div className="h-48 relative overflow-hidden">
                <img
                  src={selectedArticle.imageUrl}
                  alt={selectedArticle.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <button
                  id="btn-close-article-modal"
                  onClick={() => setSelectedArticle(null)}
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-white/95 text-sage-dark hover:bg-white hover:text-clinical-500 shadow-lg justify-center items-center transition-all cursor-pointer"
                  aria-label="Tutup artikel"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-6 text-white space-y-1">
                  <span className="text-[10px] bg-clinical-500 text-white font-mono uppercase tracking-widest font-extrabold px-2 py-0.5 rounded">
                    {selectedArticle.category}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-bold leading-tight line-clamp-2 pr-6">
                    {selectedArticle.title}
                  </h3>
                </div>
              </div>

              {/* Scrollable Contents reading pane */}
              <div className="p-6 sm:p-8 flex-1 overflow-y-auto space-y-5">
                <div className="flex items-center text-slate-400 text-xs font-mono border-b border-clinical-50 pb-3 justify-between">
                  <span>Diterbitkan: {selectedArticle.date}</span>
                  <span>Estimasi bacaan: {selectedArticle.readTime}</span>
                </div>
                
                <div className="space-y-4 text-xs sm:text-sm text-sage-dark/85 leading-relaxed font-sans">
                  {selectedArticle.content.map((para, i) => (
                    <p key={i}>
                      {para}
                    </p>
                  ))}
                </div>
              </div>

              {/* Modal footer values */}
              <div className="p-5 border-t border-clinical-50 bg-slate-50 flex justify-between items-center text-xs">
                <div className="flex items-center text-slate-400 font-mono">
                  <ShieldCheck className="w-4 h-4 text-clinical-500 mr-1.5" />
                  Materi Verifikasi Kesehatan Paru
                </div>
                <button
                  onClick={(e) => handleLike(selectedArticle.id, e)}
                  className="bg-rose-500 hover:bg-rose-600 text-white font-bold px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-sm"
                >
                  <Heart className="w-3.5 h-3.5 fill-white text-white" />
                  Suka ({likesState[selectedArticle.id] ?? selectedArticle.likes})
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
