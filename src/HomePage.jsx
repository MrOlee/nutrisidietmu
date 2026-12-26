import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
    Leaf, Menu, X, ArrowUpRight, ShieldCheck, FlaskConical,
    BookOpenCheck, Clock, ArrowRight, Mail, Share2, Search,
    Calculator, Droplets, Scale, Flame, GraduationCap, FileText,
    Printer, Instagram, CheckCircle2,
} from 'lucide-react';

const IMG = {
    hero: 'https://images.hostinger.com/9f139992-4af4-4743-b06c-514582cfe889.png',
    salmon: 'https://images.hostinger.com/ae1e8466-7cbf-40c4-95b8-c5cee219c384.png',
    berries: 'https://images.hostinger.com/5e9f90b7-56d2-4c42-abdd-fcfc56d373f4.png',
    mealprep: 'https://images.hostinger.com/7e0a8edc-f1ea-486b-9df3-e60b5de20e76.png',
    hydration: 'https://images.hostinger.com/829becfe-7796-4fb3-8ea9-0b364d597cc6.png',
    grains: 'https://images.hostinger.com/0e3915c3-92ef-4e86-b841-b5b971ce1a55.png',
    author: 'https://images.hostinger.com/a25eb6c7-3ad3-4120-8ebc-b2fa83a423bc.png',
};

export const slugify = (text) => String(text || '')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const featured = {
    tag: 'Ulasan Pilihan',
    title: 'Bukti Ilmiah di Balik Omega-3: Apa yang Sebenarnya Diungkap oleh Riset?',
    excerpt: 'Tinjauan kritis terhadap uji klinis acak terkontrol mengenai asam lemak omega-3 kelautan — dampak terukurnya pada kesehatan kardiovaskular dan kognitif, serta area di mana bukti ilmiah masih belum konklusif.',
    content: 'Asam lemak Omega-3, khususnya EPA (eicosapentaenoic acid) dan DHA (docosahexaenoic acid), telah lama dipromosikan sebagai suplemen ajaib untuk kesehatan jantung dan otak. Namun, gambaran ilmiah yang sebenarnya jauh lebih bernuansa daripada sekadar klaim pemasaran.\n\n### 1. Apa yang Ditunjukkan oleh Uji Klinis Acak?\nTinjauan sistematis terhadap puluhan uji klinis acak terkontrol (RCT) menunjukkan bahwa konsumsi suplemen omega-3 dosis standar (sekitar 1 gram per hari) memberikan pengurangan risiko yang relatif kecil namun signifikan terhadap kematian akibat penyakit jantung koroner dan serangan jantung infark miokard. Manfaat ini paling terlihat pada individu yang memang memiliki asupan ikan laut yang sangat rendah dalam diet harian mereka.\n\n### 2. Batasan Bukti Ilmiah\nDi sisi lain, bukti mengenai kemampuan omega-3 untuk mencegah penurunan kognitif atau penyakit Alzheimer pada orang dewasa sehat masih dinilai belum konklusif. Meskipun DHA adalah komponen struktural utama dari korteks serebral otak, studi klinis menunjukkan bahwa pemberian suplemen setelah gejala demensia muncul tidak mengubah jalannya penyakit secara signifikan. Oleh karena itu, intervensi gizi sejak usia dini dan paruh baya jauh lebih direkomendasikan.\n\n### 3. Rekomendasi Asupan\nDaripada bergantung sepenuhnya pada suplemen kapsul minyak ikan, pedoman gizi klinis menyarankan konsumsi 2 porsi ikan berlemak (seperti tuna, makarel, atau salmon lokal) per minggu. Hal ini dikarenakan matriks pangan utuh menyediakan zat gizi mikro pendukung lainnya seperti selenium dan vitamin D yang meningkatkan penyerapan asam lemak esensial tersebut di dalam tubuh manusia.',
    cat: 'Nutrisi Harian',
    read: '12 menit baca',
    img: IMG.salmon,
};

const STATIC_ARTICLES = [
    {
        title: 'Mitos vs Fakta Diet Rendah Karbohidrat: Tinjauan Gizi Klinis',
        excerpt: 'Mengupas tuntas tren pembatasan karbohidrat ekstrem dari kacamata sains. Kapan diet ini efektif, apa efek sampingnya bagi metabolisme, dan bagaimana penerapannya yang aman tanpa merusak fungsi organ tubuh.',
        content: 'Diet rendah karbohidrat (*low-carb diet*) telah menjadi salah satu strategi paling populer untuk penurunan berat badan cepat. Namun, dalam praktik gizi klinis, pembatasan makronutrien ini sering kali disalahartikan oleh masyarakat awam, sehingga memicu miskonsepsi yang berpotensi mengganggu keseimbangan metabolisme jangka panjang.',
        cat: 'Diet & Metabolisme', read: '8 menit baca', img: IMG.grains,
    },
    {
        title: 'Strategi Intervensi Gizi untuk Pencegahan Stunting pada Anak Pesisir',
        excerpt: 'Analisis mendalam mengenai pemanfaatan protein lokal berbasis pangan laut untuk mengatasi masalah malnutrisi kronis. Panduan praktis alokasi zat gizi mikro bagi ibu hamil dan balita di komunitas masyarakat pantai.',
        content: 'Masyarakat pesisir sering kali menghadapi ironi besar: hidup di dekat sumber protein laut yang melimpah, namun tingkat stunting pada anak-anak tetap tinggi. Masalah ini umumnya berakar dari pola asuh gizi, keterbatasan variasi pangan, serta distribusi hasil tangkapan laut yang lebih mengutamakan nilai ekonomi untuk dijual keluar wilayah daripada konsumsi domestik.',
        cat: 'Gizi Masyarakat', read: '10 menit baca', img: IMG.salmon,
    },
    {
        title: 'Panduan Menyusun Menu Isi Piringku: Porsi Tepat Tanpa Timbangan',
        excerpt: 'Kerangka kerja praktis dari standar Kementerian Kesehatan yang disederhanakan. Cara membagi porsi karbohidrat kompleks, protein nabati/hewani, serta sayuran tinggi serat hanya dengan menggunakan visualisasi tangan.',
        content: 'Banyak orang gagal mempertahankan pola makan sehat karena merasa terbebani oleh keharusan menimbang berat makanan secara presisi setiap kali hendak makan. Dalam dunia gizi terapan, pendekatan visual jauh lebih sukses di tingkat kepatuhan pasien jangka panjang. Standardisasi "Isi Piringku" yang dirilis oleh Kementerian Kesehatan RI dapat disesuaikan menggunakan antropometri tangan sebagai alat ukur praktis.',
        cat: 'Perencanaan Makan', read: '6 menit baca', img: IMG.mealprep,
    },
    {
        title: 'Dampak Konsumsi Ultra-Processed Food (UPF) Terhadap Mikrobioma Usus',
        excerpt: 'Bagaimana makanan cepat saji dan kemasan dengan bahan tambahan pangan memicu inflamasi tingkat rendah di pencernaan, serta langkah restorasi bakteri baik melalui konsumsi prebiotik alami harian.',
        content: 'Perubahan pola konsumsi global dalam tiga dekade terakhir menunjukkan peningkatan drastis pada asupan *Ultra-Processed Food* (UPF) atau makanan ultra-proses. Pangan industri ini dirancang agar tahan lama dan sangat lezat menggunakan zat aditif kimia sintetis. Riset gastroenterologi terbaru membuktikan bahwa konsumsi UPF kronis adalah pemicu utama kerusakan arsitektur mikrobioma usus manusia.',
        cat: 'Kesehatan Pencernaan', read: '9 menit baca', img: IMG.berries,
    },
    {
        title: 'Efektivitas Intermittent Fasting Terhadap Sensitivitas Insulin',
        excerpt: 'Tinjauan klinis mengenai mekanisme pembatasan waktu makan terhadap regulasi gula darah. Apakah metode ini aman untuk penderita pradiabetes dan bagaimana protokol gizi yang disarankan.',
        content: 'Intermittent Fasting (IF) atau puasa intermiten telah bergeser dari sekadar metode estetika penurunan berat badan menjadi intervensi terapeutik dalam manajemen gangguan metabolik, khususnya sindrom resistensi insulin dan kondisi pradiabetes. Secara klinis, saat tubuh berada dalam fase puasa yang terkontrol (misalnya protokol 16:8), kadar glukosa dalam sirkulasi darah menurun drastis. Hal ini memberikan stimulus pada sel beta pankreas untuk menghentikan sekresi hormon insulin dan memicu sel alfa pankreas mengeluarkan hormon glukagon.',
        cat: 'Diet & Metabolisme', read: '8 menit baca', img: IMG.hero,
    },
    {
        title: 'Analisis Zat Gizi Mikro pada Remaja Putri: Pencegahan Anemia Sejak Dini',
        excerpt: 'Mengapa pemenuhan zat besi dan vitamin C esensial bagi remaja. Dampak anemia jangka panjang terhadap produktivitas dan persiapan kesehatan reproduksi di masa depan.',
        content: 'Tingginya prevalensi anemia defisiensi besi di kalangan remaja putri di Indonesia merupakan ancaman serius bagi pembangunan kualitas sumber daya manusia jangka panjang. Remaja putri memiliki kerentanan biologis yang tinggi terhadap ketidakseimbangan zat besi karena percepatan pertumbuhan linier (*growth spurt*) dikombinasikan dengan kehilangan darah rutin akibat siklus menstruasi bulanan.',
        cat: 'Gizi Masyarakat', read: '7 menit baca', img: IMG.author,
    },
    {
        title: 'Peran Antioksidan Eksogen dalam Menangkal Stres Oksidatif',
        excerpt: 'Bagaimana radikal bebas merusak sel tubuh dan cara optimal mengonsumsi makanan kaya vitamin A, C, dan E untuk mendukung sistem pertahanan internal tubuh.',
        content: 'Setiap detik, tubuh manusia terpapar oleh radikal bebas, baik yang dihasilkan dari produk sampingan metabolisme internal seluler (respirasi mitokondria) maupun paparan eksternal seperti polusi udara, radiasi ultraviolet, dan asap rokok. Ketika konsentrasi radikal bebas melebihi kapasitas sistem pertahanan alami tubuh, terjadilah kondisi kerusakan biologis berbahaya yang disebut **Stres Oksidatif**.',
        cat: 'Micronutrients', read: '9 menit baca', img: IMG.berries,
    },
    {
        title: 'Bebas Gluten (Gluten-Free): Kebutuhan Medis atau Sekadar Tren Gaya Hidup?',
        excerpt: 'Membedakan penyakit Celiac, intoleransi gluten, dan miskonsepsi publik yang menganggap produk bebas gluten selalu lebih sehat untuk menurunkan berat badan.',
        content: 'Industri makanan modern saat ini dipenuhi oleh produk bersertifikat bebas gluten (*Gluten-Free*). Iklan komersial sering kali mengasosiasikan label bebas gluten dengan konsep penurunan berat badan cepat, kebugaran tingkat tinggi, dan pola hidup yang lebih bersih. Namun, dari sudut pandang gastroenterologi dan sains gizi, eliminasi total protein gluten tanpa indikasi klinis yang jelas adalah keputusan yang tidak tepat.',
        cat: 'Nutrisi Harian', read: '8 menit baca', img: IMG.grains,
    },
];

