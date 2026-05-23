/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Activity, ShieldAlert, CheckCircle2, UserCheck, Phone, MapPin, Search, 
  ChevronRight, Award, Flame, Timer, Play, Pause, RefreshCw, Star, Info, HeartPulse 
} from "lucide-react";
import { LungCondition, MedicalClinic } from "../types";

// Static database of main lung conditions
const LUNG_CONDITIONS: LungCondition[] = [
  {
    id: "tbc",
    name: "Tuberkulosis (TBC)",
    scientificName: "Mycobacterium tuberculosis",
    brief: "Infeksi bakteri menular pada paru yang menuntut pengobatan disiplin tanpa putus.",
    overview: "TBC adalah penyakit infeksi paru kronis yang disebabkan oleh bakteri Mycobacterium tuberculosis. Penyakit ini menyebar melalui udara (droplet) saat penderita batuk atau bersin. Meskipun terdengar mengkhawatirkan, TBC sepenuhnya dapat disembuhkan total jika diobati secara teratur selama minimal 6 bulan dengan panduan obat antituberkulosis (OAT).",
    symptoms: [
      "Batuk terus-menerus selama lebih dari 2 minggu (sering kali berdahak atau berdarah)",
      "Nyeri dada saat bernapas atau batuk",
      "Demam ringan atau meriang berkepanjangan",
      "Keluarnya keringat dingin tanpa sebab di malam hari",
      "Penurunan berat badan yang drastis tanpa direncanakan"
    ],
    riskFactors: [
      "Kontak erat dengan penderita TBC aktif yang belum diobati",
      "Sistem imun yang lemah (misal pendamping HIV, diabetes berat, kurang gizi)",
      "Gaya hidup tidak sehat termasuk merokok aktif dan penyalahgunaan zat",
      "Tinggal di lingkungan dengan sirkulasi udara yang pengap atau padat penduduk"
    ],
    prevention: [
      "Pemberian vaksin BCG secara terjadwal pada bayi baru lahir",
      "Menutup mulut ketika bersin atau batuk dengan tisu atau siku tangan bagian dalam",
      "Memastikan rumah Anda memiliki ventilasi yang baik agar sinar matahari pagi masuk",
      "Menjalankan skrining kontak erat jika salah satu anggota keluarga terdiagnosa TBC"
    ],
    statistic: "95%",
    statisticDesc: "Tingkat kesembuhan total penderita TBC yang mematuhi rejimen pengobatan 6 bulan tanpa jeda.",
    imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=60"
  },
  {
    id: "pneumonia",
    name: "Pneumonia (Paru-Paru Basah)",
    scientificName: "Streptococcus pneumoniae",
    brief: "Infeksi akut yang menyebabkan kantung udara paru meradang dan dipenuhi cairan.",
    overview: "Pneumonia adalah infeksi paru-paru akut yang menyerang alveoli (kantung udara kecil), menyebabkan alveoli tersebut dipenuhi cairan atau nanah. Ini mengganggu transfer oksigen ke darah. Pneumonia bisa dipicu oleh bakteri, virus, atau jamur, dan membutuhkan penanganan medis segera terutama pada anak-anak dan lansia.",
    symptoms: [
      "Batuk berdahak kental berwarna kuning, kehijauan, atau berdarah",
      "Napas terasa cepat, pendek, dan sangat tersengal-sengal",
      "Demam tinggi disertai menggigil mengguncang tubuh",
      "Nyeri dada tajam seperti tertusuk yang memburuk saat menghirup napas dalam",
      "Kebingungan atau disorientasi mental (terutama pada lansia di atas 65 tahun)"
    ],
    riskFactors: [
      "Anak-anak berusia di bawah 5 tahun atau orang tua berusia di atas 65 tahun",
      "Riwayat penyakit paru kronis seperti PPOK atau Asma",
      "Pasien yang sedang dirawat di ruang perawatan intensif RS (VAP)",
      "Kebiasaan merokok berulang yang merusak rambut getar pelindung paru (silia)"
    ],
    prevention: [
      "Mendapatkan vaksinasi Pneumokokus (PCV/PPSV) dan vaksin Influenza tahunan",
      "Menjaga imunitas tubuh tetap prima dengan makanan bernutrisi tinggi",
      "Mencuci tangan dengan sabun secara menyeluruh sesudah dari luar rumah",
      "Memperbaiki sanitasi lingkungan hidup dari debu dan polutan kimia"
    ],
    statistic: "90%+",
    statisticDesc: "Efektivitas vaksin Conjugate Pneumokokus (PCV) dalam mencegah infeksi parah pada anak kecil.",
    imageUrl: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&auto=format&fit=crop&q=60"
  },
  {
    id: "asma",
    name: "Asma Pernapasan",
    scientificName: "Asthma Bronchiale",
    brief: "Penyempitan saluran napas kronis akibat respons berlebih terhadap zat pemicu.",
    overview: "Asma adalah kondisi peradangan kronis pada saluran udara yang membuat dinding saluran menjadi bengkak, sensitif, dan mudah menyempit ketika terpapar faktor pencetus. Meskipun asma tidak dapat sepenuhnya dihilangkan, gejalanya sangat bisa dikendalikan secara total sehingga pasien dapat berolahraga dan beraktivitas normal tanpa hambatan.",
    symptoms: [
      "Napas berbunyi nyaring atau mendecit (mengi/wheezing) terutama saat mengembuskan napas",
      "Sesak dada terasa seperti terikat kencang oleh sabuk",
      "Batuk kering berulang, sering kali memburuk di malam atau dini hari yang dingin",
      "Serangan sesak napas mendadak akibat kelelahan atau paparan debu"
    ],
    riskFactors: [
      "Memiliki riwayat alergi keluarga atau penyakit kulit atopik (eksim)",
      "Terpapar zat alergen lingkungan seperti tungau debu rumah, serbuk sari, dan bulu hewan",
      "Perubahan cuaca ekstrem (angin dingin) atau beraktivitas berat dalam kondisi lelah",
      "Paparan asap rokok pasif sejak masa anak-anak"
    ],
    prevention: [
      "Mengidentifikasi secara saksama pencetus asma pribadi dan menghindarinya",
      "Menyediakan inhaler pereda cepat (Reliever) ke mana pun Anda pergi",
      "Menggunakan seprai mikrofiber antipolusi yang rutin dicuci air hangat",
      "Melakukan olahraga terarah dengan pemanasan yang cermat seperti berenang ringan"
    ],
    statistic: "300 Juta",
    statisticDesc: "Jumlah sahabat asma di seluruh penjuru dunia yang sukses menjalani hidup produktif mandiri.",
    imageUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&auto=format&fit=crop&q=60"
  }
];

