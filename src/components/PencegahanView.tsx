/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, Calculator, Leaf, Flame, HeartPulse, RefreshCw, 
  HelpCircle, Eye, EyeOff, Sparkles, CheckCircle2, ChevronRight, Play, Square, Info 
} from "lucide-react";

// Toxin flora data
const ACTIVE_FLORA = [
  {
    name: "Lidah Mertua (Sansevieria)",
    scientific: "Dracaena trifasciata",
    absorbs: "Benzena, Formaldehida, Trikloroetilena, & Karbon Monoksida",
    tips: "Mampu menyerap polutan di malam hari saat melepas oksigen segar. Siram 1 kali seminggu; tahan banting.",
    icon: "🌱"
  },
  {
    name: "Sri Rejeki (Aglaonema)",
    scientific: "Aglaonema commutatum",
    absorbs: "Formaldehida, Benzena, & Karbon Monoksida",
    tips: "Tumbuh subur di area kamar lembap berkadar cahaya minim. Pemurni alami kotoran debu rokok pasif.",
    icon: "♣️"
  },
  {
    name: "Lili Perdamaian (Peace Lily)",
    scientific: "Spathiphyllum",
    absorbs: "Formaldehida, Amonia, Benzena",
    tips: "Membantu menekan spora jamur udara pembawa asma sebesar 60%. Siram saat tanah tampak kering kasar.",
    icon: "🌸"
  }
];

// Flip tips cards
const HEALTH_TIPS = [
  {
    question: "Kapan sirkulasi rumah sebaiknya dibuka?",
    answer: "Pagi hari pukul 06.00 - 08.00 pagi. Hindari membuka jendela di siang/sore hari jika rumah berada tepat di pinggir jalan raya berpolutan knalpot.",
    category: "Lingkungan"
  },
  {
    question: "Berapa kelembapan kamar tidur yang ideal?",
    answer: "Berkisar antara 40% - 60%. Jika terlalu kering, tenggorokan mudah teriritasi asma. Jika di atas 70%, spora jamur dnding tumbuh cepat.",
    category: "Higienitas"
  },
  {
    question: "Kenapa minum air putih meringankan batuk?",
    answer: "Hidrasi melunakkan lendir/sputum yang kental di tenggorokan, memudahkan silia paru menyapu bersih tumpukan virus keluar dari bronkus.",
    category: "Kebiasaan"
  }
];