const pillars = [
    { icon: FlaskConical, title: 'Sumber Telah Sejawat (Peer-Reviewed)', desc: 'Setiap klaim yang kami tulis wajib merujuk langsung pada literatur primer dan pedoman klinis resmi — tanpa opini tanpa dasar.' },
    { icon: ShieldCheck, title: 'Ditinjau oleh Ahli Gizi', desc: 'Setiap artikel diperiksa secara ketat oleh Ahli Gizi (Dietitian) terdaftar sebelum diterbitkan demi menjaga akurasi standar medis.' },
    { icon: BookOpenCheck, title: 'Ditulis untuk Kejelasan', desc: 'Sains yang rumit dan membingungkan kami terjemahkan menjadi panduan praktis yang jujur dan mudah dipahami oleh masyarakat awam.' },
];

const fade = {
    hidden: { opacity: 0, y: 24 },
    show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] } }),
};

const Reveal = ({ children, i = 0, className = '' }) => (
    <motion.div className={className} variants={fade} custom={i} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}>
        {children}
    </motion.div>
);

// Kunci publishable/anon Supabase (sudah publik di situs lama) — hanya untuk membaca artikel Published.
const SUPABASE_URL = 'https://harpdcqmrqdgckcuhxfr.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_ppzSXi7DuN7v0racT9l98A_JxK5-MGG';

// AdSense: slot iklan resmi dipasang di sini setelah akun AdSense disetujui.
// Jangan sisipkan kode jaringan iklan apa pun sebelum persetujuan pemilik.
const AdSlotPlaceholder = () => null;

const setMeta = (title, description) => {
    document.title = title;
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) { tag = document.createElement('meta'); tag.name = 'description'; document.head.appendChild(tag); }
    tag.content = description;
};

const NAV = [
    { href: '/artikel', label: 'Artikel' },
    { href: '/kalkulator', label: 'Kalkulator' },
    { href: '/akar-tuntas', label: 'Akar Tuntas' },
    { href: '/tentang', label: 'Tentang Kami' },
    { href: '/kontak', label: 'Kontak' },
];

const ArticleCard = ({ a, i, navigate }) => (
    <Reveal i={i % 4}>
        <a href={`/artikel/${slugify(a.title)}`} onClick={navigate(`/artikel/${slugify(a.title)}`)}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#1A365D]/10 bg-white shadow-sm transition-shadow hover:shadow-lg">
            <div className="overflow-hidden">
                <img src={a.img} alt={a.title} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#319795]">{a.cat}</span>
                <h3 className="font-display text-xl font-semibold leading-snug text-[#1A365D]">{a.title}</h3>
                <p className="flex-1 text-sm leading-relaxed text-[#1A365D]/65">{a.excerpt}</p>
                <div className="flex items-center gap-1.5 pt-1 text-xs text-[#1A365D]/50">
                    <Clock className="h-3.5 w-3.5" /> {a.read}
                </div>
            </div>
        </a>
    </Reveal>
);

const NumberField = ({ label, value, onChange, suffix, min, max, step = 'any' }) => (
    <label className="block">
        <span className="text-sm font-medium text-[#1A365D]/80">{label}</span>
        <span className="mt-1 flex items-center gap-2">
            <input type="number" inputMode="decimal" value={value} min={min} max={max} step={step}
                onChange={(e) => onChange(e.target.value)}
                className="w-full rounded-xl border border-[#1A365D]/15 px-4 py-2.5 text-[#1A365D] outline-none ring-[#319795]/40 focus:ring-2" />
            {suffix && <span className="text-sm text-[#1A365D]/50">{suffix}</span>}
        </span>
    </label>
);

const ResultBox = ({ children }) => (
    <div className="mt-5 rounded-2xl bg-[#319795]/10 p-5 text-[#1A365D]" role="status">{children}</div>
);