// Patient story data
const PATIENT_STORIES = [
  {
    name: "Pak Budi Hartono (52)",
    condition: "Alumni TBC Paru Komit",
    history: "Didiagnosis TBC kronis dengan batuk darah hebat pada tahun 2024. Sempat merasa depresi karena stigma masyarakat.",
    quote: "Kunci sembuh dari TBC hanyalah satu: DISIPLIN obat. Jangan pernah bolos minum obat meskipun badan sudah dirasa sehat pada bulan ketiga. Saya disiplin selama 6 bulan penuh dan kini paru saya dinyatakan bersih!",
    tips: "Minum obat pada waktu yang sangat presisi di pagi hari, dan pastikan ada anggota keluarga yang bertindak sebagai Pengawas Menelan Obat (PMO)."
  },
  {
    name: "Ibu Siska Amelia (34)",
    condition: "Pejuang Asma Aktif & Pelari",
    history: "Mengidap asma bronkial sejak usia 8 tahun. Selalu takut berolahraga dan merasa paru-parunya sangat lemah.",
    quote: "Dulu saya mencuci piring saja sesak. Namun setelah berkonsultasi dengan spesialis paru dan memahami pemicu asma saya (udara dingin ekstrem), saya menyiasatinya dengan pemanasan ekstra. Minggu lalu saya menyelesaikan lari 10 Km pertama!",
    tips: "Selalu ketahui perbedaan inhaler Controller (pencegah harian) dan Reliever (penyelamat darurat). Hindari polutan jalanan."
  },
  {
    name: "Adik Dika Pratama (4)",
    condition: "Pulih Pneumonia Berat",
    history: "Sempat dirawat inap di NICU akibat Pneumokokus parah dengan napas cepat bergelombang pada umur 2 tahun.",
    quote: "Disampaikan oleh Ibunya: 'Sebagai orang tua, saya panik sekali ketika dada Dika cekung saat napas. Berkat imunisasi PCV lengkap pascapemulihan dan pola ruang steril di rumah menggunakan HEPA filter, Dika sekarang bertumbuh ceria tanpa sisa infeksi.'",
    tips: "Jangan sepelekan batuk berdahak anak yang disertai demam menggigil tinggi. Segera cari ruang IGD rumah sakit."
  }
];