export default function PencegahanView() {
  // Smoke Calculator States
  const [dailySmoke, setDailySmoke] = useState<number>(10);
  const [pricePerPack, setPricePerPack] = useState<number>(35000);
  const [smokeFreeDays, setSmokeFreeDays] = useState<number>(15);
  const [showExplanation, setShowExplanation] = useState<boolean>(true);

  // Breathing Coach States
  const [coachActive, setCoachActive] = useState<boolean>(false);
  const [breathMethod, setBreathMethod] = useState<"box" | "478">("box");
  const [coachStep, setCoachStep] = useState<"inhale" | "hold1" | "exhale" | "hold2">("inhale");
  const [coachTimer, setCoachTimer] = useState<number>(4);
  const [coachTotalCycles, setCoachTotalCycles] = useState<number>(0);

  // Flipping tip card
  const [flippedTipIdx, setFlippedTipIdx] = useState<number | null>(null);

  // Calculations
  const packSize = 16;
  const rawPricePerCigarette = pricePerPack / packSize;
  const totalSavedMoney = Math.round(dailySmoke * rawPricePerCigarette * smokeFreeDays);
  const totalTarAvoidedMg = Math.round(dailySmoke * 12 * smokeFreeDays); // average 12mg tar per cigarette

  // Breathing Coach Core Logic Loop
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (coachActive) {
      interval = setInterval(() => {
        setCoachTimer((prev) => {
          if (prev <= 1) {
            // Transition state logic
            if (breathMethod === "box") {
              // Box Breathing: Inhale (4s) -> Hold (4s) -> Exhale (4s) -> Hold (4s)
              switch (coachStep) {
                case "inhale":
                  setCoachStep("hold1");
                  return 4;
                case "hold1":
                  setCoachStep("exhale");
                  return 4;
                case "exhale":
                  setCoachStep("hold2");
                  return 4;
                case "hold2":
                  setCoachStep("inhale");
                  setCoachTotalCycles((cycles) => cycles + 1);
                  return 4;
              }
            } else {
              // 4-7-8 Breathing: Inhale (4s) -> Hold (7s) -> Exhale (8s) (No third hold)
              switch (coachStep) {
                case "inhale":
                  setCoachStep("hold1");
                  return 7;
                case "hold1":
                  setCoachStep("exhale");
                  return 8;
                case "exhale":
                  setCoachStep("inhale");
                  setCoachTotalCycles((cycles) => cycles + 1);
                  return 4;
                default:
                  setCoachStep("inhale");
                  return 4;
              }
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      setCoachTimer(breathMethod === "box" ? 4 : 4);
      setCoachStep("inhale");
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [coachActive, coachStep, breathMethod]);

  const handleMethodChange = (method: "box" | "478") => {
    setBreathMethod(method);
    setCoachActive(false);
    setCoachStep("inhale");
    setCoachTimer(4);
    setCoachTotalCycles(0);
  };

  const getCoachActionName = () => {
    switch (coachStep) {
      case "inhale":
        return "TARIK NAPAS";
      case "hold1":
        return "TAHAN NAPAS";
      case "exhale":
        return "HEMBUSKAN";
      case "hold2":
        return "TAHAN NAPAS";
    }
  };

  const getCoachActionDesc = () => {
    switch (coachStep) {
      case "inhale":
        return "Tarik napas perlahan dan dalam lewat lubang hidung... Rasakan kekuatan perut Anda.";
      case "hold1":
        return "Rilekskan bahu, tahan sirkulasi oksigen di pusat paru dengan damai.";
      case "exhale":
        return "Tiup udara keluar secara mendesis halus lewat sela-sela gigi bibir Anda.";
      case "hold2":
        return "Tetap tenang sebelum tarikan napas berikutnya dimulai.";
    }
  };

  const getCoachAnimationStyles = () => {
    if (!coachActive) return "scale-100 bg-clinical-50 border-clinical-200";
    switch (coachStep) {
      case "inhale":
        return "scale-145 bg-teal-500/20 border-teal-500 duration-[4000ms] ease-out";
      case "hold1":
        return "scale-145 bg-clinical-600/35 border-clinical-600";
      case "exhale":
        const duration = breathMethod === "478" ? "duration-[8000ms]" : "duration-[4000ms]";
        return `scale-100 bg-amber-500/10 border-amber-500 ${duration} ease-in-out`;
      case "hold2":
        return "scale-100 bg-clinical-100 border-clinical-400";
    }
  };

  const getMilestoneTimeline = () => {
    if (smokeFreeDays <= 0) return "Mulailah hari komitmen Anda!";
    if (smokeFreeDays <= 1) return "Kadar karbon monoksida dan oksigen di dalam darah sirkulasi Anda kembali pulih normal.";
    if (smokeFreeDays <= 3) return "Katup bronkus paru mulai rileks dan aliran asupan napas dada terasa melonggar leluasa.";
    if (smokeFreeDays <= 14) return "Fungsi sirkulasi peredaran darah membaik, elastisitas paru bertambah hingga 30%.";
    return "Silia rambut getar paru pulih sepenuhnya guna menyapu bersih dahak dan sisa virus dari sela tenggorokan Anda.";
  };

  return (
    <div className="space-y-16 pb-20">
      
      {/* SECTION Hero / Header */}
      <section className="text-center max-w-4xl mx-auto space-y-4 px-4 pt-8">
        <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold bg-clinical-50 text-clinical-700 tracking-wide uppercase font-mono border border-clinical-100">
          <ShieldCheck className="w-3.5 h-3.5 mr-1.5 text-clinical-600" /> Panduan Kesehatan & Pencegahan
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-sage-dark leading-tight">
          Napas Lega Dimulai dari Langkah <span className="text-clinical-600 bg-gradient-to-r from-clinical-600 to-teal-600 bg-clip-text text-transparent">Kecil Hari Ini</span>
        </h1>
        <p className="text-lg text-sage-dark/75 max-w-2xl mx-auto font-sans">
          Ubah kebiasaan udara di sekitar Anda. Melalui kontrol asupan zat residu dan latihan sirkulasi mandiri, paru-paru Anda menyembuhkan dirinya sendiri secara cepat.
        </p>
      </section>

      {/* SECTION 1: Smoke-Free Tracker & Benefit Calculator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-clinical-100 clinical-shadow-lg overflow-hidden">
          
          <div className="bg-gradient-to-r from-clinical-800 to-clinical-900 text-white p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1">
              <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded font-mono tracking-wider font-semibold uppercase">
                ALAT KENDALI RESIDU
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold flex items-center gap-2">
                <Flame className="w-6 h-6 text-teal-300 animate-pulse" /> Bebaskan Paru dari Asap
              </h3>
            </div>
            
            <button 
              onClick={() => setShowExplanation(!showExplanation)}
              className="text-xs bg-white/10 hover:bg-white/20 px-3.5 py-1.5 rounded-lg border border-white/20 transition-all font-semibold flex items-center gap-1.5"
            >
              {showExplanation ? <>Sembunyikan Informasi <EyeOff className="w-3.5 h-3.5" /></> : <>Pelajari Dampak <Eye className="w-3.5 h-3.5" /></>}
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            {showExplanation && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="p-4.5 bg-amber-50 rounded-2xl text-amber-900 border border-amber-100/60 leading-relaxed text-xs"
              >
                Setiap 1 batang rokok yang diisap mengandung lebih dari 4.000 bahan kimia berbahaya, di antaranya tar padat yang menempel di silia penyaring paru dan karbon monoksida yang mengikat sel darah merah 200x lebih kuat daripada oksigen harian. Berhenti sekarang meluncurkan fase pembersihan alamiah kilat.
              </motion.div>
            )}

            {/* Config Sliders Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Slider 1: Cigs daily */}
              <div className="space-y-3 p-5 bg-clinical-50/40 rounded-2xl border border-clinical-100/50">
                <label className="block text-xs font-bold text-clinical-950 uppercase tracking-wide font-mono">
                  Rokok Harian Sebelumnya:
                </label>
                <div className="flex justify-between items-baseline">
                  <span className="text-3xl font-display font-extrabold text-sage-dark">
                    {dailySmoke}
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">Batang / Hari</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="40"
                  value={dailySmoke}
                  onChange={(e) => setDailySmoke(parseInt(e.target.value))}
                  className="w-full accent-clinical-600 cursor-ew-resize"
                />
                <span className="text-[10px] text-slate-500 block leading-snug">
                  Setara dengan sekitar {Math.round((dailySmoke / packSize) * 10) / 10} bungkus per hari.
                </span>
              </div>

              {/* Slider 2: Pack Price */}
              <div className="space-y-3 p-5 bg-clinical-50/40 rounded-2xl border border-clinical-100/50">
                <label className="block text-xs font-bold text-clinical-950 uppercase tracking-wide font-mono">
                  Estimasi Harga Per Bungkus:
                </label>
                <div className="flex justify-between items-baseline">
                  <span className="text-2xl font-display font-extrabold text-sage-dark">
                    Rp {(pricePerPack / 1000).toFixed(0)}k
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">Bungkus isi {packSize}</span>
                </div>
                <input
                  type="range"
                  min="15000"
                  max="60000"
                  step="1000"
                  value={pricePerPack}
                  onChange={(e) => setPricePerPack(parseInt(e.target.value))}
                  className="w-full accent-clinical-600 cursor-ew-resize"
                />
                <span className="text-[10px] text-slate-500 block leading-snug">
                  Harga rata-rata nasional berkisar antara Rp 28.000 s/d Rp 45.000.
                </span>
              </div>

              {/* Slider 3: Smoke-Free Days */}
              <div className="space-y-3 p-5 bg-clinical-50/40 rounded-2xl border border-clinical-100/50">
                <label className="block text-xs font-bold text-clinical-950 uppercase tracking-wide font-mono">
                  Durasi Bebas Asap Anda:
                </label>
                <div className="flex justify-between items-baseline">
                  <span className="text-3xl font-display font-extrabold text-teal-700">
                    {smokeFreeDays}
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">Hari Komitmen</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="120"
                  value={smokeFreeDays}
                  onChange={(e) => setSmokeFreeDays(parseInt(e.target.value))}
                  className="w-full accent-teal-600 cursor-ew-resize"
                />
                <span className="text-[10px] text-slate-500 block leading-snug">
                  Makin lama Anda bertahan, pemulihan silia bronkus kian sempurna.
                </span>
              </div>

            </div>

            {/* Calculations Metrics Center */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              
              {/* Money saved and tar avoided */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-emerald-50/40 border border-emerald-100 p-5 rounded-2xl flex flex-col justify-between">
                  <span className="text-[10px] font-bold text-emerald-700 tracking-wider uppercase font-mono mb-2">
                    UANG YANG BERHASIL DISIAPKAN
                  </span>
                  <div className="text-2xl sm:text-3xl font-display font-extrabold text-emerald-800">
                    Rp {totalSavedMoney.toLocaleString("id-ID")}
                  </div>
                  <p className="text-[10px] text-slate-500 mt-2">
                    Dapat dialokasikan untuk nutrisi buah penambah imunitras paru.
                  </p>
                </div>

                <div className="bg-rose-50/30 border border-rose-100 p-5 rounded-2xl flex flex-col justify-between">
                  <span className="text-[10px] font-bold text-rose-700 tracking-wider uppercase font-mono mb-2">
                    ZAT TAR RACUN DIHINDARI
                  </span>
                  <div className="text-2xl sm:text-3xl font-display font-extrabold text-rose-800">
                    {totalTarAvoidedMg.toLocaleString("id-ID")} mg
                  </div>
                  <p className="text-[10px] text-slate-500 mt-2">
                    Materi lengket kecokelatan karsinogenik yang batal mengerak di kantung paru.
                  </p>
                </div>
              </div>

              {/* Dynamic Health Recovery Milestones */}
              <div className="bg-clinical-50/50 p-5 rounded-2xl border border-clinical-100/60 flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center text-[10px] font-bold text-clinical-600 tracking-widest font-mono uppercase mb-2">
                    <Sparkles className="w-3 h-3 mr-1" /> Capaian Regenerasi Paru:
                  </span>
                  <p className="text-xs text-sage-dark font-medium leading-relaxed">
                    {getMilestoneTimeline()}
                  </p>
                </div>
                <div className="text-[10pt] text-slate-400 italic mt-3 border-t border-clinical-100/50 pt-2 text-right">
                  Target berikutnya: 90 Hari pemulihan bronkiolus.
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* SECTION 2: Dynamic circular Breath Exercise Coach */}
      <section className="bg-sage-backdrop border-y border-clinical-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left informational block */}
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center px-2.5 py-1 rounded bg-clinical-50 text-clinical-700 text-[10px] font-semibold font-mono uppercase">
                <HeartPulse className="w-3.5 h-3.5 mr-1" /> Sesi Relaksasi Paru Aktif
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-sage-dark leading-tight">
                Latih Kelenturan Saluran Alveoli Anda
              </h3>
              <p className="text-xs text-sage-dark/75 leading-relaxed font-sans">
                Rangkaian pernapasan berirama (Pranayama) membantu membebaskan endapan sisa karbondioksida di dasar paru, mengurangi sensitivitas alergi asma, dan menurunkan kecemasan mental. Gunakan salah satu metode andalan di bawah secara konsisten.
              </p>

              {/* Selector buttons */}
              <div className="space-y-3">
                <button
                  onClick={() => handleMethodChange("box")}
                  className={`w-full text-left p-4 rounded-2xl border transition-all ${
                    breathMethod === "box"
                      ? "bg-white border-clinical-500 shadow-sm"
                      : "bg-transparent border-clinical-100 hover:bg-white/40"
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-display font-bold text-xs text-sage-dark">
                      Metode Kotak (Box Breathing - 4:4:4:4)
                    </span>
                    {breathMethod === "box" && <span className="text-[9px] bg-clinical-500 text-white font-mono px-2 py-0.5 rounded font-bold">AKTIF</span>}
                  </div>
                  <p className="text-[10px] text-slate-500 leading-normal">
                    Fokus penyetabilan denyut nadi jantung. Banyak diajarkan untuk meredakan kepanikan asma ringan atau kecemasan sesak.
                  </p>
                </button>

                <button
                  onClick={() => handleMethodChange("478")}
                  className={`w-full text-left p-4 rounded-2xl border transition-all ${
                    breathMethod === "478"
                      ? "bg-white border-clinical-500 shadow-sm"
                      : "bg-transparent border-clinical-100 hover:bg-white/40"
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-display font-bold text-xs text-sage-dark">
                      Pranayama Rileksasi 4-7-8 (Deep Peace)
                    </span>
                    {breathMethod === "478" && <span className="text-[9px] bg-clinical-500 text-white font-mono px-2 py-0.5 rounded font-bold">AKTIF</span>}
                  </div>
                  <p className="text-[10px] text-slate-500 leading-normal">
                    Sangat ampuh menenangkan alveoli, menurunkan hormon kortisol stres, dan membantu penderita asma tertidur pulas dalam kenyamanan sirkulasi segar.
                  </p>
                </button>
              </div>
            </div>

            {/* Right Interactive Circle Coaching element */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-clinical-100 clinical-shadow-lg flex flex-col items-center justify-between min-h-[440px]">
              
              <div className="text-center space-y-1">
                <span className="text-[10px] font-mono text-clinical-600 font-bold uppercase tracking-widest">
                  {breathMethod === "box" ? "POLA LATIHAN: METODE KOTAK" : "POLA LATIHAN: METODE 4-7-8"}
                </span>
                <h4 className="font-display font-medium text-sage-dark text-xs">
                  Siklus Berjalan Bebas: <span className="font-mono font-bold text-clinical-700 bg-clinical-100 px-2 py-0.5 rounded">{coachTotalCycles} Siklus</span>
                </h4>
              </div>

              {/* Dynamic Scaling coaching ring */}
              <div className="my-6 relative flex items-center justify-center h-52 w-52">
                <div className={`w-36 h-36 rounded-full border-4 flex flex-col items-center justify-center transition-all cursor-pointer select-none ${getCoachAnimationStyles()}`}>
                  <span className="text-3xl font-display font-extrabold text-sage-dark">
                    {coachTimer}
                  </span>
                  <span className="text-[10px] font-mono tracking-widest font-extrabold text-clinical-800 mt-1 uppercase text-center leading-tight">
                    {getCoachActionName()}
                  </span>
                </div>
              </div>

              <div className="text-center max-w-md space-y-4">
                <p className="text-xs font-semibold text-sage-dark/80 min-h-12 leading-relaxed">
                  {coachActive ? getCoachActionDesc() : "Duduklah dalam posisi bersila santai. Siapkan pernapasan Anda, lalu tekan tombol 'Mulai Latihan' di bawah."}
                </p>

                <div className="flex gap-2 justify-center">
                  <button
                    id="btn-breathing-coach-toggle"
                    onClick={() => setCoachActive(!coachActive)}
                    className={`px-6 py-2.5 text-xs font-bold rounded-full inline-flex items-center gap-1.5 transition-all shadow ${
                      coachActive 
                        ? "bg-rose-600 hover:bg-rose-700 text-white" 
                        : "bg-clinical-500 hover:bg-clinical-600 text-white"
                    }`}
                  >
                    {coachActive ? (
                      <>
                        <Square className="w-3.5 h-3.5" /> Hentikan Pelatih
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" /> Mulai Pelatih Napas
                      </>
                    )}
                  </button>

                  {coachActive && (
                    <button
                      onClick={() => {
                        setCoachActive(false);
                        setCoachStep("inhale");
                        setCoachTimer(4);
                        setCoachTotalCycles(0);
                      }}
                      className="px-4 py-2.5 text-xs font-bold border border-slate-200 hover:bg-slate-50 text-slate-500 rounded-full transition"
                    >
                      Reset Siklus
                    </button>
                  )}
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: Create Air Quality ( Flora catalog) and Health Flip Tips */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Flora Grid panel */}
          <div className="lg:col-span-7 space-y-6">
            <div className="border-b border-clinical-100 pb-4">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-sage-dark flex items-center gap-2">
                <Leaf className="w-6 h-6 text-teal-600" />
                Ciptakan Ruang Napas Bersih (Tanaman Indoor)
              </h3>
              <p className="text-xs text-sage-dark/70 mt-1">
                Tanaman dalam ruangan menyaring kandungan sisa udara kotor (VOC) secara alami. Rujuk rekomendasi botani kami.
              </p>
            </div>

            <div className="space-y-4">
              {ACTIVE_FLORA.map((flora, idx) => (
                <div 
                  key={idx}
                  className="p-5 bg-white border border-clinical-100 rounded-2xl clinical-shadow-lg flex gap-4 items-start scale-98 hover:scale-100 duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-clinical-50 text-2xl flex items-center justify-center flex-shrink-0 border border-clinical-100">
                    {flora.icon}
                  </div>
                  <div className="space-y-2 flex-1">
                    <div className="flex justify-between items-baseline flex-wrap gap-1">
                      <h4 className="font-display font-bold text-sm text-sage-dark">
                        {flora.name}
                      </h4>
                      <span className="text-[10px] text-slate-400 italic font-mono uppercase font-bold">
                        {flora.scientific}
                      </span>
                    </div>
                    
                    <div className="text-[11px] font-sans leading-relaxed text-sage-dark/85">
                      <span className="font-semibold text-clinical-700 font-mono">Menyerap Toksin: </span>
                      {flora.absorbs}
                    </div>

                    <div className="p-2.5 bg-slate-50 border-l-2 border-clinical-300 rounded-r text-[10px] text-slate-600 font-medium">
                      <strong>Merawat Tanaman:</strong> {flora.tips}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick FAQ / Flip health tips accordion */}
          <div className="lg:col-span-5 bg-white border border-clinical-100 rounded-3xl p-6 sm:p-8 clinical-shadow-lg space-y-6">
            <div className="border-b border-clinical-50 pb-4">
              <h4 className="font-display font-bold text-lg text-sage-dark flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-clinical-600" />
                Tahukah Anda?
              </h4>
              <p className="text-[11px] text-slate-500 leading-normal mt-1">
                Kumpulan mitos dan fakta seputar pernapasan yang sering beredar di luar lingkungan faskes medis. Klik kartu tip di bawah untuk membalik.
              </p>
            </div>

            {/* Toggle Tips cards stacked */}
            <div className="space-y-3">
              {HEALTH_TIPS.map((tip, idx) => {
                const isFlipped = flippedTipIdx === idx;
                return (
                  <div
                    key={idx}
                    id={`health-tip-card-${idx}`}
                    onClick={() => setFlippedTipIdx(isFlipped ? null : idx)}
                    className={`p-4 rounded-xl border cursor-pointer select-none transition-all duration-300 relative overflow-hidden ${
                      isFlipped 
                        ? "bg-clinical-500 text-white border-clinical-600 shadow-inner" 
                        : "bg-clinical-50/20 border-clinical-100 hover:bg-clinical-50/50"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        isFlipped ? "bg-white/20 text-white" : "bg-clinical-100 text-clinical-800"
                      }`}>
                        {tip.category}
                      </span>
                      <span className={`text-[10px] font-semibold font-mono ${isFlipped ? "text-white/60" : "text-slate-400"}`}>
                        {isFlipped ? "Klik Tutup" : "Klik Baca"}
                      </span>
                    </div>

                    <h5 className="font-display text-xs.5 font-bold leading-snug">
                      {tip.question}
                    </h5>

                    <AnimatePresence>
                      {isFlipped && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="text-xs text-white/90 leading-relaxed mt-3.5 pt-3.5 border-t border-white/20 font-sans"
                        >
                          {tip.answer}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Clinical Warning helper block */}
            <div className="p-3.5 bg-amber-50 text-amber-900 border border-amber-100 text-[10px] rounded-xl flex items-start gap-1.5 leading-normal">
              <Info className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
              <span>Gunakan saringan filter HEPA bersertifikat efisiensi 99.97% di dalam kamar jika Anda memiliki asma atau alergi debu yang sering kumat di malam hari.</span>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