const CalculatorPage = () => {
    const [sex, setSex] = useState('pria');
    const [age, setAge] = useState('25');
    const [weight, setWeight] = useState('65');
    const [height, setHeight] = useState('168');
    const [activity, setActivity] = useState('1.55');
    const w = parseFloat(weight), h = parseFloat(height), a = parseFloat(age);
    const valid = w > 0 && h > 0 && a > 0;
    const hm = h / 100;
    const bmi = valid ? w / (hm * hm) : null;
    const bmiCat = bmi === null ? '' : bmi < 18.5 ? 'Berat badan kurang (underweight)' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Berat badan berlebih (overweight)' : 'Obesitas';
    const bmr = valid ? (sex === 'pria' ? 10 * w + 6.25 * h - 5 * a + 5 : 10 * w + 6.25 * h - 5 * a - 161) : null;
    const tdee = bmr ? bmr * parseFloat(activity) : null;
    const idealBroca = h > 0 ? (h - 100) * (sex === 'pria' ? 0.9 : 0.85) : null;
    const idealMin = h > 0 ? 18.5 * hm * hm : null;
    const idealMax = h > 0 ? 24.9 * hm * hm : null;
    const waterMl = w > 0 ? w * 35 : null;
    const fmt = (n, d = 0) => n === null || Number.isNaN(n) ? '—' : n.toLocaleString('id-ID', { maximumFractionDigits: d, minimumFractionDigits: d });

    return (
        <main className="mx-auto max-w-[80rem] px-6 pt-32 pb-20 md:pt-40">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#319795]/30 bg-[#319795]/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#319795]">
                <Calculator className="h-3.5 w-3.5" /> Kalkulator Gizi Gratis
            </span>
            <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-[#1A365D] md:text-5xl">Kalkulator IMT, Kalori, Berat Ideal & Kebutuhan Air</h1>
            <p className="mt-4 max-w-2xl leading-relaxed text-[#1A365D]/70">Isi data dasar di bawah ini, semua hasil dihitung langsung di perangkat Anda. Rumus kebutuhan kalori memakai Mifflin-St Jeor, berat ideal memakai Broca dan rentang IMT normal, kebutuhan air memakai patokan umum 35 ml/kg berat badan.</p>

            <section className="mt-10 rounded-3xl border border-[#1A365D]/10 bg-white p-6 shadow-sm md:p-8" aria-label="Data dasar">
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    <label className="block">
                        <span className="text-sm font-medium text-[#1A365D]/80">Jenis kelamin</span>
                        <select value={sex} onChange={(e) => setSex(e.target.value)} className="mt-1 w-full rounded-xl border border-[#1A365D]/15 px-4 py-2.5 text-[#1A365D] outline-none ring-[#319795]/40 focus:ring-2">
                            <option value="pria">Pria</option>
                            <option value="wanita">Wanita</option>
                        </select>
                    </label>
                    <NumberField label="Usia" value={age} onChange={setAge} suffix="tahun" min="1" max="120" step="1" />
                    <NumberField label="Berat badan" value={weight} onChange={setWeight} suffix="kg" min="1" max="500" />
                    <NumberField label="Tinggi badan" value={height} onChange={setHeight} suffix="cm" min="50" max="250" />
                    <label className="block sm:col-span-2">
                        <span className="text-sm font-medium text-[#1A365D]/80">Tingkat aktivitas harian</span>
                        <select value={activity} onChange={(e) => setActivity(e.target.value)} className="mt-1 w-full rounded-xl border border-[#1A365D]/15 px-4 py-2.5 text-[#1A365D] outline-none ring-[#319795]/40 focus:ring-2">
                            <option value="1.2">Sangat ringan — kerja duduk, jarang olahraga</option>
                            <option value="1.375">Ringan — olahraga 1–3 hari/minggu</option>
                            <option value="1.55">Sedang — olahraga 3–5 hari/minggu</option>
                            <option value="1.725">Berat — olahraga 6–7 hari/minggu</option>
                            <option value="1.9">Sangat berat — atlet / kerja fisik berat</option>
                        </select>
                    </label>
                </div>
            </section>

            {!valid && <p className="mt-6 rounded-2xl bg-amber-50 p-5 text-sm text-amber-800">Isi usia, berat, dan tinggi badan dengan angka yang valid untuk melihat hasil.</p>}

            {valid && (
                <div className="mt-8 grid gap-6 md:grid-cols-2">
                    <section className="rounded-3xl border border-[#1A365D]/10 bg-slate-50 p-6 md:p-8">
                        <h2 className="flex items-center gap-2 font-display text-2xl font-semibold text-[#1A365D]"><Scale className="h-6 w-6 text-[#319795]" /> Indeks Massa Tubuh (IMT/BMI)</h2>
                        <ResultBox>
                            <p className="font-display text-4xl font-semibold">{fmt(bmi, 1)}</p>
                            <p className="mt-1 font-medium text-[#319795]">{bmiCat}</p>
                            <p className="mt-2 text-sm text-[#1A365D]/65">Rentang normal dewasa: 18,5–24,9. IMT adalah skrining awal, bukan diagnosis komposisi tubuh.</p>
                        </ResultBox>
                    </section>
                    <section className="rounded-3xl border border-[#1A365D]/10 bg-slate-50 p-6 md:p-8">
                        <h2 className="flex items-center gap-2 font-display text-2xl font-semibold text-[#1A365D]"><Flame className="h-6 w-6 text-[#319795]" /> Kebutuhan Kalori Harian (TDEE)</h2>
                        <ResultBox>
                            <p className="font-display text-4xl font-semibold">{fmt(tdee)} <span className="text-lg">kkal/hari</span></p>
                            <p className="mt-2 text-sm text-[#1A365D]/65">BMR (Mifflin-St Jeor): {fmt(bmr)} kkal/hari. Untuk menurunkan berat badan, defisit moderat umumnya sekitar 300–500 kkal/hari dari TDEE; untuk menaikkan, surplus serupa. Sesuaikan bertahap dan pantau respons tubuh.</p>
                        </ResultBox>
                    </section>
                    <section className="rounded-3xl border border-[#1A365D]/10 bg-slate-50 p-6 md:p-8">
                        <h2 className="flex items-center gap-2 font-display text-2xl font-semibold text-[#1A365D]"><Scale className="h-6 w-6 text-[#319795]" /> Berat Badan Ideal</h2>
                        <ResultBox>
                            <p className="font-display text-4xl font-semibold">{fmt(idealBroca, 1)} <span className="text-lg">kg (Broca)</span></p>
                            <p className="mt-2 text-sm text-[#1A365D]/65">Rentang sehat menurut IMT normal untuk tinggi Anda: {fmt(idealMin, 1)}–{fmt(idealMax, 1)} kg.</p>
                        </ResultBox>
                    </section>
                    <section className="rounded-3xl border border-[#1A365D]/10 bg-slate-50 p-6 md:p-8">
                        <h2 className="flex items-center gap-2 font-display text-2xl font-semibold text-[#1A365D]"><Droplets className="h-6 w-6 text-[#319795]" /> Kebutuhan Air Harian</h2>
                        <ResultBox>
                            <p className="font-display text-4xl font-semibold">{fmt(waterMl / 1000, 1)} <span className="text-lg">liter/hari</span></p>
                            <p className="mt-2 text-sm text-[#1A365D]/65">Sekitar {fmt(waterMl)} ml atau ±{fmt(waterMl / 250, 1)} gelas (250 ml). Kebutuhan naik saat cuaca panas, olahraga, demam, hamil, atau menyusui; sebagian cairan juga berasal dari makanan.</p>
                        </ResultBox>
                    </section>
                </div>
            )}
            <p className="mt-8 rounded-xl border border-[#1A365D]/10 bg-slate-50 p-5 text-sm leading-relaxed text-[#1A365D]/65">
                <strong>Disclaimer:</strong> hasil kalkulator ini adalah estimasi edukatif untuk orang dewasa sehat dan <strong>bukan saran medis</strong>, diagnosis, atau pengganti konsultasi dokter/ahli gizi. Anak, ibu hamil/menyusui, lansia, dan penderita penyakit tertentu (ginjal, jantung, diabetes, gangguan makan, dan lain-lain) wajib berkonsultasi dengan tenaga kesehatan sebelum mengubah pola makan atau asupan cairan.
            </p>
        </main>
    );
};

const PageShell = ({ eyebrow, title, intro, children }) => (
    <main className="mx-auto max-w-4xl px-6 pt-32 pb-20 md:pt-40">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#319795]">{eyebrow}</span>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#1A365D] md:text-5xl">{title}</h1>
        {intro && <p className="mt-5 text-lg leading-relaxed text-[#1A365D]/70">{intro}</p>}
        <div className="mt-10 space-y-8 leading-relaxed text-[#1A365D]/80">{children}</div>
    </main>
);

const AkarTuntasPage = () => (
    <PageShell eyebrow="Layanan Akar Tuntas" title="Akar Tuntas — Pendampingan Skripsi, Olah Data & Tugas Mahasiswa"
        intro="Akar Tuntas membantu mahasiswa Gizi dan Kesehatan Masyarakat menyelesaikan skripsi dan tugas secara tuntas: dari pendampingan penulisan, pengolahan data, sampai print dan jilid yang diantar.">
        <div className="grid gap-6 sm:grid-cols-2">
            {[
                { icon: GraduationCap, title: 'Pendampingan Skripsi', desc: 'Bimbingan menyusun proposal sampai sidang: latar belakang, kerangka teori, metodologi, pembahasan, dan persiapan presentasi.' },
                { icon: FileText, title: 'Olah Data Gizi & Statistik', desc: 'Pengolahan data food recall, FFQ, antropometri, dan analisis statistik dengan SPSS: uji univariat, bivariat, sampai multivariat beserta interpretasinya.' },
                { icon: BookOpenCheck, title: 'Tugas, Makalah & Jurnal', desc: 'Bantuan tugas kuliah, makalah, review jurnal, dan penyusunan artikel ilmiah sesuai format kampus dan gaya selingkung.' },
                { icon: Printer, title: 'Print & Jilid Antar', desc: 'Cetak dan jilid skripsi/dokumen dengan layanan antar untuk area Unimed–UINSU Tuntungan dan sekitarnya.' },
            ].map((s) => (
                <section key={s.title} className="rounded-3xl border border-[#1A365D]/10 bg-slate-50 p-6">
                    <s.icon className="h-8 w-8 text-[#319795]" strokeWidth={1.8} />
                    <h2 className="mt-4 font-display text-xl font-semibold text-[#1A365D]">{s.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#1A365D]/65">{s.desc}</p>
                </section>
            ))}
        </div>
        <section className="rounded-3xl bg-[#1A365D] p-8 text-white">
            <h2 className="font-display text-2xl font-semibold">Jam Operasional</h2>
            <p className="mt-2 text-white/80">Senin–Jumat, 07.00–22.00 WIB. Sabtu, Minggu, dan tanggal merah libur.</p>
            <p className="mt-4 text-white/80">Tanya-tanya dan pemesanan lewat Instagram resmi Akar Tuntas. Ceritakan kebutuhanmu (jenis layanan, deadline, dan asal kampus) supaya admin bisa memberi estimasi yang tepat.</p>
            <a href="https://www.instagram.com/akar.tuntas" target="_blank" rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#319795] px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-px">
                <Instagram className="h-4 w-4" /> Hubungi @akar.tuntas di Instagram
            </a>
        </section>
        <p className="text-sm text-[#1A365D]/60">Akar Tuntas adalah layanan pendampingan dan pengolahan data. Keputusan akademik akhir tetap tanggung jawab mahasiswa dan dosen pembimbing; kami mendorong setiap klien memahami isi pekerjaannya untuk dipertanggungjawabkan saat bimbingan dan sidang.</p>
    </PageShell>
);

const TentangPage = () => (
    <PageShell eyebrow="Tentang Kami" title="Tentang NutrisiDietMu"
        intro="NutrisiDietMu adalah media edukasi gizi berbahasa Indonesia yang menerjemahkan riset klinis menjadi panduan yang jelas, jujur, dan dapat dipraktikkan.">
        <section>
            <h2 className="font-display text-2xl font-semibold text-[#1A365D]">Misi Kami</h2>
            <p className="mt-3">Kami hanya mempublikasikan apa yang didukung pembuktian sains yang kuat. Jika bukti ilmiah di lapangan masih belum pasti, kami mengatakannya secara jujur — karena kepercayaan dibangun atas dasar kejujuran fakta, bukan sensasi pemasaran, tren diet ekstrem, atau penyebaran rasa takut terhadap makanan.</p>
        </section>
        <section>
            <h2 className="font-display text-2xl font-semibold text-[#1A365D]">Standar Editorial</h2>
            <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>Klaim kesehatan wajib merujuk literatur primer dan pedoman klinis resmi.</li>
                <li>Artikel ditinjau komite editorial berlatar gizi sebelum diterbitkan.</li>
                <li>Konten bersifat edukasi umum, bukan pengganti saran medis profesional.</li>
                <li>Jika di kemudian hari kami menampilkan iklan atau tautan afiliasi, penempatannya tidak mengubah isi dan kesimpulan editorial.</li>
            </ul>
        </section>
        <section>
            <h2 className="font-display text-2xl font-semibold text-[#1A365D]">Komite Editorial</h2>
            <div className="mt-4 grid gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#1A365D]/10 bg-slate-50 p-6">
                    <p className="font-semibold text-[#1A365D]">Muhammad Syuhada Ar'rayyan</p>
                    <p className="mt-1 text-sm text-[#1A365D]/60">Komite Editorial & Reviewer Gizi</p>
                    <p className="text-sm font-medium text-[#319795]">Universitas Islam Negeri Sumatera Utara</p>
                </div>
                <div className="rounded-2xl border border-[#1A365D]/10 bg-slate-50 p-6">
                    <p className="font-semibold text-[#1A365D]">Andina Putri, S.Gz</p>
                    <p className="mt-1 text-sm text-[#1A365D]/60">Komite Editorial & Reviewer Gizi</p>
                    <p className="text-sm font-medium text-[#319795]">Universitas Negeri Medan</p>
                </div>
            </div>
        </section>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Lini Media Resmi &middot; PT Rayliziie Media Digital</p>
    </PageShell>
);

const KontakPage = ({ navigate }) => (
    <PageShell eyebrow="Kontak" title="Hubungi Kami"
        intro="Untuk pertanyaan redaksi, koreksi artikel, kerja sama, atau layanan Akar Tuntas, hubungi kami melalui kanal resmi berikut.">
        <section className="rounded-3xl border border-[#1A365D]/10 bg-slate-50 p-8">
            <h2 className="flex items-center gap-2 font-display text-2xl font-semibold text-[#1A365D]"><Instagram className="h-6 w-6 text-[#319795]" /> Instagram</h2>
            <p className="mt-3">Kanal tercepat untuk bertanya dan memesan layanan Akar Tuntas:</p>
            <a href="https://www.instagram.com/akar.tuntas" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 font-semibold text-[#319795] hover:underline">
                @akar.tuntas <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="mt-4 text-sm text-[#1A365D]/65">Jam layanan Akar Tuntas: Senin–Jumat 07.00–22.00 WIB; Sabtu, Minggu, dan tanggal merah libur. Pesan di luar jam layanan dibalas pada hari kerja berikutnya.</p>
        </section>
        <section>
            <h2 className="font-display text-2xl font-semibold text-[#1A365D]">Koreksi & Hak Jawab</h2>
            <p className="mt-3">Menemukan kekeliruan fakta pada artikel kami? Sampaikan judul artikel dan bagian yang perlu dikoreksi beserta sumber rujukannya melalui Instagram di atas. Koreksi yang terverifikasi akan kami perbarui pada artikel terkait.</p>
            <p className="mt-3">Lihat juga halaman <a href="/tentang" onClick={navigate('/tentang')} className="font-semibold text-[#319795] hover:underline">Tentang Kami</a> dan <a href="/privasi" onClick={navigate('/privasi')} className="font-semibold text-[#319795] hover:underline">Kebijakan Privasi</a>.</p>
        </section>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">PT Rayliziie Media Digital &middot; Pengelola NutrisiDietMu & Akar Tuntas</p>
    </PageShell>
);

const PrivasiPage = () => (
    <PageShell eyebrow="Privasi & Hukum" title="Kebijakan Privasi"
        intro="Halaman ini menjelaskan data apa yang diproses saat Anda mengunjungi NutrisiDietMu, termasuk penggunaan cookies, analitik, dan iklan. Terakhir diperbarui: 26 Desember 2026.">
        {[
            ['1. Data yang Kami Proses', 'Situs ini bersifat informasional. Kalkulator gizi berjalan sepenuhnya di perangkat Anda; angka usia, berat, dan tinggi yang Anda masukkan tidak dikirim ke server kami. Formulir buletin (newsletter) pada versi ini hanya menyimpan alamat email di penyimpanan lokal (localStorage) browser Anda sendiri dan belum mengirimkannya ke server mana pun; kami akan memperbarui halaman ini sebelum mengaktifkan pengiriman email buletin yang sebenarnya.'],
            ['2. Cookies dan Teknologi Serupa', 'Kami dan mitra kami dapat menggunakan cookies atau teknologi serupa untuk mengingat preferensi, mengukur kunjungan, dan — setelah layanan iklan aktif — menampilkan serta mengukur iklan. Anda dapat menolak atau menghapus cookies melalui pengaturan browser; sebagian fitur mungkin tidak bekerja optimal tanpa cookies.'],
            ['3. Analitik', 'Kami dapat menggunakan layanan analitik web (misalnya Google Analytics dan Google Search Console) untuk memahami halaman yang dikunjungi, sumber trafik, dan perangkat yang digunakan, dalam bentuk statistik agregat. Data ini membantu kami memperbaiki konten dan tidak kami gunakan untuk mengidentifikasi Anda secara pribadi.'],
            ['4. Iklan (Google AdSense)', 'Situs ini direncanakan menampilkan iklan melalui Google AdSense. Jika dan ketika iklan aktif, Google sebagai vendor pihak ketiga menggunakan cookies (termasuk cookie DART) untuk menayangkan iklan berdasarkan kunjungan Anda ke situs ini dan situs lain di internet. Anda dapat memilih keluar dari iklan terpersonalisasi melalui Pengaturan Iklan Google (adssettings.google.com) dan mempelajari cara Google menggunakan data melalui kebijakan privasi Google. Penayangan iklan tidak memengaruhi isi dan kesimpulan editorial artikel kami.'],
            ['5. Tautan Afiliasi dan Pihak Ketiga', 'Di masa mendatang sebagian tautan produk dapat berupa tautan afiliasi; jika Anda membeli melalui tautan tersebut kami dapat menerima komisi tanpa biaya tambahan bagi Anda. Situs pihak ketiga yang tertaut (termasuk Instagram dan penyedia layanan lain) memiliki kebijakan privasi masing-masing yang berada di luar kendali kami.'],
            ['6. Data Artikel dari Layanan Backend', 'Artikel tambahan dimuat dari layanan basis data pihak ketiga (Supabase) dalam mode baca publik. Permintaan tersebut dapat mencatat data teknis standar seperti alamat IP dan user-agent pada log penyedia layanan untuk keamanan dan operasional.'],
            ['7. Hak Anda', 'Anda dapat meminta penjelasan, koreksi, atau penghapusan data pribadi yang Anda sampaikan kepada kami melalui kanal kontak resmi. Untuk data yang hanya tersimpan di browser Anda (misalnya email buletin lokal), Anda dapat menghapusnya kapan saja dengan membersihkan data situs pada browser.'],
            ['8. Anak-Anak', 'Konten situs ini ditujukan untuk pembaca dewasa dan mahasiswa. Kami tidak dengan sengaja mengumpulkan data pribadi anak di bawah umur.'],
            ['9. Perubahan Kebijakan', 'Kebijakan ini dapat diperbarui mengikuti perubahan fitur situs (misalnya saat iklan atau buletin email benar-benar aktif). Tanggal pembaruan terakhir tercantum di bagian atas halaman ini.'],
            ['10. Kontak Privasi', 'Pertanyaan mengenai privasi dapat disampaikan melalui Instagram resmi @akar.tuntas pada jam layanan Senin–Jumat 07.00–22.00 WIB. Pengelola situs: PT Rayliziie Media Digital.'],
        ].map(([h, p]) => (
            <section key={h}>
                <h2 className="font-display text-2xl font-semibold text-[#1A365D]">{h}</h2>
                <p className="mt-3">{p}</p>
            </section>
        ))}
    </PageShell>
);

const ArticleListPage = ({ articles, navigate }) => {
    const [query, setQuery] = useState('');
    const [cat, setCat] = useState('Semua');
    const cats = useMemo(() => ['Semua', ...Array.from(new Set(articles.map((a) => a.cat)))], [articles]);
    const filtered = articles.filter((a) =>
        (cat === 'Semua' || a.cat === cat) &&
        (`${a.title} ${a.excerpt} ${a.cat}`.toLowerCase().includes(query.trim().toLowerCase())));
    return (
        <main className="mx-auto max-w-[80rem] px-6 pt-32 pb-20 md:pt-40">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#319795]">Pustaka Ilmiah</span>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#1A365D] md:text-5xl">Artikel Nutrisi & Gizi</h1>
            <p className="mt-4 max-w-2xl text-[#1A365D]/70">{articles.length} artikel berbasis bukti ilmiah yang dapat Anda baca saat ini, mencakup ilmu nutrisi, perencanaan pola makan, dan kesehatan harian.</p>
            <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center">
                <label className="relative flex-1">
                    <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A365D]/40" />
                    <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari artikel, misalnya: stunting, kalori, anemia…"
                        className="w-full rounded-full border border-[#1A365D]/15 bg-white py-3 pl-11 pr-4 text-sm text-[#1A365D] outline-none ring-[#319795]/40 focus:ring-2" aria-label="Cari artikel" />
                </label>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
                {cats.map((c) => (
                    <button key={c} onClick={() => setCat(c)}
                        className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${cat === c ? 'bg-[#1A365D] text-white' : 'bg-slate-100 text-[#1A365D]/70 hover:bg-slate-200'}`}>
                        {c}
                    </button>
                ))}
            </div>
            {filtered.length === 0 ? (
                <p className="mt-12 rounded-2xl bg-slate-50 p-8 text-center text-[#1A365D]/65">Tidak ada artikel yang cocok. Coba kata kunci atau kategori lain.</p>
            ) : (
                <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {filtered.map((a, i) => <ArticleCard key={slugify(a.title)} a={a} i={i} navigate={navigate} />)}
                </div>
            )}
        </main>
    );
};

const ArticlePage = ({ article, navigate }) => {
    const share = async () => {
        const url = window.location.href;
        if (navigator.share) {
            try { await navigator.share({ title: article.title, text: article.excerpt, url }); } catch (e) { /* dibatalkan pengguna */ }
        } else if (navigator.clipboard) {
            await navigator.clipboard.writeText(url);
            window.alert('Tautan artikel berhasil disalin ke papan klip!');
        }
    };
    return (
        <main className="mx-auto max-w-3xl px-6 pt-32 pb-20 md:pt-40">
            <div className="flex items-center justify-between gap-3">
                <a href="/artikel" onClick={navigate('/artikel')} className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-[#1A365D] transition-colors hover:bg-slate-200">&larr; Semua Artikel</a>
                <button onClick={share} className="inline-flex items-center gap-1.5 rounded-full bg-[#319795]/10 px-4 py-2 text-sm font-semibold text-[#319795] transition-colors hover:bg-[#319795]/20">
                    <Share2 className="h-4 w-4" /> Bagikan
                </button>
            </div>
            <article className="mt-10">
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-[#319795]">
                    <span>{article.cat}</span><span className="text-slate-300">&bull;</span>
                    <span className="flex items-center gap-1 text-slate-400"><Clock className="h-3.5 w-3.5" /> {article.read}</span>
                </div>
                <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#1A365D] md:text-5xl">{article.title}</h1>
                <p className="mt-5 text-lg leading-relaxed text-[#1A365D]/70">{article.excerpt}</p>
                <div className="mt-8 overflow-hidden rounded-3xl shadow-lg">
                    <img src={article.img} alt={article.title} className="aspect-[16/9] w-full object-cover" />
                </div>
                <AdSlotPlaceholder />
                <div className="mt-10 font-serif text-base leading-relaxed text-slate-700 md:text-lg">
                    {(article.content || article.excerpt).split('\n\n').map((paragraph, index) => {
                        if (paragraph.startsWith('###')) {
                            return <h2 key={index} className="mb-4 mt-8 border-b pb-2 font-display text-xl font-bold text-[#1A365D] md:text-2xl">{paragraph.replace('###', '').trim()}</h2>;
                        }
                        return <p key={index} className="mb-6 text-justify">{paragraph}</p>;
                    })}
                </div>
                <div className="mt-12 border-t border-slate-200 pt-6 text-sm text-slate-500">
                    <p>Ditinjau secara klinis oleh: <strong>Komite Editorial Nutrisi & Gizi PT Rayliziie Media Digital</strong></p>
                    <p className="mt-1">Dipublikasikan pada kategori {article.cat} &bull; Berbasis Bukti Ilmiah</p>
                    <p className="mt-4">Butuh bantuan skripsi atau olah data gizi? Lihat layanan <a href="/akar-tuntas" onClick={navigate('/akar-tuntas')} className="font-semibold text-[#319795] hover:underline">Akar Tuntas</a> atau hitung kebutuhan gizimu di <a href="/kalkulator" onClick={navigate('/kalkulator')} className="font-semibold text-[#319795] hover:underline">kalkulator gratis</a> kami.</p>
                </div>
            </article>
        </main>
    );
};

const NotFoundPage = ({ navigate }) => (
    <PageShell eyebrow="404" title="Halaman Tidak Ditemukan" intro="Alamat yang Anda tuju tidak ada atau sudah dipindahkan.">
        <p><a href="/" onClick={navigate('/')} className="font-semibold text-[#319795] hover:underline">Kembali ke beranda</a> atau jelajahi <a href="/artikel" onClick={navigate('/artikel')} className="font-semibold text-[#319795] hover:underline">daftar artikel</a>.</p>
    </PageShell>
);

const HomePage = () => {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [path, setPath] = useState(() => window.location.pathname.replace(/\/+$/, '') || '/');
    const [articles, setArticles] = useState(STATIC_ARTICLES);
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const navigate = (href) => (e) => {
        if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1)) return;
        if (e) e.preventDefault();
        setOpen(false);
        if (href !== path) window.history.pushState({}, '', href);
        setPath(href);
        window.scrollTo({ top: 0 });
    };

    useEffect(() => {
        const onPop = () => setPath(window.location.pathname.replace(/\/+$/, '') || '/');
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('popstate', onPop);
        window.addEventListener('scroll', onScroll);
        try { if (window.localStorage.getItem('nutrisidietmu-newsletter-email')) setSubscribed(true); } catch (e) { /* abaikan */ }

        const fetchFromSupabase = async () => {
            try {
                const res = await fetch(`${SUPABASE_URL}/rest/v1/rayliziie_articles?status=eq.Published&category=eq.gizi&select=*&order=created_at.desc`, {
                    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
                });
                const data = await res.json();
                if (Array.isArray(data) && data.length > 0) {
                    const formatted = data.filter((item) => item && item.title).map((item) => ({
                        title: item.title,
                        excerpt: item.excerpt || `${String(item.content || '').substring(0, 160)}…`,
                        content: item.content || '',
                        cat: item.category || 'Info Gizi',
                        read: '5 menit baca',
                        img: item.image_url || IMG.hero,
                    }));
                    setArticles((prev) => {
                        const seen = new Set(prev.map((a) => a.title.trim().toLowerCase()));
                        return [...prev, ...formatted.filter((a) => !seen.has(a.title.trim().toLowerCase()))];
                    });
                }
            } catch (err) { console.error('Sync error:', err); }
        };
        fetchFromSupabase();
        return () => { window.removeEventListener('popstate', onPop); window.removeEventListener('scroll', onScroll); };
    }, []);

    const allArticles = useMemo(() => [featured, ...articles], [articles]);
    const articleSlug = path.startsWith('/artikel/') ? decodeURIComponent(path.slice('/artikel/'.length)) : null;
    const activeArticle = articleSlug ? allArticles.find((a) => slugify(a.title) === articleSlug) : null;

    useEffect(() => {
        const base = 'NutrisiDietMu - Edukasi Gizi Berbasis Sains';
        if (activeArticle) setMeta(`${activeArticle.title} | NutrisiDietMu`, activeArticle.excerpt);
        else if (path === '/artikel') setMeta(`Artikel Nutrisi & Gizi | ${base}`, 'Daftar artikel nutrisi dan gizi berbasis bukti ilmiah dari NutrisiDietMu.');
        else if (path === '/kalkulator') setMeta('Kalkulator IMT, Kalori, Berat Ideal & Kebutuhan Air | NutrisiDietMu', 'Kalkulator gizi gratis: IMT/BMI, kebutuhan kalori TDEE Mifflin-St Jeor, berat badan ideal, dan kebutuhan air harian.');
        else if (path === '/akar-tuntas') setMeta('Akar Tuntas — Pendampingan Skripsi & Olah Data | NutrisiDietMu', 'Layanan pendampingan skripsi, olah data gizi dan statistik, tugas/makalah/jurnal, serta print dan jilid antar area Unimed–UINSU Tuntungan.');
        else if (path === '/tentang') setMeta(`Tentang Kami | ${base}`, 'Profil, misi, standar editorial, dan komite editorial NutrisiDietMu.');
        else if (path === '/kontak') setMeta(`Kontak | ${base}`, 'Hubungi NutrisiDietMu dan Akar Tuntas melalui Instagram resmi @akar.tuntas.');
        else if (path === '/privasi') setMeta(`Kebijakan Privasi | ${base}`, 'Kebijakan privasi NutrisiDietMu: cookies, analitik, dan iklan Google AdSense.');
        else setMeta(base, 'NutrisiDietMu: edukasi gizi dan diet berbasis sains, artikel nutrisi yang ditinjau ahli gizi, dan kalkulator gizi gratis.');
    }, [path, activeArticle]);

    const handleSubscribe = (e) => {
        e.preventDefault();
        try { window.localStorage.setItem('nutrisidietmu-newsletter-email', email.trim()); } catch (err) { /* abaikan */ }
        setSubscribed(true);
    };

    const totalArticles = allArticles.length;
    const totalCategories = new Set(allArticles.map((a) => a.cat)).size;

    const home = (
        <>
            <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
                <div className="mx-auto grid max-w-[80rem] items-center gap-12 px-6 lg:grid-cols-2">
                    <div>
                        <Reveal>
                            <span className="inline-flex items-center gap-2 rounded-full border border-[#319795]/30 bg-[#319795]/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#319795]">
                                <FlaskConical className="h-3.5 w-3.5" /> Berbasis Bukti Ilmiah
                            </span>
                        </Reveal>
                        <Reveal i={1}>
                            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-[#1A365D] md:text-6xl">
                                Edukasi Nutrisi Berbasis Sains <span className="border-b-4 border-[#319795]">yang Dapat Anda Percayai.</span>
                            </h1>
                        </Reveal>
                        <Reveal i={2}>
                            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#1A365D]/70">
                                NutrisiDietMu menerjemahkan riset klinis yang mendalam menjadi panduan yang jelas dan jujur.
                                Kami membantu pembaca awam maupun profesional kesehatan mengambil keputusan yang tepat seputar makanan.
                            </p>
                        </Reveal>
                        <Reveal i={3}>
                            <div className="mt-8 flex flex-wrap items-center gap-4">
                                <a href="/artikel" onClick={navigate('/artikel')} className="inline-flex items-center gap-2 rounded-full bg-[#1A365D] px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-px active:scale-[0.98]">
                                    Baca Artikel Terbaru <ArrowRight className="h-4 w-4" />
                                </a>
                                <a href="/kalkulator" onClick={navigate('/kalkulator')} className="inline-flex items-center gap-2 rounded-full border border-[#319795]/40 px-6 py-3 text-sm font-semibold text-[#319795] transition-transform hover:-translate-y-px">
                                    <Calculator className="h-4 w-4" /> Kalkulator Gizi Gratis
                                </a>
                            </div>
                            <dl className="mt-10 flex flex-wrap gap-8">
                                <div><dt className="sr-only">Artikel terbit</dt><dd className="font-display text-2xl font-semibold text-[#1A365D]">{totalArticles}</dd><dd className="text-xs text-[#1A365D]/60">Artikel Terbit</dd></div>
                                <div><dt className="sr-only">Kategori topik</dt><dd className="font-display text-2xl font-semibold text-[#1A365D]">{totalCategories}</dd><dd className="text-xs text-[#1A365D]/60">Kategori Topik</dd></div>
                                <div><dt className="sr-only">Kalkulator gratis</dt><dd className="font-display text-2xl font-semibold text-[#1A365D]">4</dd><dd className="text-xs text-[#1A365D]/60">Kalkulator Gratis</dd></div>
                            </dl>
                        </Reveal>
                    </div>
                    <Reveal i={2}>
                        <div className="relative">
                            <div className="overflow-hidden rounded-3xl shadow-2xl shadow-[#1A365D]/10 ring-1 ring-[#1A365D]/5">
                                <img src={IMG.hero} alt="Sayuran segar dan kacang-kacangan di atas meja marmer" className="aspect-[3/2] w-full object-cover" />
                            </div>
                            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-white p-5 shadow-xl ring-1 ring-[#1A365D]/5 sm:block">
                                <div className="flex items-center gap-3">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#319795]/10">
                                        <ShieldCheck className="h-5 w-5 text-[#319795]" />
                                    </span>
                                    <div>
                                        <p className="font-display text-lg font-semibold text-[#1A365D]">Ditinjau Ahli Gizi</p>
                                        <p className="text-xs text-[#1A365D]/60">Standar editorial klinis</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="border-y border-[#1A365D]/10 bg-slate-50">
                <div className="mx-auto grid max-w-[80rem] gap-8 px-6 py-16 md:grid-cols-3">
                    {pillars.map((p, i) => (
                        <Reveal key={p.title} i={i}>
                            <div className="flex flex-col gap-3">
                                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-[#1A365D]/5">
                                    <p.icon className="h-6 w-6 text-[#319795]" strokeWidth={1.8} />
                                </span>
                                <h2 className="font-display text-xl font-semibold text-[#1A365D]">{p.title}</h2>
                                <p className="text-sm leading-relaxed text-[#1A365D]/65">{p.desc}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            <section className="mx-auto max-w-[80rem] px-6 py-20 md:py-28">
                <Reveal><h2 className="mb-10 font-display text-3xl font-semibold tracking-tight text-[#1A365D] md:text-4xl">Pilihan Editor</h2></Reveal>
                <Reveal i={1}>
                    <a href={`/artikel/${slugify(featured.title)}`} onClick={navigate(`/artikel/${slugify(featured.title)}`)}
                        className="group grid overflow-hidden rounded-3xl border border-[#1A365D]/10 bg-white shadow-sm transition-shadow hover:shadow-xl md:grid-cols-2">
                        <div className="overflow-hidden">
                            <img src={featured.img} alt="Makanan kaya Omega-3 di atas piring" className="aspect-[4/3] h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 md:aspect-auto" />
                        </div>
                        <div className="flex flex-col justify-center gap-4 p-8 md:p-12">
                            <span className="text-xs font-semibold uppercase tracking-widest text-[#319795]">{featured.tag}</span>
                            <h3 className="font-display text-2xl font-semibold leading-snug text-[#1A365D] md:text-3xl">{featured.title}</h3>
                            <p className="leading-relaxed text-[#1A365D]/65">{featured.excerpt}</p>
                            <span className="flex items-center gap-1.5 text-sm text-[#1A365D]/50"><Clock className="h-4 w-4" /> {featured.read}</span>
                            <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A365D] transition-colors group-hover:text-[#319795]">
                                Baca Ulasan Lengkap <ArrowUpRight className="h-4 w-4" />
                            </span>
                        </div>
                    </a>
                </Reveal>
            </section>

            <section className="bg-slate-50 py-20 md:py-28">
                <div className="mx-auto max-w-[80rem] px-6">
                    <Reveal>
                        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
                            <div className="max-w-2xl">
                                <span className="text-xs font-semibold uppercase tracking-widest text-[#319795]">Pustaka Ilmiah</span>
                                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#1A365D] md:text-4xl">Artikel Terbaru</h2>
                                <p className="mt-3 text-[#1A365D]/65">Tulisan berbasis bukti ilmiah yang mencakup ilmu nutrisi, perencanaan pola makan, dan kesehatan harian Anda.</p>
                            </div>
                            <a href="/artikel" onClick={navigate('/artikel')} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#319795] hover:underline">
                                Lihat Semua Artikel <ArrowRight className="h-4 w-4" />
                            </a>
                        </div>
                    </Reveal>
                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {articles.slice(0, 6).map((a, i) => <ArticleCard key={slugify(a.title)} a={a} i={i} navigate={navigate} />)}
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-[80rem] px-6 py-20 md:py-28">
                <Reveal>
                    <div className="grid items-center gap-8 rounded-3xl bg-[#1A365D] p-8 text-white md:grid-cols-[1.5fr_1fr] md:p-12">
                        <div>
                            <span className="text-xs font-semibold uppercase tracking-widest text-[#319795]">Layanan Akar Tuntas</span>
                            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight">Skripsi Gizi Mentok? Olah Data Belum Kelar?</h2>
                            <p className="mt-3 leading-relaxed text-white/75">Pendampingan skripsi, olah data food recall & statistik SPSS, tugas/makalah/jurnal, sampai print dan jilid antar area Unimed–UINSU Tuntungan. Senin–Jumat 07.00–22.00 WIB.</p>
                        </div>
                        <a href="/akar-tuntas" onClick={navigate('/akar-tuntas')} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#319795] px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-px">
                            Lihat Layanan Akar Tuntas <ArrowRight className="h-4 w-4" />
                        </a>
                    </div>
                </Reveal>
                <Reveal i={1}>
                    <div className="mt-10 rounded-3xl border border-[#1A365D]/10 bg-white p-8 shadow-sm md:p-12">
                        <span className="text-xs font-semibold uppercase tracking-widest text-[#319795]">Standar Editorial Kami</span>
                        <blockquote className="mt-3 font-display text-xl font-medium leading-relaxed text-[#1A365D] md:text-2xl">
                            &ldquo;Kami hanya mempublikasikan apa yang didukung oleh pembuktian sains yang kuat. Jika bukti ilmiah di lapangan masih belum pasti, kami akan mengatakannya secara jujur — karena kepercayaan dibangun atas dasar kejujuran fakta, bukan sekadar sensasi pemasaran.&rdquo;
                        </blockquote>
                        <div className="mt-8 grid gap-6 border-t border-slate-100 pt-6 sm:grid-cols-2">
                            <div>
                                <p className="text-sm font-bold text-[#1A365D]">Muhammad Syuhada Ar'rayyan</p>
                                <p className="text-xs text-[#1A365D]/60">Komite Editorial & Reviewer Gizi</p>
                                <p className="text-xs font-medium text-[#319795]">Universitas Islam Negeri Sumatera Utara</p>
                            </div>
                            <div className="border-slate-100 sm:border-l sm:pl-6">
                                <p className="text-sm font-bold text-[#1A365D]">Andina Putri, S.Gz</p>
                                <p className="text-xs text-[#1A365D]/60">Komite Editorial & Reviewer Gizi</p>
                                <p className="text-xs font-medium text-[#319795]">Universitas Negeri Medan</p>
                            </div>
                        </div>
                        <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-slate-400">Lini Media Resmi &middot; PT Rayliziie Media Digital</p>
                    </div>
                </Reveal>
            </section>

            <section className="bg-[#1A365D] py-20 md:py-24">
                <div className="mx-auto max-w-2xl px-6 text-center">
                    <Reveal>
                        <h2 className="font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">Intisari Sains Nutrisi Langsung di Email Anda</h2>
                        <p className="mt-4 text-white/70">Daftarkan email untuk buletin edukasi gizi berbasis bukti ilmiah. Tanpa tren diet ekstrem, tanpa penyebaran rasa takut.</p>
                        {subscribed ? (
                            <p className="mx-auto mt-8 flex max-w-md items-center justify-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm font-medium text-white">
                                <CheckCircle2 className="h-4 w-4 text-[#319795]" /> Email Anda tersimpan di perangkat ini. Kami akan menghubunginya saat buletin email resmi diluncurkan.
                            </p>
                        ) : (
                            <form onSubmit={handleSubscribe} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
                                <label className="relative flex-1">
                                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A365D]/40" />
                                    <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="masukkan@email.com" aria-label="Alamat email buletin"
                                        className="w-full rounded-full border border-white/10 bg-white py-3 pl-11 pr-4 text-sm text-[#1A365D] outline-none ring-[#319795]/40 focus:ring-2" />
                                </label>
                                <button type="submit" className="rounded-full bg-[#319795] px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-px active:scale-[0.98]">Berlangganan</button>
                            </form>
                        )}
                        <p className="mt-3 text-xs text-white/40">Pada versi ini email hanya disimpan di browser Anda dan belum dikirim ke server. Lihat <a href="/privasi" onClick={navigate('/privasi')} className="underline">Kebijakan Privasi</a>.</p>
                    </Reveal>
                </div>
            </section>
        </>
    );

    let page = home;
    if (path === '/artikel') page = <ArticleListPage articles={allArticles} navigate={navigate} />;
    else if (articleSlug) page = activeArticle ? <ArticlePage article={activeArticle} navigate={navigate} /> : <NotFoundPage navigate={navigate} />;
    else if (path === '/kalkulator') page = <CalculatorPage />;
    else if (path === '/akar-tuntas') page = <AkarTuntasPage />;
    else if (path === '/tentang') page = <TentangPage />;
    else if (path === '/kontak') page = <KontakPage navigate={navigate} />;
    else if (path === '/privasi') page = <PrivasiPage />;
    else if (path !== '/') page = <NotFoundPage navigate={navigate} />;

    return (
        <div className="min-h-screen bg-white text-[#1A365D]">
            <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || path !== '/' ? 'border-b border-[#1A365D]/10 bg-white/90 shadow-sm backdrop-blur-md' : 'bg-transparent'}`}>
                <div className="mx-auto flex max-w-[80rem] items-center justify-between px-6 py-4">
                    <a href="/" onClick={navigate('/')} className="flex items-center gap-2" aria-label="NutrisiDietMu — Beranda">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1A365D]"><Leaf className="h-5 w-5 text-white" strokeWidth={2} /></span>
                        <span className="font-display text-xl font-semibold tracking-tight text-[#1A365D]">NutrisiDietMu</span>
                    </a>
                    <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigasi utama">
                        {NAV.map((n) => (
                            <a key={n.href} href={n.href} onClick={navigate(n.href)}
                                className={`text-sm font-medium transition-colors hover:text-[#319795] ${path === n.href || (n.href === '/artikel' && articleSlug) ? 'text-[#319795]' : 'text-[#1A365D]/70'}`}>{n.label}</a>
                        ))}
                        <a href="/kalkulator" onClick={navigate('/kalkulator')} className="rounded-full bg-[#319795] px-5 py-2 text-sm font-semibold text-white transition-transform hover:-translate-y-px active:scale-[0.98]">Hitung Giziku</a>
                    </nav>
                    <button className="text-[#1A365D] lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
                        {open ? <X /> : <Menu />}
                    </button>
                </div>
                {open && (
                    <nav className="border-t border-[#1A365D]/10 bg-white px-6 py-4 lg:hidden" aria-label="Navigasi seluler">
                        {NAV.map((n) => (
                            <a key={n.href} href={n.href} onClick={navigate(n.href)} className="block py-2.5 text-sm font-medium text-[#1A365D]/80">{n.label}</a>
                        ))}
                        <a href="/kalkulator" onClick={navigate('/kalkulator')} className="mt-2 block rounded-full bg-[#319795] px-5 py-2.5 text-center text-sm font-semibold text-white">Hitung Giziku</a>
                    </nav>
                )}
            </header>

            {page}

            <footer className="border-t border-[#1A365D]/10 bg-white">
                <div className="mx-auto max-w-[80rem] px-6 py-14">
                    <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
                        <div>
                            <a href="/" onClick={navigate('/')} className="flex items-center gap-2">
                                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1A365D]"><Leaf className="h-4 w-4 text-white" /></span>
                                <span className="font-display text-lg font-semibold text-[#1A365D]">NutrisiDietMu</span>
                            </a>
                            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#1A365D]/60">Jurnalisme nutrisi berbasis sains yang ditinjau oleh ahli gizi dan berakar kuat pada riset ilmiah berskala klinis.</p>
                            <a href="https://www.instagram.com/akar.tuntas" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#319795] hover:underline">
                                <Instagram className="h-4 w-4" /> @akar.tuntas
                            </a>
                        </div>
                        <nav aria-label="Jelajahi">
                            <p className="text-xs font-semibold uppercase tracking-widest text-[#1A365D]/40">Jelajahi</p>
                            <ul className="mt-4 space-y-2.5 text-sm text-[#1A365D]/65">
                                <li><a href="/artikel" onClick={navigate('/artikel')} className="hover:text-[#319795]">Artikel</a></li>
                                <li><a href="/kalkulator" onClick={navigate('/kalkulator')} className="hover:text-[#319795]">Kalkulator Gizi</a></li>
                                <li><a href="/akar-tuntas" onClick={navigate('/akar-tuntas')} className="hover:text-[#319795]">Akar Tuntas</a></li>
                            </ul>
                        </nav>
                        <nav aria-label="Tentang">
                            <p className="text-xs font-semibold uppercase tracking-widest text-[#1A365D]/40">Tentang</p>
                            <ul className="mt-4 space-y-2.5 text-sm text-[#1A365D]/65">
                                <li><a href="/tentang" onClick={navigate('/tentang')} className="hover:text-[#319795]">Tentang Kami</a></li>
                                <li><a href="/kontak" onClick={navigate('/kontak')} className="hover:text-[#319795]">Kontak</a></li>
                                <li><a href="/privasi" onClick={navigate('/privasi')} className="hover:text-[#319795]">Kebijakan Privasi</a></li>
                            </ul>
                        </nav>
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-widest text-[#1A365D]/40">Korporasi</p>
                            <ul className="mt-4 space-y-2.5 text-sm text-[#1A365D]/65">
                                <li>PT Rayliziie Media Digital</li>
                                <li>Layanan Akar Tuntas</li>
                                <li>Senin–Jumat 07.00–22.00 WIB</li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-12 rounded-xl border border-[#1A365D]/10 bg-slate-50 p-5">
                        <p className="text-xs leading-relaxed text-[#1A365D]/55">
                            <strong className="text-[#1A365D]/70">Sanggahan Medis (Medical Disclaimer):</strong> Seluruh konten yang diterbitkan pada NutrisiDietMu disediakan murni hanya untuk tujuan informasi dan edukasi umum, serta tidak dapat digunakan sebagai pengganti saran medis profesional, diagnosis, atau perawatan klinis dari dokter. Selalu berkonsultasi dengan dokter spesialis atau ahli gizi terdaftar yang berkualifikasi sebelum melakukan modifikasi radikal pada pola makan atau rejimen kesehatan Anda.
                        </p>
                    </div>
                    <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[#1A365D]/10 pt-6 text-xs text-[#1A365D]/45 sm:flex-row">
                        <p>&copy; 2026 NutrisiDietMu. Hak Cipta Dilindungi Undang-Undang. Lini Media Resmi dari PT Rayliziie Media Digital.</p>
                        <p className="font-medium text-[#319795]">Science-based nutrition, honestly reported.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default HomePage;