// Reliable Clinics Database
const CLINIC_LIST: MedicalClinic[] = [
  {
    id: "clinic-1",
    name: "RS Persahabatan - Pusat Respirasi Nasional",
    city: "Jakarta",
    type: "Rumah Sakit",
    address: "Jl. Persahabatan Raya No.1, Rawamangun, Pulo Gadung, Jakarta Timur",
    phone: "(021) 4891708",
    features: ["DOTS TBC Paripurna", "Poliklinik Multi-Disiplin Paru", "Instalasi Gawat Darurat Asthma Inhal", "Laboratorium Sputum Cepat (TCM)"],
    rating: 4.9,
    latitude: -6.1956,
    longitude: 106.8837
  },
  {
    id: "clinic-2",
    name: "Balai Besar Kesehatan Paru Masyarakat (BBKPM)",
    city: "Bandung",
    type: "Klinik Spesialis",
    address: "Jl. Cibadak No. 251, Jamika, Kec. Bojongloa Kaler, Kota Bandung",
    phone: "(022) 6010074",
    features: ["Skrining Swadaya TBC", "Terapi Asma Anak-Lansia", "Fisioterapi Paru Pasca-Infeksi", "Konseling Berhenti Merokok"],
    rating: 4.8,
    latitude: -6.9189,
    longitude: 107.5912
  },
  {
    id: "clinic-3",
    name: "RSUD Dr. Soetomo - Departemen Pulmonologi",
    city: "Surabaya",
    type: "Rumah Sakit",
    address: "Jl. Mayjen Prof. Dr. Moestopo No.6-8, Airlangga, Kec. Gubeng, Kota Surabaya",
    phone: "(031) 5501078",
    features: ["Unit Isolasi Tekanan Negatif", "Fasilitas TCM GeneXpert", "Imunisasi PCV Anak Terarah"],
    rating: 4.8,
    latitude: -7.2687,
    longitude: 112.7584
  },
  {
    id: "clinic-4",
    name: "Puskesmas Menteng - Klinik TBC DOTS",
    city: "Jakarta",
    type: "Puskesmas",
    address: "Jl. Pegangsaan Barat No.14, Menteng, Jakarta Pusat",
    phone: "(021) 3144577",
    features: ["Program OAT Gratis Terpantau", "Konseling PMO Paru", "Penyuluhan Kesehatan Lingkungan"],
    rating: 4.7,
    latitude: -6.1983,
    longitude: 106.8329
  },
  {
    id: "clinic-5",
    name: "RSUP H. Adam Malik - Divisi Paru & Alergi",
    city: "Medan",
    type: "Rumah Sakit",
    address: "Jl. Bunga Lau No.17, Kemenangan Tani, Kec. Medan Tuntungan, Kota Medan",
    phone: "(061) 8360051",
    features: ["Uji Provokasi Bronkus (Asma)", "Klinik TBC Kebal Obat (MDR-TB)", "Rehabilitasi Fisik Paru"],
    rating: 4.7,
    latitude: 3.5204,
    longitude: 98.6074
  },
  {
    id: "clinic-6",
    name: "BBKPM Surakarta / Cabang Yogyakarta Mandiri",
    city: "Yogyakarta",
    type: "Klinik Spesialis",
    address: "Jl. Kaliurang Km 6.5, Sleman, DI Yogyakarta",
    phone: "(0274) 885671",
    features: ["Spirometri Pengukur Kapasitas Paru", "Terapi Nebulisasi Asma Akut", "Kolektivitas Dahak Door-to-Door"],
    rating: 4.6,
    latitude: -7.7412,
    longitude: 110.3801
  }
];

export default function KondisiView() {
  const [selectedCondition, setSelectedCondition] = useState<string>("tbc");
  const [filterCity, setFilterCity] = useState<string>("Semua");
  const [filterType, setFilterType] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedClinic, setSelectedClinic] = useState<MedicalClinic | null>(null);

  // Breath capacity holding game state
  const [breathState, setBreathState] = useState<"idle" | "inhaling" | "holding" | "exhaling" | "complete">("idle");
  const [breathTimer, setBreathTimer] = useState<number>(0);
  const [recordBholds, setRecordBholds] = useState<number[]>(() => {
    const saved = localStorage.getItem("mavenlung_breath_records");
    return saved ? JSON.parse(saved) : [];
  });
  const [holdInterval, setHoldInterval] = useState<NodeJS.Timeout | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (breathState === "holding") {
      interval = setInterval(() => {
        setBreathTimer((prev) => prev + 1);
      }, 1000);
      setHoldInterval(interval);
    } else {
      if (holdInterval) {
        clearInterval(holdInterval);
        setHoldInterval(null);
      }
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [breathState]);

  const handleBreathAction = () => {
    if (breathState === "idle") {
      setBreathState("inhaling");
      setBreathTimer(0);
      // Automatically shift to "holding" after 4 seconds of inhalation
      setTimeout(() => {
        setBreathState("holding");
      }, 4000);
    } else if (breathState === "holding") {
      // User is holding, clicked to release/exhale
      setBreathState("exhaling");
      const currentHold = breathTimer;
      if (currentHold > 0) {
        const updated = [currentHold, ...recordBholds].slice(0, 5);
        setRecordBholds(updated);
        localStorage.setItem("mavenlung_breath_records", JSON.stringify(updated));
      }
      // Outhale 4 seconds
      setTimeout(() => {
        setBreathState("complete");
      }, 4000);
    } else if (breathState === "complete" || breathState === "exhaling") {
      setBreathState("idle");
      setBreathTimer(0);
    }
  };

  const getBreathCircleStyle = () => {
    switch (breathState) {
      case "inhaling":
        return "scale-140 bg-teal-500/20 border-teal-500 duration-[4000ms] ease-out";
      case "holding":
        return "scale-140 bg-clinical-500/45 border-clinical-600 animate-pulse duration-1000";
      case "exhaling":
        return "scale-100 bg-amber-500/20 border-amber-500 duration-[4000ms] ease-in";
      case "complete":
        return "scale-105 bg-emerald-500/30 border-emerald-500";
      default:
        return "scale-100 bg-clinical-50 border-clinical-200";
    }
  };

  const getBreathInstructionText = () => {
    switch (breathState) {
      case "inhaling":
        return "Tarik Napas perlahan lewat hidung... Rasakan dada membesar (4 Detik)";
      case "holding":
        return "Tahan Napas Anda dengan rileks. Klik tombol 'Selesai Tahan' jika sudah mencapai batas nyaman Anda.";
      case "exhaling":
        return "Hembuskan perlahan lewat mulut dengan santai... (4 Detik)";
      case "complete":
        return `Selesai! Anda menahan napas selama ${breathTimer} detik. Sungguh latihan ventilasi yang aman!`;
      default:
        return "Siap meningkatkan rasa eling paru? Duduk tegak secara rileks lalu klik Mulai Uji.";
    }
  };

  const activeConditionData = LUNG_CONDITIONS.find(c => c.id === selectedCondition) || LUNG_CONDITIONS[0];

  // Filtering Clinics
  const filteredClinics = CLINIC_LIST.filter(clinic => {
    const matchesCity = filterCity === "Semua" || clinic.city === filterCity;
    const matchesType = filterType === "Semua" || clinic.type === filterType;
    const matchesSearch = searchQuery === "" || 
      clinic.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      clinic.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase())) ||
      clinic.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesType && matchesSearch;
  });

  return (
    <div className="space-y-16 pb-20">
      
      {/* SECTION Hero / Header */}
      <section className="text-center max-w-4xl mx-auto space-y-4 px-4 pt-8">
        <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold bg-clinical-50 text-clinical-700 tracking-wide uppercase font-mono border border-clinical-100">
          <Activity className="w-3.5 h-3.5 mr-1.5 text-clinical-600" /> Memahami Kondisi Paru Utama
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-sage-dark leading-tight">
          Napas Lega untuk Hidup yang <span className="text-clinical-600 bg-gradient-to-r from-clinical-600 to-teal-600 bg-clip-text text-transparent">Lebih Bermakna</span>
        </h1>
        <p className="text-lg text-sage-dark/75 max-w-2xl mx-auto font-sans">
          Kenali gejala, pemicu, dan jalan kesembuhan dari penyakit respirasi paling umum di Indonesia. Pengetahuan dini menyelamatkan jutaan napas.
        </p>
      </section>

      {/* SECTION 3 Primary Conditions Explorer */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left panel: Selector cards */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            <h3 className="font-display text-xs font-bold text-clinical-500 uppercase tracking-widest px-1">
              Daftar Penyakit Respirasi
            </h3>
            <div className="space-y-3">
              {LUNG_CONDITIONS.map((cond) => (
                <button
                  key={cond.id}
                  id={`cond-tab-${cond.id}`}
                  onClick={() => setSelectedCondition(cond.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 ${
                    selectedCondition === cond.id
                      ? "bg-white border-clinical-500 shadow-md ring-2 ring-clinical-500/10"
                      : "bg-white/60 border-clinical-100 hover:border-clinical-300 hover:bg-white"
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-display text-lg font-bold text-sage-dark">
                      {cond.name}
                    </span>
                    <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-clinical-50 text-clinical-700 border border-clinical-100 font-semibold uppercase">
                      {cond.statistic}
                    </span>
                  </div>
                  <p className="text-xs text-sage-dark/70 line-clamp-2">
                    {cond.brief}
                  </p>
                  <div className="mt-3 flex items-center text-xs font-semibold text-clinical-600">
                    Pelajari Selengkapnya
                    <ChevronRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
                  </div>
                </button>
              ))}
            </div>

            {/* Quick Stat Card */}
            <div className="bg-gradient-to-br from-clinical-800 to-clinical-950 p-6 rounded-2xl text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <HeartPulse className="w-32 h-32 text-stone-100" />
              </div>
              <div className="relative z-10 space-y-3">
                <span className="inline-block px-2 py-0.5 rounded bg-white/10 text-[10px] font-mono tracking-wider">
                  STATISTIK UTAMA
                </span>
                <div className="font-display text-4xl font-extrabold text-clinical-100">
                  {activeConditionData.statistic}
                </div>
                <p className="text-xs text-white/80 leading-relaxed font-sans">
                  {activeConditionData.statisticDesc}
                </p>
              </div>
            </div>
          </div>

          {/* Right panel: Dynamic Details Panel */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-clinical-100 clinical-shadow-lg overflow-hidden flex flex-col">
            <div className="h-64 relative overflow-hidden">
              <img
                src={activeConditionData.imageUrl}
                alt={activeConditionData.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <span className="text-xs font-mono text-clinical-200 tracking-wider italic">
                  {activeConditionData.scientificName}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold">
                  {activeConditionData.name}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8 flex-1">
              <div>
                <h4 className="font-display text-sm font-bold text-clinical-600 uppercase tracking-wider mb-2">
                  Tinjauan Klinis
                </h4>
                <p className="text-sage-dark/80 text-sm leading-relaxed">
                  {activeConditionData.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-sage-light/60 p-5 rounded-2xl border border-clinical-100/50">
                  <div className="flex items-center space-x-2 text-rose-700 mb-3">
                    <ShieldAlert className="w-5 h-5 flex-shrink-0" />
                    <h5 className="font-display text-sm font-bold">Gejala yang Umum</h5>
                  </div>
                  <ul className="space-y-2.5">
                    {activeConditionData.symptoms.map((symp, i) => (
                      <li key={i} className="flex items-start text-xs text-sage-dark/85 leading-relaxed">
                        <span className="font-mono text-[10px] bg-rose-50 text-rose-700 w-5 h-5 rounded-full flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 font-bold">
                          {i + 1}
                        </span>
                        {symp}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-sage-light/60 p-5 rounded-2xl border border-clinical-100/50">
                  <div className="flex items-center space-x-2 text-amber-800 mb-3">
                    <Flame className="w-5 h-5 flex-shrink-0 text-amber-600" />
                    <h5 className="font-display text-sm font-bold">Faktor Risiko Tinggi</h5>
                  </div>
                  <ul className="space-y-2.5">
                    {activeConditionData.riskFactors.map((risk, i) => (
                      <li key={i} className="flex items-start text-xs text-sage-dark/85 leading-relaxed">
                        <span className="font-mono text-[10px] bg-amber-50 text-amber-700 w-5 h-5 rounded-full flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 font-bold">
                          {i + 1}
                        </span>
                        {risk}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-clinical-100 pt-6">
                <div className="flex items-center space-x-2 text-clinical-700 mb-3">
                  <CheckCircle2 className="w-5 h-5 text-clinical-600" />
                  <h5 className="font-display text-sm font-bold">Langkah Pencegahan Utama</h5>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {activeConditionData.prevention.map((prev, i) => (
                    <div key={i} className="flex items-center p-3 rounded-xl bg-clinical-50/40 text-xs text-sage-dark/95 border border-clinical-100/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-clinical-500 mr-2.5 flex-shrink-0" />
                      <span>{prev}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION Langer Kecil: Diaphragmatic Breath Tracker Game and Story Section (Side-by-side) */}
      <section className="bg-sage-light border-y border-clinical-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Interactive Breath Hold Trainer */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-clinical-100 clinical-shadow-lg flex flex-col justify-between">
              <div className="space-y-3 mb-6">
                <span className="inline-flex items-center px-2.5 py-1 rounded bg-teal-50 text-teal-700 text-[10px] font-semibold font-mono uppercase">
                  <Timer className="w-3.5 h-3.5 mr-1" /> Langkah Kecil untuk Napas Lebih Panjang
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-sage-dark">
                  Pelatihan Kapasitas & Penguatan Katup Paru
                </h3>
                <p className="text-xs text-sage-dark/75 leading-relaxed font-sans">
                  Seringkali kita hanya bernapas dangkal secara tidak sadar. Latih kendali asupan oksigen Anda dengan uji tahan napas santai (aman dan terkendali). Jangan memaksakan diri melebihi kenyamanan Anda.
                </p>
              </div>

              {/* Dynamic Breathing Coaching Visualizer */}
              <div className="flex flex-col items-center justify-center py-6">
                <div className="relative flex items-center justify-center">
                  {/* Dynamic outer ring */}
                  <div className={`absolute w-44 h-44 rounded-full border-4 border-dashed animate-spin duration-[10s] ease-linear opacity-20 ${
                    breathState === "holding" ? "border-clinical-600" : "border-clinical-300"
                  }`} />
                  
                  {/* Outer circle scaling natively based on breath state */}
                  <div className={`w-36 h-36 rounded-full border-2 flex flex-col justify-center items-center transition-all duration-[3000ms] ${getBreathCircleStyle()}`}>
                    {breathState === "holding" ? (
                      <span className="text-xs font-semibold text-clinical-600 tracking-widest uppercase">
                        TAHAN
                      </span>
                    ) : (
                      <span className="text-xs font-semibold text-clinical-400 tracking-wider uppercase">
                        {breathState.toUpperCase()}
                      </span>
                    )}

                    <span className="text-3xl font-display font-extrabold text-sage-dark mt-1">
                      {breathState === "holding" ? `${breathTimer}s` : breathState === "inhaling" ? "In" : breathState === "exhaling" ? "Out" : "0"}
                    </span>
                  </div>
                </div>

                <div className="mt-6 text-center max-w-sm">
                  <p className="text-xs font-medium text-sage-dark min-h-10 leading-relaxed">
                    {getBreathInstructionText()}
                  </p>
                </div>
              </div>

              {/* Control Action buttons */}
              <div className="flex gap-3 justify-center mt-4">
                <button
                  id="btn-breath-action"
                  onClick={handleBreathAction}
                  className={`px-5 py-2.5 text-xs font-bold rounded-full flex items-center transition-all ${
                    breathState === "holding"
                      ? "bg-amber-600 text-white hover:bg-amber-700"
                      : breathState === "inhaling" || breathState === "exhaling"
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                      : "bg-clinical-500 text-white hover:bg-clinical-600"
                  }`}
                  disabled={breathState === "inhaling" || breathState === "exhaling"}
                >
                  {breathState === "idle" ? (
                    <>
                      <Play className="w-3.5 h-3.5 mr-1" /> Mulai Uji Tahanan
                    </>
                  ) : breathState === "holding" ? (
                    <>
                      <Pause className="w-3.5 h-3.5 mr-1" /> Selesai Tahan (Hembuskan)
                    </>
                  ) : (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 mr-1" /> Latih Ulang
                    </>
                  )}
                </button>

                {breathState !== "idle" && (
                  <button
                    onClick={() => {
                      setBreathState("idle");
                      setBreathTimer(0);
                    }}
                    className="px-4 py-2 text-xs font-bold bg-slate-100 hover:bg-slate-200 text-sage-dark rounded-full transition-all"
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* User Records list */}
              <div className="mt-6 border-t border-clinical-100 pt-4 flex flex-col sm:flex-row justify-between items-center bg-clinical-50/50 p-3 rounded-xl gap-2">
                <span className="text-[11px] font-semibold text-clinical-600 font-mono tracking-wider">
                  RIWAYAT KAPASITAS MILIK ANDA:
                </span>
                <div className="flex gap-1.5 overflow-x-auto max-w-full">
                  {recordBholds.length === 0 ? (
                    <span className="text-[10px] text-sage-dark/40 font-medium font-sans">Belum ada uji hari ini</span>
                  ) : (
                    recordBholds.map((record, i) => (
                      <span 
                        key={i} 
                        className="bg-clinical-100 text-clinical-800 text-[10px] font-mono px-2 py-0.5 rounded-md font-semibold flex items-center transition-transform hover:scale-105"
                        title="Tahanan Napas"
                      >
                        {record} Detik
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Stories of Hope & Success */}
            <div className="flex flex-col justify-between">
              <div className="space-y-3 mb-6">
                <span className="inline-flex items-center px-2.5 py-1 rounded bg-clinical-100 text-clinical-700 text-[10px] font-semibold font-mono uppercase">
                  <UserCheck className="w-3.5 h-3.5 mr-1 text-clinical-600" /> Cerita Perjalanan Menuju Pulih
                </span>
                <h3 className="font-display text-2xl font-bold text-sage-dark">
                  Mendengar Kisah Kebangkitan Sahabat Paru
                </h3>
                <p className="text-xs text-sage-dark/70 leading-relaxed">
                  Menjaga kesehatan paru tidak harus dipenuhi rasa cemas. Simak penuturan rekan-rekan tangguh kita yang berhasil bebas dari TBC, Pneumonia, maupun hidup berdampingan dengan aktif bersama asma klinis.
                </p>
              </div>

              {/* Story Slider / Cards Stack */}
              <div className="space-y-4">
                {PATIENT_STORIES.map((story, idx) => (
                  <div 
                    key={idx}
                    className="p-5 bg-white rounded-2xl border border-clinical-100 clinical-shadow-lg scale-98 hover:scale-100 transition-all duration-300 relative group"
                  >
                    <div className="flex justify-between items-center mb-2.5">
                      <span className="font-display font-bold text-xs text-clinical-600 uppercase tracking-wide">
                        {story.condition}
                      </span>
                      <span className="font-mono text-xs text-sage-dark/50 italic font-semibold">
                        {story.name}
                      </span>
                    </div>
                    <p className="text-xs italic text-sage-dark/85 leading-relaxed bg-slate-50/80 p-3 rounded-xl border-l-4 border-clinical-400 mb-2.5 font-sans">
                      &ldquo;{story.quote}&rdquo;
                    </p>
                    <div className="text-[11px] font-medium text-sage-dark/75">
                      <span className="text-clinical-700 font-bold block sm:inline">Tips Pemulihan: </span>
                      {story.tips}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION CLINICS SEARCH DIALOG / SEARCH INTERACTIVE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-clinical-100 clinical-shadow-lg p-6 sm:p-8 space-y-8">
          
          <div className="border-b border-clinical-50 pb-6">
            <h3 className="font-display text-2xl font-bold text-sage-dark flex items-center gap-2">
              <MapPin className="w-6 h-6 text-clinical-600 animate-bounce" />
              Cari Bantuan Medis Terdekat
            </h3>
            <p className="text-xs text-sage-dark/75 mt-1">
              Temukan Rumah Sakit Paru, BBKPM, Puskesmas, dan klinik spesialis berlisensi nasional untuk skrining batuk maupun terapi inhalasi darurat.
            </p>
          </div>

          {/* Interactive Filters Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            
            {/* Filter City */}
            <div className="md:col-span-3">
              <label className="block text-xs font-semibold text-clinical-800 uppercase tracking-wider mb-1.5 font-mono">
                PILIH WILAYAH KOTA
              </label>
              <select
                value={filterCity}
                onChange={(e) => setFilterCity(e.target.value)}
                className="w-full text-xs font-medium border border-clinical-100 p-2.5 rounded-xl bg-clinical-50/50 hover:bg-white focus:outline-none focus:border-clinical-500 cursor-pointer"
              >
                <option value="Semua">Semua Wilayah</option>
                <option value="Jakarta">DKI Jakarta</option>
                <option value="Bandung">Bandung</option>
                <option value="Surabaya">Surabaya</option>
                <option value="Medan">Medan</option>
                <option value="Yogyakarta">Yogyakarta</option>
              </select>
            </div>

            {/* Filter Facility Type */}
            <div className="md:col-span-3">
              <label className="block text-xs font-semibold text-clinical-800 uppercase tracking-wider mb-1.5 font-mono">
                JENIS FASILITAS
              </label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full text-xs font-medium border border-clinical-100 p-2.5 rounded-xl bg-clinical-50/50 hover:bg-white focus:outline-none focus:border-clinical-500 cursor-pointer"
              >
                <option value="Semua">Semua Fasilitas</option>
                <option value="Rumah Sakit">Rumah Sakit Umum</option>
                <option value="Puskesmas">Puskesmas Kecamatan</option>
                <option value="Klinik Spesialis">Klinik Kesehatan Paru</option>
              </select>
            </div>

            {/* Search Keyword */}
            <div className="md:col-span-6 relative flex flex-col justify-end">
              <label className="block text-xs font-semibold text-clinical-800 uppercase tracking-wider mb-1.5 font-mono">
                KATA KUNCI FASILITAS ATAU LAYANAN
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Cari kata kunci like: 'TCM', 'DOTS', 'Nebulizer', 'Spirometri'"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-xs border border-clinical-100 pl-11 pr-4 py-2.5 rounded-xl bg-clinical-50/50 focus:outline-none focus:border-clinical-500 font-medium"
                />
                <Search className="w-4 h-4 text-clinical-500 absolute left-4 top-3.5" />
              </div>
            </div>

          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Result list */}
            <div className="lg:col-span-7 space-y-3.5 max-h-[480px] overflow-y-auto pr-2">
              {filteredClinics.length === 0 ? (
                <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-clinical-100">
                  <Info className="w-8 h-8 text-clinical-300 mx-auto mb-2" />
                  <p className="text-xs text-sage-dark/60 font-medium">Fasilitas yang Anda cari tidak ditemukan. Coba perluas filter kota.</p>
                </div>
              ) : (
                filteredClinics.map((clinic) => (
                  <div
                    key={clinic.id}
                    id={`clinic-card-${clinic.id}`}
                    onClick={() => setSelectedClinic(clinic)}
                    className={`p-4.5 rounded-2xl border transition-all duration-300 cursor-pointer text-left ${
                      selectedClinic?.id === clinic.id
                        ? "bg-clinical-50/40 border-clinical-500 shadow-sm"
                        : "bg-white border-clinical-100 hover:border-clinical-300"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className="text-[10px] font-semibold text-clinical-600 bg-clinical-100 px-2 py-0.5 rounded-md font-mono mr-2">
                          {clinic.type}
                        </span>
                        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-mono">
                          {clinic.city}
                        </span>
                        <h4 className="font-display font-bold text-sm text-sage-dark mt-1">
                          {clinic.name}
                        </h4>
                      </div>
                      <div className="flex items-center text-xs text-amber-500 font-bold bg-amber-50 px-2 py-0.5 rounded-md">
                        <Star className="w-3.5 h-3.5 fill-amber-500 mr-1" />
                        {clinic.rating}
                      </div>
                    </div>
                    <p className="text-[11px] text-sage-dark/70 line-clamp-1 mb-3">
                      {clinic.address}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {clinic.features.map((feat, i) => (
                        <span key={i} className="text-[9px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Right Detailed Map Preview */}
            <div className="lg:col-span-5 bg-clinical-50/50 rounded-2xl border border-clinical-100 p-5 flex flex-col justify-between">
              {selectedClinic ? (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <span className="text-[10px] bg-clinical-500 text-white font-semibold font-mono tracking-wider uppercase px-2 py-0.5 rounded">
                      FASILITAS PILIHAN
                    </span>
                    <h3 className="font-display font-bold text-lg text-sage-dark leading-tight">
                      {selectedClinic.name}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-clinical-600 flex-shrink-0" />
                      <span className="leading-relaxed text-[11px]">{selectedClinic.address}</span>
                    </div>
                  </div>

                  {/* Interactive Map Graphic Mock */}
                  <div className="h-44 bg-clinical-200 border border-clinical-300 rounded-xl overflow-hidden relative flex items-center justify-center">
                    {/* Retro coordinate grid lines */}
                    <div className="absolute inset-0 bg-grid opacity-10" />
                    {/* Circle marker radar */}
                    <div className="absolute w-12 h-12 rounded-full border-2 border-clinical-500 bg-clinical-300/40 animate-ping" />
                    <div className="w-5 h-5 bg-clinical-600 rounded-full border-2 border-white relative z-10 flex items-center justify-center">
                      <Award className="w-3 h-3 text-white" />
                    </div>
                    
                    {/* Coordinates overlay panel */}
                    <span className="absolute bottom-2 right-2 text-[9px] font-mono bg-white text-slate-500 px-1.5 py-0.5 rounded border border-slate-100">
                      GPS: {selectedClinic.latitude.toFixed(4)}N, {selectedClinic.longitude.toFixed(4)}E
                    </span>
                    
                    <span className="absolute top-2 left-2 text-[9px] font-mono bg-white text-clinical-600 font-bold px-1.5 py-0.5 rounded border border-slate-100">
                      LOKASI VERIFIKASI LUNGHEALTH
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h5 className="font-display text-xs font-bold text-sage-dark uppercase tracking-wider">
                      Layanan Unggulan Teratas:
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-sage-dark/80">
                      {selectedClinic.features.map((feat, i) => (
                        <div key={i} className="flex items-center">
                          <CheckCircle2 className="w-3.5 h-3.5 text-clinical-500 mr-2 flex-shrink-0" />
                          <span className="line-clamp-1">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Contact Buttons */}
                  <div className="border-t border-clinical-100/60 pt-4 flex gap-2">
                    <a
                      href={`tel:${selectedClinic.phone}`}
                      className="flex-1 bg-clinical-500 text-white font-bold text-xs py-2.5 px-4 rounded-xl hover:bg-clinical-600 transition-colors text-center inline-flex justify-center items-center gap-1.5"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      Panggil: {selectedClinic.phone}
                    </a>
                    <button
                      onClick={() => alert(`Informasi Rute GPS Lokasi ${selectedClinic.name} dapat dibuka melalui Aplikasi Navigasi Google Maps di koordinat ${selectedClinic.latitude}, ${selectedClinic.longitude}.`)}
                      className="bg-white hover:bg-clinical-50 border border-clinical-200 text-clinical-700 font-semibold text-xs px-4 rounded-xl transition-all"
                    >
                      Petunjuk Rute
                    </button>
                  </div>
                </div>
              ) : (
                <div className="my-auto py-12 text-center text-slate-400 space-y-2">
                  <Activity className="w-10 h-10 mx-auto text-clinical-300 animate-pulse" />
                  <p className="text-xs font-bold text-sage-dark/80">Silakan Pilih Fasilitas Sebelah Kiri</p>
                  <p className="text-[10px] text-slate-500 max-w-[200px] mx-auto">Klik salah satu nama rumah sakit untuk menampilkan detail visual rute, program, dan nomor telepon rujukan cepat.</p>
                </div>
              )}
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
