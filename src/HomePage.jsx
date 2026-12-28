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
    img: 'https://images.pexels.com/photos/3655916/pexels-photo-3655916.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
};

const STATIC_ARTICLES = [
    {
        title: 'Mitos vs Fakta Diet Rendah Karbohidrat: Tinjauan Gizi Klinis',
        excerpt: 'Mengupas tuntas tren pembatasan karbohidrat ekstrem dari kacamata sains. Kapan diet ini efektif, apa efek sampingnya bagi metabolisme, dan bagaimana penerapannya yang aman tanpa merusak fungsi organ tubuh.',
        content: 'Diet rendah karbohidrat (*low-carb diet*) telah menjadi salah satu strategi paling populer untuk penurunan berat badan cepat. Namun, dalam praktik gizi klinis, pembatasan makronutrien ini sering kali disalahartikan oleh masyarakat awam, sehingga memicu miskonsepsi yang berpotensi mengganggu keseimbangan metabolisme jangka panjang.',
        cat: 'Diet & Metabolisme', read: '8 menit baca', img: 'https://images.pexels.com/photos/20123608/pexels-photo-20123608/free-photo-of-salat-tomater-avocado-skal.jpeg?w=600',
    },
    {
        title: 'Strategi Intervensi Gizi untuk Pencegahan Stunting pada Anak Pesisir',
        excerpt: 'Analisis mendalam mengenai pemanfaatan protein lokal berbasis pangan laut untuk mengatasi masalah malnutrisi kronis. Panduan praktis alokasi zat gizi mikro bagi ibu hamil dan balita di komunitas masyarakat pantai.',
        content: 'Masyarakat pesisir sering kali menghadapi ironi besar: hidup di dekat sumber protein laut yang melimpah, namun tingkat stunting pada anak-anak tetap tinggi. Masalah ini umumnya berakar dari pola asuh gizi, keterbatasan variasi pangan, serta distribusi hasil tangkapan laut yang lebih mengutamakan nilai ekonomi untuk dijual keluar wilayah daripada konsumsi domestik.',
        cat: 'Gizi Masyarakat', read: '10 menit baca', img: 'https://images.pexels.com/videos/7413070/pexels-photo-7413070.jpeg?auto=compress&w=1260&h=750&dpr=1',
    },
    {
        title: 'Panduan Menyusun Menu Isi Piringku: Porsi Tepat Tanpa Timbangan',
        excerpt: 'Kerangka kerja praktis dari standar Kementerian Kesehatan yang disederhanakan. Cara membagi porsi karbohidrat kompleks, protein nabati/hewani, serta sayuran tinggi serat hanya dengan menggunakan visualisasi tangan.',
        content: 'Banyak orang gagal mempertahankan pola makan sehat karena merasa terbebani oleh keharusan menimbang berat makanan secara presisi setiap kali hendak makan. Dalam dunia gizi terapan, pendekatan visual jauh lebih sukses di tingkat kepatuhan pasien jangka panjang. Standardisasi "Isi Piringku" yang dirilis oleh Kementerian Kesehatan RI dapat disesuaikan menggunakan antropometri tangan sebagai alat ukur praktis.',
        cat: 'Perencanaan Makan', read: '6 menit baca', img: 'https://images.pexels.com/photos/5966432/pexels-photo-5966432.jpeg?auto=format%2Ccompress&fm=webp&fit=crop&crop=faces%2Cedges&w=1200&h=675&q=60&cs=tinysrgb',
    },
    {
        title: 'Dampak Konsumsi Ultra-Processed Food (UPF) Terhadap Mikrobioma Usus',
        excerpt: 'Bagaimana makanan cepat saji dan kemasan dengan bahan tambahan pangan memicu inflamasi tingkat rendah di pencernaan, serta langkah restorasi bakteri baik melalui konsumsi prebiotik alami harian.',
        content: 'Perubahan pola konsumsi global dalam tiga dekade terakhir menunjukkan peningkatan drastis pada asupan *Ultra-Processed Food* (UPF) atau makanan ultra-proses. Pangan industri ini dirancang agar tahan lama dan sangat lezat menggunakan zat aditif kimia sintetis. Riset gastroenterologi terbaru membuktikan bahwa konsumsi UPF kronis adalah pemicu utama kerusakan arsitektur mikrobioma usus manusia.',
        cat: 'Kesehatan Pencernaan', read: '9 menit baca', img: 'https://images.pexels.com/photos/7133605/pexels-photo-7133605.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    },
    {
        title: 'Efektivitas Intermittent Fasting Terhadap Sensitivitas Insulin',
        excerpt: 'Tinjauan klinis mengenai mekanisme pembatasan waktu makan terhadap regulasi gula darah. Apakah metode ini aman untuk penderita pradiabetes dan bagaimana protokol gizi yang disarankan.',
        content: 'Intermittent Fasting (IF) atau puasa intermiten telah bergeser dari sekadar metode estetika penurunan berat badan menjadi intervensi terapeutik dalam manajemen gangguan metabolik, khususnya sindrom resistensi insulin dan kondisi pradiabetes. Secara klinis, saat tubuh berada dalam fase puasa yang terkontrol (misalnya protokol 16:8), kadar glukosa dalam sirkulasi darah menurun drastis. Hal ini memberikan stimulus pada sel beta pankreas untuk menghentikan sekresi hormon insulin dan memicu sel alfa pankreas mengeluarkan hormon glukagon.',
        cat: 'Diet & Metabolisme', read: '8 menit baca', img: 'https://images.pexels.com/photos/359991/pexels-photo-359991.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500',
    },
    {
        title: 'Analisis Zat Gizi Mikro pada Remaja Putri: Pencegahan Anemia Sejak Dini',
        excerpt: 'Mengapa pemenuhan zat besi dan vitamin C esensial bagi remaja. Dampak anemia jangka panjang terhadap produktivitas dan persiapan kesehatan reproduksi di masa depan.',
        content: 'Tingginya prevalensi anemia defisiensi besi di kalangan remaja putri di Indonesia merupakan ancaman serius bagi pembangunan kualitas sumber daya manusia jangka panjang. Remaja putri memiliki kerentanan biologis yang tinggi terhadap ketidakseimbangan zat besi karena percepatan pertumbuhan linier (*growth spurt*) dikombinasikan dengan kehilangan darah rutin akibat siklus menstruasi bulanan.',
        cat: 'Gizi Masyarakat', read: '7 menit baca', img: 'https://images.pexels.com/photos/10487663/pexels-photo-10487663.jpeg?auto=compress&cs=tinysrgb&w=1600&loading=lazy',
    },
    {
        title: 'Peran Antioksidan Eksogen dalam Menangkal Stres Oksidatif',
        excerpt: 'Bagaimana radikal bebas merusak sel tubuh dan cara optimal mengonsumsi makanan kaya vitamin A, C, dan E untuk mendukung sistem pertahanan internal tubuh.',
        content: 'Setiap detik, tubuh manusia terpapar oleh radikal bebas, baik yang dihasilkan dari produk sampingan metabolisme internal seluler (respirasi mitokondria) maupun paparan eksternal seperti polusi udara, radiasi ultraviolet, dan asap rokok. Ketika konsentrasi radikal bebas melebihi kapasitas sistem pertahanan alami tubuh, terjadilah kondisi kerusakan biologis berbahaya yang disebut **Stres Oksidatif**.',
        cat: 'Micronutrients', read: '9 menit baca', img: 'https://images.pexels.com/photos/9429194/pexels-photo-9429194.jpeg?auto=compress&cs=tinysrgb&h=627&fit=crop&w=1200',
    },
    {
        title: 'Bebas Gluten (Gluten-Free): Kebutuhan Medis atau Sekadar Tren Gaya Hidup?',
        excerpt: 'Membedakan penyakit Celiac, intoleransi gluten, dan miskonsepsi publik yang menganggap produk bebas gluten selalu lebih sehat untuk menurunkan berat badan.',
        content: 'Industri makanan modern saat ini dipenuhi oleh produk bersertifikat bebas gluten (*Gluten-Free*). Iklan komersial sering kali mengasosiasikan label bebas gluten dengan konsep penurunan berat badan cepat, kebugaran tingkat tinggi, dan pola hidup yang lebih bersih. Namun, dari sudut pandang gastroenterologi dan sains gizi, eliminasi total protein gluten tanpa indikasi klinis yang jelas adalah keputusan yang tidak tepat.',
        cat: 'Nutrisi Harian', read: '8 menit baca', img: 'https://images.pexels.com/photos/14594116/pexels-photo-14594116.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    },
    {
        title: 'Cara Menghitung Defisit Kalori yang Aman untuk Turun Berat Badan',
        excerpt: 'Defisit kalori tidak harus ekstrem agar efektif. Pelajari cara memperkirakan kebutuhan energi harian, memilih defisit 300 sampai 500 kkal yang lebih berkelanjutan, dan memantau hasilnya tanpa mengorbankan massa otot.',
        content: 'Banyak orang memulai diet dengan memangkas makan secara drastis, lalu berhenti beberapa minggu kemudian karena lapar, lemas, dan sulit berkonsentrasi. Padahal, penurunan berat badan yang lebih aman umumnya dicapai dengan defisit kalori yang moderat dan konsisten. Defisit kalori berarti energi yang masuk dari makanan dan minuman lebih kecil daripada energi yang dipakai tubuh dalam sehari, sehingga tubuh menggunakan cadangan energi untuk menutup selisihnya.\n\n### 1. Kenali Dulu Kebutuhan Energi Harian Anda\n\nLangkah pertama bukan langsung mengurangi porsi, melainkan memperkirakan total kebutuhan energi harian atau TDEE (total daily energy expenditure). Nilai ini dipengaruhi oleh usia, jenis kelamin, berat badan, tinggi badan, dan tingkat aktivitas. Di situs ini, halaman Kalkulator dapat membantu memperkirakan kebutuhan energi dan indeks massa tubuh sebagai titik awal. Hasil kalkulator sifatnya perkiraan, bukan angka pasti, karena metabolisme dan aktivitas setiap orang berbeda dari hari ke hari.\n\nSebagai contoh, misalkan kebutuhan energi harian Anda diperkirakan sekitar 2.200 kkal. Angka ini adalah perkiraan energi untuk mempertahankan berat badan pada aktivitas saat ini. Jika berat badan Anda stabil selama beberapa minggu dengan pola makan dan aktivitas yang mirip, perkiraan tersebut kemungkinan cukup mendekati kenyataan. Sebaliknya, jika berat badan terus naik atau turun, kebutuhan sebenarnya mungkin lebih rendah atau lebih tinggi daripada hasil hitungan.\n\n### 2. Pilih Defisit 300 sampai 500 Kkal per Hari\n\nPedoman umum yang sering digunakan untuk penurunan berat badan bertahap adalah defisit sekitar 300 sampai 500 kkal per hari. Dengan contoh kebutuhan 2.200 kkal, target asupan menjadi sekitar 1.700 sampai 1.900 kkal per hari. Defisit 400 kkal, misalnya, menghasilkan target sekitar 1.800 kkal. Secara perkiraan kasar, defisit seperti ini sering dikaitkan dengan penurunan sekitar 0,25 sampai 0,5 kg per minggu, tetapi hasil nyata sangat bervariasi dan tidak berjalan lurus setiap minggu.\n\nDefisit yang terlalu besar memang terlihat menggoda, tetapi risikonya juga lebih besar: rasa lapar meningkat, performa latihan menurun, massa otot lebih mudah hilang, dan kepatuhan jangka panjang menurun. Pada orang dengan kebutuhan energi yang sudah rendah, memotong 500 kkal bisa terasa sangat berat. Dalam situasi seperti itu, defisit yang lebih kecil, misalnya 200 sampai 300 kkal, sering lebih realistis. Target yang bisa dijalani berbulan-bulan biasanya lebih baik daripada target ekstrem yang hanya bertahan beberapa hari.\n\n### 3. Susun Piring agar Defisit Terasa Lebih Ringan\n\nKualitas makanan menentukan seberapa nyaman defisit dijalani. Protein yang cukup membantu rasa kenyang dan mendukung pemeliharaan massa otot selama penurunan berat badan. Sayuran dan buah menambah volume makanan dengan energi yang relatif rendah, sedangkan serat dari kacang-kacangan, biji-bijian utuh, dan sayuran membantu kenyang lebih lama. Lemak sehat tetap diperlukan, tetapi karena padat energi, porsinya perlu diperhatikan, termasuk minyak goreng, santan, saus, dan camilan manis.\n\nStrategi praktisnya sederhana. Mulailah dari minuman manis, gorengan, dan camilan yang sering tidak terasa sebagai makanan utama. Ganti sebagian dengan air putih, buah, atau camilan berprotein. Gunakan piring yang lebih kecil, makan perlahan, dan berhenti sebelum terlalu kenyang. Anda tidak harus menimbang semua makanan selamanya, tetapi mencatat makanan selama satu sampai dua minggu di awal dapat membantu mengenali sumber kalori yang selama ini tidak disadari.\n\n### 4. Pantau Tren, Bukan Angka Harian\n\nBerat badan harian naik turun karena air, isi pencernaan, garam, karbohidrat, dan siklus hormonal. Karena itu, nilai tren mingguan lebih bermakna daripada satu angka di timbangan. Timbang pada waktu yang mirip, misalnya pagi setelah buang air, lalu bandingkan rata-rata mingguan. Lingkar pinggang, foto progres, dan bagaimana pakaian terasa juga memberi gambaran tambahan yang berguna.\n\nJika setelah tiga sampai empat minggu tren tidak bergerak sama sekali, ada beberapa kemungkinan: perkiraan kebutuhan terlalu tinggi, porsi sebenarnya lebih besar dari catatan, aktivitas menurun, atau ada kalori cair dan camilan yang terlewat. Penyesuaian kecil, misalnya mengurangi sekitar 100 sampai 150 kkal atau menambah langkah harian, umumnya lebih bijak daripada memangkas besar-besaran. Sebaliknya, jika penurunan terasa terlalu cepat disertai lemas, rambut rontok, atau gangguan siklus haid, asupan mungkin perlu dinaikkan dan kondisi tersebut sebaiknya dibahas dengan tenaga kesehatan.\n\n### 5. Aktivitas Fisik Membantu, tetapi Bukan Hukuman\n\nOlahraga mendukung defisit dengan menambah pengeluaran energi dan, yang tidak kalah penting, membantu mempertahankan massa otot serta kebugaran. Latihan kekuatan beberapa kali seminggu dan aktivitas harian seperti berjalan kaki umumnya menjadi kombinasi yang baik. Namun, angka kalori yang ditampilkan jam tangan atau mesin olahraga hanyalah perkiraan. Jangan otomatis makan kembali seluruh kalori olahraga tersebut bila tujuan Anda adalah defisit, karena perkiraannya bisa terlalu tinggi.\n\nTidur yang cukup dan pengelolaan stres juga berpengaruh pada rasa lapar dan keinginan ngemil. Ketika kurang tidur, banyak orang merasa lebih sulit mengendalikan porsi pada hari berikutnya. Jadi, defisit yang aman bukan hanya soal angka, tetapi juga rutinitas yang mendukung kepatuhan.\n\n### Kesimpulan\n\nCara yang lebih aman adalah memperkirakan kebutuhan energi, mengurangi sekitar 300 sampai 500 kkal secara bertahap, mengutamakan protein dan serat, lalu mengevaluasi tren beberapa minggu sebelum menyesuaikan. Gunakan halaman Kalkulator di nutrisidietmu sebagai titik awal, bukan vonis akhir. Bila Anda memiliki diabetes, penyakit ginjal, gangguan makan, sedang hamil atau menyusui, atau memakai obat yang memengaruhi berat badan, konsultasikan target kalori dengan dokter atau ahli gizi sebelum memulai.',
        cat: 'Diet & Metabolisme', read: '7 menit baca', img: 'https://images.pexels.com/photos/5622189/pexels-photo-5622189.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    },
    {
        title: 'Berapa Kebutuhan Protein Harian Anda? Panduan per Berat Badan',
        excerpt: 'Kebutuhan protein berbeda menurut berat badan dan aktivitas. Panduan ini menunjukkan rentang umum 0,8 sampai 2,0 gram per kilogram berat badan, contoh hitungan, dan cara memenuhinya dari makanan sehari-hari.',
        content: 'Protein sering dibahas seolah hanya penting bagi binaragawan. Padahal, protein dibutuhkan semua orang untuk membangun dan memperbaiki jaringan, membuat enzim dan hormon, serta mendukung sistem imun. Pertanyaannya bukan sekadar makan protein atau tidak, melainkan berapa banyak yang cukup untuk kebutuhan dan tujuan Anda. Jawabannya umumnya dinyatakan dalam gram per kilogram berat badan per hari.\n\n### 1. Rentang Umum: 0,8 sampai 2,0 Gram per Kilogram\n\nSebagai pedoman umum, orang dewasa sehat yang tidak banyak berolahraga biasanya membutuhkan sekitar 0,8 gram protein per kilogram berat badan per hari sebagai batas minimum kecukupan. Orang yang aktif berolahraga, sedang menurunkan berat badan, atau berusia lanjut umumnya terbantu dengan asupan lebih tinggi, sering berada pada kisaran sekitar 1,2 sampai 1,6 gram per kilogram. Atlet dan orang yang menjalani latihan kekuatan intensif dengan tujuan membangun massa otot kadang menggunakan kisaran hingga sekitar 1,6 sampai 2,0 gram per kilogram. Angka-angka ini adalah rentang umum, bukan resep yang sama untuk semua orang.\n\nPerlu dicatat, berat badan yang dipakai sebaiknya dipertimbangkan dengan bijak. Pada orang dengan obesitas, memakai berat badan aktual dapat menghasilkan target yang sangat tinggi dan tidak realistis. Dalam praktik klinis, ahli gizi dapat memakai berat badan ideal atau berat badan yang disesuaikan. Karena itu, hasil hitungan sederhana sebaiknya dianggap perkiraan awal.\n\n### 2. Contoh Hitungan untuk Berat Badan 60 Kilogram\n\nMisalkan berat badan Anda 60 kg. Pada 0,8 gram per kilogram, kebutuhan minimumnya sekitar 48 gram protein per hari. Pada 1,2 gram per kilogram, targetnya sekitar 72 gram. Pada 1,6 gram per kilogram, targetnya sekitar 96 gram. Pada 2,0 gram per kilogram, targetnya sekitar 120 gram per hari. Terlihat bahwa perbedaan tujuan mengubah target secara cukup besar, dari kurang dari 50 gram hingga lebih dari 100 gram.\n\nContoh lain, seseorang berbobot 70 kg yang berlatih kekuatan tiga sampai empat kali seminggu dan ingin mempertahankan massa otot saat defisit kalori mungkin memilih sekitar 1,6 gram per kilogram, yaitu kurang lebih 112 gram per hari. Sementara itu, orang berbobot sama yang aktivitasnya ringan dan berat badannya stabil mungkin cukup pada kisaran yang lebih rendah. Konteks aktivitas dan tujuan jauh lebih penting daripada mengejar angka tertinggi.\n\n### 3. Seperti Apa Protein Itu di Piring?\n\nAgar tidak abstrak, bayangkan sumber protein sehari-hari. Sebagai perkiraan kasar, satu butir telur mengandung sekitar 6 gram protein, segelas susu sekitar 8 gram, dan 100 gram dada ayam matang umumnya mengandung sekitar 30 gram protein. Tempe, tahu, ikan, daging tanpa lemak, yoghurt, dan kacang-kacangan juga menyumbang protein dalam jumlah yang bervariasi. Nilai sebenarnya bergantung pada jenis, merek, dan cara pengolahan, jadi label pangan dan tabel komposisi pangan dapat membantu bila Anda ingin lebih teliti.\n\nDengan target sekitar 90 gram per hari, pembagiannya bisa terasa lebih mudah bila disebar ke tiga kali makan. Misalnya sarapan menyumbang sekitar 25 gram dari telur dan susu atau yoghurt, makan siang sekitar 35 gram dari ayam atau ikan, lalu makan malam sekitar 30 gram dari tempe, tahu, telur, atau ikan. Menyebar protein sepanjang hari umumnya lebih praktis dan mendukung rasa kenyang dibandingkan menumpuknya hanya pada satu waktu makan.\n\n### 4. Protein Nabati dan Hewani Sama-Sama Bisa Berperan\n\nProtein hewani seperti telur, susu, ikan, dan daging umumnya mengandung asam amino esensial yang lengkap dan mudah dicerna. Protein nabati dari tempe, tahu, kacang merah, kacang hijau, edamame, dan biji-bijian juga sangat berharga, apalagi bila dikombinasikan beragam sepanjang hari. Bagi vegetarian atau vegan, perencanaan yang lebih cermat membantu memastikan total protein dan zat gizi lain, seperti vitamin B12, zat besi, dan kalsium, tetap tercukupi.\n\nHarga juga layak dipertimbangkan. Telur, tempe, tahu, ikan lokal, dan susu sering menjadi pilihan yang lebih terjangkau di Indonesia dibandingkan suplemen protein. Bubuk protein dapat praktis untuk sebagian orang, tetapi umumnya bukan keharusan bila kebutuhan dapat dipenuhi dari makanan. Makanan utuh juga membawa serat, vitamin, dan mineral yang tidak selalu ada pada suplemen.\n\n### 5. Tanda Asupan Mungkin Kurang atau Berlebihan\n\nAsupan yang terlalu rendah dalam waktu lama dapat berkaitan dengan mudah lapar, massa otot menurun, pemulihan latihan lambat, dan rambut atau kuku yang rapuh, meskipun gejala tersebut juga dapat disebabkan banyak hal lain. Sebaliknya, mengejar protein sangat tinggi tanpa memperhatikan total kalori, serat, dan variasi makanan juga tidak otomatis lebih sehat. Bila protein menggantikan sayuran, buah, dan sumber karbohidrat berserat secara berlebihan, pola makan bisa menjadi tidak seimbang.\n\nKelompok tertentu memerlukan perhatian khusus. Penderita penyakit ginjal atau hati, orang yang sedang menjalani pengobatan tertentu, serta ibu hamil dan menyusui sebaiknya tidak menentukan target protein sendiri hanya dari hitungan internet. Kebutuhan mereka dapat berbeda dan perlu dinilai secara individual.\n\n### Kesimpulan\n\nMulailah dari berat badan dan aktivitas Anda: sekitar 0,8 gram per kilogram sebagai minimum umum bagi orang dewasa sehat yang kurang aktif, dan kisaran yang lebih tinggi hingga sekitar 2,0 gram per kilogram untuk kebutuhan olahraga atau tujuan komposisi tubuh tertentu. Bagi protein ke setiap waktu makan, utamakan sumber yang terjangkau dan beragam, lalu evaluasi rasa kenyang serta progres Anda. Untuk kondisi khusus, konsultasikan kebutuhan protein dengan dokter atau ahli gizi.',
        cat: 'Nutrisi Harian', read: '7 menit baca', img: 'https://images.pexels.com/photos/28321264/pexels-photo-28321264.jpeg?w=1000',
    },
    {
        title: 'Kalori Nasi Putih vs Nasi Merah: Mana yang Lebih Baik untuk Diet?',
        excerpt: 'Nasi merah sering dianggap jauh lebih rendah kalori daripada nasi putih. Artikel ini membandingkan kalori, serat, rasa kenyang, dan porsi keduanya agar Anda bisa memilih tanpa mitos.',
        content: 'Di Indonesia, nasi bukan sekadar makanan pokok, tetapi bagian dari kebiasaan dan kenyamanan makan. Karena itu, pertanyaan nasi putih atau nasi merah sering muncul saat seseorang mulai diet. Jawaban singkatnya: dari sisi kalori, keduanya tidak berbeda jauh. Perbedaan yang lebih berarti umumnya terletak pada serat, kecepatan cerna, rasa, harga, dan seberapa mudah porsinya dikendalikan.\n\n### 1. Kalorinya Mirip: Perkiraan 130 Kkal per 100 Gram\n\nSebagai perkiraan umum, nasi putih matang dan nasi merah matang sama-sama mengandung sekitar 130 kkal per 100 gram, dengan variasi menurut jenis beras, kadar air, dan cara memasak. Artinya, sepiring nasi 150 gram memberi perkiraan sekitar 195 kkal, sedangkan 200 gram memberi sekitar 260 kkal. Selisih kecil antara kedua jenis nasi biasanya kalah penting dibandingkan selisih porsi. Menambah satu centong nasi tanpa sadar dapat menambah energi lebih banyak daripada perbedaan kalori antara nasi putih dan merah pada porsi yang sama.\n\nAngka ini juga menjelaskan mengapa mengganti nasi putih menjadi nasi merah, tetapi tetap makan dalam porsi sangat besar, sering tidak menghasilkan perubahan berat badan yang diharapkan. Sebaliknya, nasi putih dalam porsi terukur yang disertai lauk berprotein dan sayuran banyak dapat tetap menjadi bagian dari pola makan penurun berat badan.\n\n### 2. Keunggulan Nasi Merah Ada pada Serat dan Zat Gizi\n\nNasi merah adalah beras yang lapisan dedaknya sebagian besar masih dipertahankan. Karena itu, umumnya nasi merah mengandung serat lebih tinggi daripada nasi putih, serta sejumlah vitamin dan mineral yang lebih banyak. Serat membantu memperlambat pencernaan, mendukung kesehatan usus, dan dapat membuat kenyang terasa lebih lama pada sebagian orang. Bagi yang sering cepat lapar setelah makan nasi putih, nasi merah layak dicoba.\n\nNasi merah juga umumnya memiliki indeks glikemik yang lebih rendah daripada nasi putih, meskipun nilainya bervariasi menurut varietas dan pengolahan. Indeks glikemik menggambarkan seberapa cepat karbohidrat menaikkan gula darah. Namun, respons gula darah tidak ditentukan nasi saja. Lauk berprotein, sayuran, lemak, urutan makan, dan total porsi karbohidrat ikut memengaruhi. Jadi, nasi merah bukan jaminan gula darah selalu aman, dan nasi putih tidak otomatis terlarang bagi semua orang.\n\n### 3. Rasa, Tekstur, dan Kepatuhan Tidak Kalah Penting\n\nDiet yang berhasil adalah diet yang dapat dijalani. Nasi merah bertekstur lebih padat dan kenyal, rasanya lebih gurih alami, serta umumnya membutuhkan waktu masak lebih lama dan air yang tepat agar tidak keras. Sebagian orang menyukainya, sebagian lain merasa cepat bosan. Harga beras merah juga sering lebih tinggi daripada beras putih, walaupun sangat tergantung daerah dan merek.\n\nBila keluarga di rumah belum terbiasa, peralihan bertahap dapat membantu. Campurkan nasi merah dan nasi putih, misalnya separuh-separuh, lalu sesuaikan proporsinya sesuai selera. Cara ini mempertahankan rasa yang familiar sambil menambah serat. Pilihan lain adalah tetap memakai nasi putih, tetapi menambah sayuran dan lauk berserat seperti tempe, kacang-kacangan, dan sayur bening atau tumis.\n\n### 4. Porsi adalah Penentu Utama untuk Diet\n\nUntuk kebanyakan orang, strategi porsi lebih menentukan daripada jenis nasi. Sebagai titik awal visual, gunakan panduan Isi Piringku: sekitar sepertiga piring untuk makanan pokok, sepertiga untuk sayuran, dan sisanya untuk lauk serta buah sesuai pembagian piring yang dianjurkan. Bila Anda menghitung kalori, timbang nasi matang selama beberapa hari agar mata terbiasa mengenali porsi 100, 150, dan 200 gram. Setelah terbiasa, Anda tidak perlu menimbang setiap saat.\n\nPerhatikan juga pendamping nasi. Ayam goreng bertepung, sambal berminyak, kerupuk, dan minuman manis dapat menambah kalori jauh lebih besar daripada perbedaan nasi putih dan merah. Mengganti sebagian lauk goreng dengan panggang, kukus, pepes, atau tumis minim minyak sering memberi dampak lebih nyata. Begitu pula menambah sayuran agar piring tetap penuh meski nasi dikurangi sedikit.\n\n### 5. Siapa yang Lebih Diuntungkan oleh Nasi Merah?\n\nNasi merah dapat menjadi pilihan yang masuk akal bagi orang yang ingin menambah serat, merasa lebih kenyang dengan makanan berserat, atau sedang mengelola gula darah bersama tenaga kesehatan. Sementara itu, nasi putih tetap dapat dipilih oleh orang yang lebih menyukainya, memiliki anggaran terbatas, atau membutuhkan makanan yang lebih mudah dicerna pada kondisi tertentu. Pada sebagian kondisi pencernaan, makanan tinggi serat justru perlu disesuaikan, sehingga anjuran umum tidak selalu berlaku.\n\nPenting juga diingat bahwa beras merah bukan satu-satunya sumber serat. Jagung, ubi, singkong, kentang dengan kulit, oat, roti gandum, kacang-kacangan, sayuran, dan buah dapat memberi variasi. Variasi makanan pokok membantu asupan zat gizi lebih beragam dan mengurangi kebosanan.\n\n### Kesimpulan\n\nNasi putih dan nasi merah matang sama-sama berkalori sekitar 130 kkal per 100 gram sebagai perkiraan, sehingga porsi tetap menjadi kunci. Nasi merah umumnya unggul dalam serat dan dapat membantu kenyang, sedangkan nasi putih unggul dalam rasa familiar, harga, dan kemudahan. Pilih yang paling dapat Anda jalani konsisten, atur porsinya, lengkapi dengan protein dan sayuran, dan konsultasikan dengan dokter atau ahli gizi bila Anda mengelola diabetes atau kondisi khusus lainnya.',
        cat: 'Perencanaan Makan', read: '6 menit baca', img: 'https://images.pexels.com/photos/8108169/pexels-photo-8108169.jpeg?auto=compress&cs=tinysrgb&h=627&fit=crop&w=1200',
    },
    {
        title: 'Menu Diet Hipertensi ala DASH: Panduan Praktis Rendah Garam',
        excerpt: 'Pola makan DASH menekankan sayuran, buah, biji-bijian utuh, dan pembatasan garam. Berikut panduan praktis menyusun menu rendah garam yang tetap enak untuk membantu mengelola tekanan darah.',
        content: 'Hipertensi sering disebut pembunuh senyap karena banyak penderitanya tidak merasakan gejala, padahal tekanan darah yang tidak terkendali meningkatkan risiko penyakit jantung, stroke, dan gangguan ginjal. Selain obat yang diresepkan dokter, pola makan memegang peran penting. Salah satu pola yang banyak dianjurkan sebagai pedoman umum adalah DASH, singkatan dari Dietary Approaches to Stop Hypertension, yang menekankan makanan utuh dan pembatasan natrium.\n\n### 1. Prinsip Dasar Pola Makan DASH\n\nDASH bukan diet ketat yang melarang semua makanan favorit. Intinya adalah memperbanyak sayuran, buah, biji-bijian utuh, kacang-kacangan, ikan, unggas tanpa kulit, dan produk susu rendah lemak, sambil membatasi garam, daging merah berlemak, makanan manis, dan minuman bergula. Pola ini secara alami kaya kalium, magnesium, kalsium, dan serat, yaitu zat gizi yang berkaitan dengan pengelolaan tekanan darah yang lebih baik.\n\nBagi lidah Indonesia, DASH dapat diterjemahkan menjadi menu yang akrab: nasi merah atau nasi putih porsi terukur, ikan pepes, ayam panggang bumbu rempah, tempe dan tahu, sayur bening, tumis sayuran minim minyak, lalapan, serta buah sebagai penutup. Kuncinya bukan mengganti seluruh budaya makan, melainkan menggeser proporsi dan cara pengolahan secara bertahap.\n\n### 2. Garam: Target Umum di Bawah 5 Gram per Hari\n\nPedoman umum yang sering digunakan adalah membatasi garam hingga kurang dari 5 gram per hari, kira-kira setara satu sendok teh garam dapur untuk seluruh makanan dan minuman dalam sehari. Angka ini mencakup garam yang sudah ada di dalam kecap, saus, sambal kemasan, mi instan, makanan kaleng, camilan gurih, dan masakan warung, bukan hanya garam yang ditambahkan saat memasak di rumah. Karena itu, banyak orang mengonsumsi garam jauh lebih banyak tanpa menyadarinya.\n\nMembaca label pangan sangat membantu. Perhatikan kandungan natrium per sajian dan jumlah sajian dalam kemasan. Natrium adalah komponen garam yang paling berkaitan dengan tekanan darah. Sebagai gambaran umum, garam dapur mengandung natrium dalam proporsi yang cukup besar, sehingga makanan yang terasa sangat gurih dan awet biasanya patut dicurigai tinggi natrium. Bila ragu, pilih produk dengan natrium lebih rendah dan bandingkan antar merek.\n\n### 3. Contoh Menu Sehari yang Praktis\n\nBerikut contoh susunan menu sebagai gambaran, bukan resep baku. Sarapan dapat berupa bubur oat dengan pisang dan susu rendah lemak, atau roti gandum dengan telur rebus dan tomat. Makan siang dapat berupa nasi porsi sedang, ikan bakar bumbu kunyit dan jeruk nipis, tumis buncis wortel, tempe panggang, serta pepaya. Camilan sore bisa berupa yoghurt tawar rendah lemak atau segenggam kacang tanpa garam. Makan malam dapat berupa sup ayam sayuran tanpa kulit, tahu kukus, dan sayuran hijau, dengan buah sebagai penutup.\n\nPerhatikan bahwa contoh tersebut hampir tidak mengandalkan saus botolan, kecap berlebihan, atau lauk asin seperti ikan asin, telur asin, dan daging olahan. Bila sesekali mengonsumsi makanan tersebut, porsinya kecil dan diimbangi pilihan rendah garam pada waktu makan lain. Konsistensi pola keseluruhan lebih penting daripada satu kali makan yang tidak sempurna.\n\n### 4. Trik Membuat Makanan Rendah Garam Tetap Enak\n\nKeluhan paling umum adalah makanan rendah garam terasa hambar. Solusinya adalah membangun rasa dari bahan lain: bawang merah, bawang putih, jahe, kunyit, lengkuas, serai, daun jeruk, cabai, lada, ketumbar, jintan, jeruk nipis, lemon, cuka, dan tomat. Memanggang, menumis bumbu hingga harum, dan memanggang ikan atau ayam hingga kecokelatan juga menambah kedalaman rasa tanpa menambah garam.\n\nPengurangan garam sebaiknya bertahap agar lidah beradaptasi. Kurangi sedikit demi sedikit selama beberapa minggu, jangan menambahkan garam di meja makan, dan cicipi makanan sebelum menambah kecap atau sambal. Saat makan di luar, Anda dapat meminta masakan dibuat tidak terlalu asin, saus dipisah, dan memilih lauk panggang atau kukus. Perlu diingat, pengganti garam berbahan kalium tidak cocok untuk semua orang, terutama penderita penyakit ginjal atau pengguna obat tertentu, sehingga harus dibicarakan dulu dengan dokter.\n\n### 5. DASH Bekerja Terbaik sebagai Paket Gaya Hidup\n\nPola makan akan lebih berdampak bila disertai aktivitas fisik teratur sesuai kemampuan, menjaga berat badan sehat, tidak merokok, membatasi alkohol, dan tidur cukup. Tekanan darah juga perlu dipantau secara berkala dengan alat dan teknik yang benar, bukan hanya diukur saat merasa pusing. Catatan hasil pengukuran di rumah dapat membantu dokter menilai apakah pengobatan dan perubahan gaya hidup sudah cukup.\n\nJangan menghentikan atau mengubah dosis obat tekanan darah hanya karena merasa lebih baik setelah mengubah pola makan. Penyesuaian obat adalah keputusan medis berdasarkan pemantauan. Begitu pula suplemen herbal yang diklaim menurunkan tekanan darah dapat berinteraksi dengan obat, sehingga perlu dibahas dengan dokter atau apoteker.\n\n### Kesimpulan\n\nMenu DASH versi Indonesia dapat tetap lezat: perbanyak sayuran, buah, ikan, tempe, tahu, dan biji-bijian utuh, batasi garam hingga umumnya kurang dari 5 gram per hari, dan bangun rasa dengan rempah serta bahan asam segar. Lakukan perubahan bertahap dan pantau tekanan darah secara teratur. Artikel ini bersifat edukasi umum; untuk target garam, kalium, dan menu yang sesuai kondisi Anda, konsultasikan dengan dokter atau ahli gizi, terutama bila ada penyakit ginjal, diabetes, atau penggunaan obat rutin.',
        cat: 'Gizi Klinis', read: '7 menit baca', img: 'https://images.pexels.com/photos/8286764/pexels-photo-8286764.jpeg?auto=compress&cs=tinysrgb&w=600&loading=lazy',
    },
    {
        title: 'MPASI 6 Bulan: Menu Pertama, Tekstur, dan Jadwal yang Benar',
        excerpt: 'Memulai MPASI pada usia 6 bulan sering membuat orang tua cemas soal menu, tekstur, dan jadwal. Panduan ini merangkum tanda kesiapan, tekstur lumat hingga kasar, dan contoh jadwal bertahap.',
        content: 'Makanan pendamping ASI atau MPASI mulai diberikan ketika bayi berusia sekitar 6 bulan, sementara ASI tetap dilanjutkan. Pada usia ini, kebutuhan energi dan zat gizi bayi, terutama zat besi, umumnya tidak lagi cukup dipenuhi ASI saja, dan bayi mulai siap belajar makan. Masa ini juga merupakan masa belajar rasa, tekstur, dan keterampilan mengunyah, sehingga kesabaran orang tua sama pentingnya dengan menu yang disiapkan.\n\n### 1. Tanda Bayi Siap Memulai MPASI\n\nSelain usia, perhatikan tanda kesiapan. Bayi umumnya sudah dapat duduk dengan bantuan dan menegakkan kepala dengan stabil, menunjukkan ketertarikan pada makanan, membuka mulut saat disodori sendok, dan refleks menjulurkan lidah untuk mendorong makanan keluar sudah berkurang. Bila bayi lahir prematur atau memiliki kondisi kesehatan tertentu, waktu memulai MPASI sebaiknya dibahas dengan dokter anak karena usia koreksi dan kesiapan perkembangannya dapat berbeda.\n\nMemulai terlalu dini, sebelum bayi siap, dapat meningkatkan risiko tersedak dan menggantikan ASI yang masih sangat dibutuhkan. Sebaliknya, menunda terlalu lama dapat membuat bayi kekurangan zat gizi dan terlambat berlatih tekstur. Karena itu, usia sekitar 6 bulan dengan memperhatikan tanda kesiapan adalah pedoman umum yang dipakai.\n\n### 2. Menu Pertama: Lembut, Bergizi, dan Mengandung Protein Hewani\n\nMenu pertama tidak harus berupa satu bahan tunggal selama berhari-hari. Pedoman umum saat ini menekankan menu yang beragam dan padat gizi, termasuk sumber protein hewani seperti telur, ikan, ayam, daging, atau hati dalam porsi yang sesuai, karena protein hewani membantu memenuhi kebutuhan zat besi dan zat gizi penting lain. Bubur bayi terfortifikasi juga dapat menjadi pilihan praktis, terutama bila disiapkan sesuai petunjuk kemasan dan dilengkapi lauk serta sayuran.\n\nContoh menu awal adalah bubur nasi lumat dengan ayam dan wortel yang dimasak hingga sangat lunak lalu dilumatkan, ditambah sedikit minyak atau santan sebagai sumber lemak sesuai anjuran tenaga kesehatan. Contoh lain adalah kentang lumat dengan ikan dan brokoli kukus. Perkenalkan bahan baru secara bertahap sambil mengamati reaksi bayi, dan sajikan makanan yang dimasak matang serta disiapkan dengan kebersihan yang baik.\n\nHindari menambahkan garam dan gula secara berlebihan pada makanan bayi, dan jangan memberikan madu sebelum usia 1 tahun. Makanan yang keras, bulat, dan mudah tersedak, seperti kacang utuh dan anggur utuh, juga harus dihindari atau diolah dengan aman sesuai usia. Susu sapi sebagai minuman utama umumnya ditunda hingga usia 1 tahun, meskipun produk susu tertentu dalam masakan dapat dibahas dengan dokter anak.\n\n### 3. Tekstur: Dari Lumat Kental Menuju Makanan Keluarga\n\nPada awal MPASI sekitar usia 6 bulan, tekstur yang dianjurkan umumnya lumat dan kental, bukan encer seperti air. Bubur yang terlalu encer mengandung energi lebih sedikit dalam volume yang sama, padahal lambung bayi kecil. Tekstur yang baik menempel di sendok dan tidak mudah tumpah ketika sendok dimiringkan. Bayi belajar menggerakkan makanan di mulut dan menelannya, jadi porsi awal yang kecil adalah hal yang wajar.\n\nSeiring bertambahnya usia dan keterampilan, tekstur dinaikkan bertahap. Umumnya sekitar usia 9 bulan bayi mulai berlatih makanan cincang halus atau makanan lunak yang dapat dipegang, lalu mendekati usia 12 bulan bertransisi ke makanan keluarga yang dipotong dan dilunakkan sesuai kemampuan. Rentang usia ini adalah pedoman umum; kecepatan setiap anak berbeda. Yang penting, jangan terlalu lama bertahan pada tekstur sangat halus karena bayi perlu berlatih mengunyah dan mengenal variasi tekstur.\n\n### 4. Jadwal dan Porsi yang Bertahap\n\nPada awalnya, MPASI umumnya diberikan sekitar 2 sampai 3 kali makan utama per hari dalam porsi kecil, misalnya mulai dari beberapa sendok makan, lalu ditambah sesuai nafsu dan kemampuan bayi. Seiring usia bertambah, porsi membesar dan camilan bergizi dapat ditambahkan sekitar 1 sampai 2 kali sehari, terutama mendekati usia 9 sampai 12 bulan. ASI tetap diberikan sesuai permintaan dan masih menjadi sumber gizi penting selama tahun pertama.\n\nJadwal yang teratur membantu bayi mengenal rasa lapar dan kenyang. Misalnya makan pagi, makan siang, dan makan sore pada jam yang relatif konsisten, dengan ASI di antara waktu makan. Namun, jadwal tidak perlu kaku. Perhatikan isyarat bayi: membuka mulut, mencondongkan badan, dan meraih makanan menandakan masih mau; menutup mulut, memalingkan kepala, atau mendorong sendok menandakan kenyang atau tidak ingin lagi. Memaksa makan dapat membuat pengalaman makan menjadi negatif.\n\n### 5. Hal yang Sering Membuat Orang Tua Khawatir\n\nBayi menolak menu baru adalah hal yang sangat umum. Kadang diperlukan paparan berulang, bisa belasan kali dalam suasana santai, sebelum bayi menerima rasa tertentu. Tetap tawarkan tanpa memaksa, makan bersama keluarga bila memungkinkan, dan biarkan bayi menyentuh serta mengeksplorasi makanan dengan aman. Berantakan adalah bagian dari belajar.\n\nPerhatikan juga tanda alergi, seperti ruam, bengkak, muntah berulang, atau kesulitan bernapas setelah makan bahan tertentu. Kesulitan bernapas adalah keadaan darurat yang memerlukan pertolongan segera. Untuk bahan yang berpotensi alergen seperti telur dan ikan, pengenalan yang tepat waktu dalam bentuk matang umumnya dianjurkan sebagai pedoman umum, tetapi riwayat alergi keluarga atau eksim berat sebaiknya dibahas dengan dokter anak terlebih dahulu.\n\n### Kesimpulan\n\nMPASI dimulai sekitar usia 6 bulan saat bayi menunjukkan tanda kesiapan, dengan tekstur lumat kental yang naik bertahap menjadi cincang dan makanan keluarga, menu padat gizi termasuk protein hewani, serta jadwal 2 sampai 3 kali makan yang porsinya membesar mengikuti nafsu bayi. ASI tetap dilanjutkan dan pengalaman makan dibuat menyenangkan tanpa paksaan. Bila pertumbuhan bayi melambat, bayi sulit menelan, atau Anda ragu soal alergi dan menu, konsultasikan dengan dokter anak atau ahli gizi.',
        cat: 'Gizi Anak', read: '7 menit baca', img: 'https://images.pexels.com/photos/7491274/pexels-photo-7491274.jpeg?auto=compress&cs=tinysrgb&h=627&fit=crop&w=1200',
    },
    {
        title: 'Cara Melakukan Food Recall 24 Jam untuk Penelitian Gizi',
        excerpt: 'Food recall 24 jam tampak sederhana, tetapi kualitas datanya ditentukan oleh teknik wawancara. Pelajari metode multiple-pass, probing yang netral, konversi URT ke gram, dan kesalahan yang harus dihindari.',
        content: 'Food recall 24 jam adalah metode penilaian asupan makanan dengan cara menanyakan semua makanan dan minuman yang dikonsumsi responden selama 24 jam terakhir atau hari sebelumnya. Metode ini banyak dipakai dalam penelitian gizi karena relatif cepat, tidak terlalu membebani responden, dan dapat menggambarkan asupan aktual. Namun, data yang dihasilkan sangat bergantung pada ingatan responden dan keterampilan pewawancara. Recall yang dilakukan asal-asalan akan menghasilkan angka energi dan zat gizi yang menyesatkan.\n\n### 1. Persiapan sebelum Wawancara\n\nSiapkan formulir recall, alat bantu porsi seperti food model, foto makanan, contoh ukuran rumah tangga, dan daftar probing. Tentukan definisi periode recall secara konsisten, misalnya dari bangun tidur kemarin hingga bangun tidur hari ini, atau satu hari kalender sebelumnya, sesuai protokol penelitian. Catat hari pengambilan data, karena asupan hari kerja dan akhir pekan dapat berbeda. Bila penelitian bertujuan menggambarkan kebiasaan, satu hari recall umumnya tidak cukup; pengulangan pada hari yang tidak berurutan sering diperlukan sesuai desain studi.\n\nBangun suasana yang tidak menghakimi. Jelaskan bahwa tidak ada jawaban benar atau salah dan responden diminta mengingat sejujur-jujurnya. Responden yang merasa dinilai cenderung menyembunyikan camilan, minuman manis, atau porsi besar. Persetujuan dan kerahasiaan data juga harus mengikuti prosedur etik penelitian yang berlaku.\n\n### 2. Gunakan Metode Multiple-Pass\n\nMetode multiple-pass membantu responden mengingat secara bertahap dalam beberapa lintasan. Lintasan pertama adalah daftar cepat: responden menyebutkan semua makanan dan minuman yang diingat tanpa interupsi berlebihan. Lintasan kedua menanyakan makanan yang sering terlupa, seperti minuman, camilan, permen, saus, kecap, sambal, minyak, gula dalam teh atau kopi, suplemen, dan makanan yang dimakan di perjalanan atau saat mencicipi masakan.\n\nLintasan ketiga menggali waktu dan kesempatan makan, misalnya sarapan, makan siang, makan malam, dan selingan, beserta tempat dan aktivitas saat makan. Lintasan keempat adalah siklus detail: untuk setiap item, tanyakan jenis bahan, merek bila relevan, cara pengolahan, bahan tambahan, dan porsi yang benar-benar dimakan, termasuk sisa yang tidak habis. Lintasan terakhir adalah peninjauan akhir, yaitu membacakan kembali ringkasan dan memberi kesempatan responden menambah atau mengoreksi.\n\n### 3. Probing yang Netral dan Spesifik\n\nProbing adalah pertanyaan lanjutan untuk memperjelas jawaban. Probing yang baik bersifat netral dan tidak menggiring. Tanyakan, misalnya, apa lagi yang dimakan atau diminum pada waktu itu, bagaimana makanan tersebut dimasak, apakah ditambah gula, susu, santan, atau minyak, dan berapa banyak yang tersisa. Hindari pertanyaan yang menyiratkan penilaian, seperti menanyakan apakah responden makan terlalu banyak gorengan.\n\nDetail pengolahan sangat memengaruhi nilai gizi. Ayam goreng bertepung berbeda dari ayam panggang tanpa kulit. Sayur yang ditumis dengan banyak minyak berbeda dari sayur rebus. Nasi yang dimasak dengan santan berbeda dari nasi biasa. Untuk makanan campuran seperti nasi goreng, soto, atau gado-gado, gali bahan penyusunnya sejauh memungkinkan, atau gunakan resep standar yang didokumentasikan dalam protokol analisis.\n\n### 4. Konversi URT ke Gram dan Perhitungan Zat Gizi\n\nResponden jarang mengetahui berat makanan dalam gram. Mereka menyebut ukuran rumah tangga atau URT, seperti centong nasi, sendok makan gula, gelas susu, potong ayam, atau buah pisang ukuran sedang. Tugas peneliti adalah mengonversi URT tersebut ke gram menggunakan tabel konversi, food model, atau penimbangan contoh makanan setempat yang didokumentasikan. Konversi harus konsisten antarpewawancara agar data dapat dibandingkan.\n\nSetelah berat dalam gram diperoleh, perhatikan bagian yang dapat dimakan atau BDD. Misalnya, berat pisang dengan kulit berbeda dari daging buahnya, dan ayam bertulang berbeda dari dagingnya saja. Nilai energi dan zat gizi kemudian dihitung menggunakan tabel komposisi pangan atau perangkat lunak gizi yang sumber datanya jelas. Dokumentasikan versi tabel atau aplikasi yang dipakai, karena perbedaan basis data dapat menghasilkan angka yang berbeda untuk makanan yang sama.\n\n### 5. Kesalahan Umum yang Merusak Data\n\nKesalahan pertama adalah underreporting, yaitu asupan dilaporkan lebih rendah dari sebenarnya, yang sering terjadi pada camilan, minuman manis, dan makanan berlemak. Kesalahan kedua adalah lupa makanan kecil, bumbu, dan minuman. Kesalahan ketiga adalah perkiraan porsi yang meleset karena tidak memakai alat bantu. Kesalahan keempat adalah hari recall yang tidak mewakili kebiasaan, misalnya saat sakit, puasa, pesta, atau perjalanan, tanpa dicatat konteksnya.\n\nKesalahan berikutnya berasal dari peneliti: probing yang menggiring, konversi URT yang tidak konsisten, salah memilih kode bahan pangan, dan tidak memeriksa data ekstrem. Lakukan pelatihan pewawancara, uji coba formulir, dan pemeriksaan ulang data yang tidak wajar sebelum analisis. Nilai energi yang sangat rendah atau sangat tinggi perlu ditelusuri ke formulir aslinya, bukan langsung dihapus tanpa alasan yang terdokumentasi.\n\nSetelah data terkumpul, pengolahan yang rapi tetap diperlukan: pembersihan data, pengkodean bahan pangan, perhitungan energi dan zat gizi, lalu analisis sesuai tujuan penelitian. Simpan formulir asli, catatan konversi, dan keputusan pengkodean agar prosesnya dapat ditelusuri. Bila tahap pengolahan data terasa berat, layanan Akar Tuntas di situs ini dapat membantu kebutuhan olah data penelitian, termasuk penataan data recall, sehingga Anda dapat fokus pada interpretasi hasil. Tetap pastikan definisi variabel dan keputusan analisis berasal dari protokol penelitian Anda sendiri.\n\n### Kesimpulan\n\nFood recall 24 jam yang berkualitas lahir dari persiapan, metode multiple-pass, probing netral, konversi URT ke gram yang konsisten, perhitungan BDD, dan pemeriksaan kesalahan secara sistematis. Metode ini mengandalkan ingatan, jadi keterbatasannya harus diakui dalam laporan penelitian. Untuk desain studi, jumlah hari recall, dan analisis yang sesuai tujuan, diskusikan dengan pembimbing atau ahli gizi peneliti, dan manfaatkan halaman Akar Tuntas bila Anda memerlukan bantuan olah data.',
        cat: 'Riset & Akademik', read: '8 menit baca', img: 'https://images.pexels.com/photos/15319020/pexels-photo-15319020.jpeg?auto=compress&cs=tinysrgb&w=1260',
    },
    {
        title: 'Berapa Kalori Mie Instan, Ayam Geprek, dan Nasi Padang? Ini Rinciannya',
        excerpt: 'Satu bungkus mie instan, seporsi ayam geprek, dan nasi padang lauk rendang bisa berbeda jauh kalorinya. Berikut perkiraan rinciannya dan cara menyiasatinya agar tetap bisa dinikmati saat diet.',
        content: `Mie instan, ayam geprek, dan nasi padang adalah tiga makanan yang paling sering ditanyakan kalorinya, dan jawabannya selalu sama: tergantung porsi dan lauknya. Angka di bawah ini adalah perkiraan untuk porsi warung yang umum di Indonesia, bukan angka pasti, karena resep, ukuran potongan, dan banyaknya minyak sangat bervariasi antar penjual. Gunakan sebagai patokan untuk mengatur porsi, bukan untuk menghakimi makanan favorit Anda.

### 1. Mie Instan: Sekitar 350-450 kkal per Bungkus

Satu bungkus mie instan goreng ukuran standar umumnya mengandung sekitar 350 sampai 400 kkal, sedangkan varian kuah biasanya sedikit lebih rendah. Angka itu belum termasuk tambahan yang paling sering menyertainya: satu butir telur menambah sekitar 70 sampai 90 kkal tergantung cara memasaknya, sosis atau bakso menambah 50 sampai 150 kkal, dan keju atau kornet bisa menambah lebih banyak lagi. Jadi semangkuk mie instan komplet dengan telur dan sosis mudah mencapai 550 sampai 650 kkal, setara satu porsi makan besar. Selain kalori, mie instan juga tinggi natrium dari bumbunya, sehingga tidak ideal dikonsumsi setiap hari, terutama bagi yang memiliki tekanan darah tinggi.

### 2. Ayam Geprek: Sekitar 600-900 kkal per Porsi

Ayam geprek terdiri dari ayam goreng tepung yang digeprek dengan sambal, biasanya disajikan dengan nasi putih dan lalapan. Perkiraannya: nasi putih satu porsi warung sekitar 200 sampai 300 kkal, ayam goreng tepung satu potong sekitar 250 sampai 350 kkal karena tepung dan minyak gorengnya, sambal bawang dengan minyak panas menambah 50 sampai 100 kkal, dan tambahan seperti keju leleh, telur, atau kulit crispy bisa menambah 100 sampai 200 kkal lagi. Totalnya berkisar 600 sampai 900 kkal per porsi. Versi tanpa nasi atau dengan nasi setengah porsi tentu jauh lebih ringan, dan meminta ayam tidak terlalu berminyak juga membantu.

### 3. Nasi Padang: 700-1.100 kkal, Tergantung Lauk

Nasi padang adalah yang paling bervariasi. Nasi putih porsi rumah makan padang umumnya lebih besar, sekitar 300 sampai 400 kkal, ditambah kuah gulai dan sambal yang berminyak sekitar 100 sampai 150 kkal. Lauknya menentukan sisanya: ayam pop atau ayam bakar relatif lebih ringan, rendang satu potong sekitar 250 sampai 350 kkal karena santan dan lemak dagingnya, dendeng dan paru goreng bisa lebih tinggi, sedangkan telur balado atau perkedel berada di kisaran 150 sampai 250 kkal. Seporsi nasi padang dengan rendang lengkap dengan sayur singkong dan sambal hijau mudah mencapai 800 sampai 1.100 kkal. Daun singkong dan sayur nangka sebenarnya membantu serat, asalkan kuah santannya tidak disiram berlebihan.

### 4. Cara Menikmatinya Tanpa Merusak Diet

Anda tidak harus berhenti makan ketiganya. Strategi yang lebih realistis adalah mengatur frekuensi dan porsi: jadikan makanan ini pilihan sesekali, bukan menu harian; minta nasi setengah porsi dan perbanyak sayur atau lalapan; pilih lauk yang dibakar, dikukus, atau direbus bila tersedia; dan hindari menambah gorengan pendamping seperti kerupuk, perkedel, dan kulit crispy dalam satu piring yang sama. Untuk mie instan, tambahkan sayuran dan telur rebus agar lebih mengenyangkan, dan gunakan sebagian bumbu saja untuk mengurangi natrium. Minuman manis pendamping juga sering terlupakan: segelas es teh manis atau soda bisa menambah 100 sampai 200 kkal tanpa membuat kenyang.

### 5. Sesuaikan dengan Kebutuhan Kalori Anda

Apakah 800 kkal itu besar atau kecil tergantung kebutuhan energi harian Anda. Bagi orang dengan kebutuhan sekitar 2.000 kkal, satu porsi nasi padang lengkap sudah mengambil sekitar 40 persen jatah sehari, sehingga sisa hari perlu diisi makanan yang lebih ringan dan kaya serat serta protein. Gunakan kalkulator kebutuhan kalori di halaman Kalkulator situs ini untuk memperkirakan kebutuhan Anda, lalu baca artikel cara menghitung defisit kalori yang aman bila tujuan Anda menurunkan berat badan. Dengan patokan angka, Anda bisa tetap menikmati makanan favorit tanpa menebak-nebak.

### 6. Pertanyaan yang Sering Diajukan

Apakah mie instan boleh dimakan saat diet? Boleh sesekali, asalkan porsi dan frekuensinya diatur serta dilengkapi sayur dan sumber protein seperti telur rebus atau ayam suwir agar lebih mengenyangkan. Mana yang lebih ringan, ayam geprek atau nasi padang? Umumnya ayam geprek tanpa tambahan keju dan dengan nasi setengah porsi lebih mudah dikendalikan kalorinya, sedangkan nasi padang sangat tergantung lauk dan banyaknya kuah santan. Apakah kalori sambal perlu dihitung? Sambal bawang yang disiram minyak panas memang menambah kalori, jadi mintalah sambal dipisah agar Anda bisa mengatur jumlahnya. Intinya, tidak ada makanan yang otomatis menggagalkan diet; yang menentukan adalah total asupan, frekuensi, dan konsistensi pola makan Anda secara keseluruhan.

Artikel ini bersifat edukasi umum dan bukan pengganti konsultasi dengan dokter atau ahli gizi. Bila Anda memiliki diabetes, hipertensi, atau kondisi medis lain, diskusikan pola makan Anda dengan tenaga kesehatan.`,
        cat: 'Kalori Makanan', read: '7 menit baca', img: 'https://images.pexels.com/photos/30506298/pexels-photo-30506298.jpeg?auto=compress&w=800',
    },
    {
        title: 'Makanan untuk Diabetes: Pilihan Karbohidrat dan Contoh Menu Sehari',
        excerpt: 'Mengelola diabetes bukan berarti berhenti makan karbohidrat. Kuncinya memilih jenis dan porsi karbohidrat, menambah serat dan protein, serta mengatur jadwal makan. Berikut panduan praktis dan contoh menu sehari.',
        content: `Banyak penyandang diabetes mengira mereka harus berhenti makan nasi sama sekali. Padahal, prinsip pengelolaan gizi diabetes bukanlah menghilangkan karbohidrat, melainkan memilih jenis karbohidrat yang lebih lambat dicerna, mengatur porsinya, dan menyeimbangkannya dengan serat, protein, serta lemak sehat. Tujuannya menjaga gula darah setelah makan tidak melonjak terlalu tinggi dan tetap stabil sepanjang hari.

### 1. Prinsip Dasar: Jenis, Jumlah, dan Jadwal

Dalam edukasi diabetes di Indonesia dikenal prinsip 3J: jumlah, jenis, dan jadwal. Jumlah karbohidrat per waktu makan perlu konsisten dari hari ke hari agar sesuai dengan obat atau insulin yang digunakan. Jenis karbohidrat dipilih yang kaya serat dan minim proses, seperti nasi merah, beras cokelat, ubi, singkong, jagung, oat, dan roti gandum utuh. Jadwal makan teratur, umumnya tiga kali makan utama dan selingan bila dianjurkan, membantu mencegah gula darah terlalu rendah maupun terlalu tinggi. Porsi nasi putih bukan haram, tetapi umumnya perlu dikurangi dan diganti sebagian dengan sayuran agar volume piring tetap memuaskan.

### 2. Karbohidrat yang Lebih Ramah Gula Darah

Karbohidrat berserat tinggi dicerna lebih lambat sehingga kenaikan gula darah lebih landai. Pilihan yang mudah ditemukan: nasi merah atau nasi cokelat, ubi jalar, singkong rebus, jagung rebus, kentang dengan kulitnya, oat, kacang merah, kacang hijau, dan lentil. Sebaliknya, karbohidrat yang sangat halus dan manis seperti nasi putih porsi besar, bubur, roti putih, mi instan, kue, biskuit, dan minuman manis cenderung menaikkan gula darah dengan cepat. Buah tetap boleh dikonsumsi, utamakan buah utuh seperti apel, pir, jeruk, pepaya, dan jambu biji, bukan jus yang seratnya hilang dan gulanya terkonsentrasi.

### 3. Isi Piring yang Membantu

Bayangkan piring dibagi tiga: separuh sayuran tidak bertepung seperti bayam, kangkung, brokoli, wortel, buncis, dan timun; seperempat protein seperti ikan, ayam tanpa kulit, telur, tahu, dan tempe; seperempat karbohidrat berserat. Protein dan serat memperlambat pengosongan lambung sehingga gula darah naik lebih perlahan dan rasa kenyang bertahan lebih lama. Lemak sehat dalam jumlah wajar, misalnya dari ikan berlemak, kacang-kacangan, dan minyak zaitun atau minyak kelapa dalam masakan, juga membantu, tetapi tetap perhatikan total kalorinya karena lemak padat energi. Hindari lemak trans dari gorengan berulang dan makanan ultra-proses.

### 4. Contoh Menu Sehari

Berikut contoh kerangka menu, bukan resep medis personal. Sarapan: oat dengan susu rendah lemak, potongan pepaya, dan satu telur rebus; atau nasi merah porsi kecil dengan telur dadar dan tumis bayam. Selingan pagi bila perlu: satu buah apel atau segenggam kacang rebus. Makan siang: nasi merah, ikan bakar, sayur asem atau lalapan, tempe bacem, dan sambal. Selingan sore: yogurt tawar atau jambu biji. Makan malam: sup ayam sayuran dengan kentang dan wortel, tahu kukus, dan tumis buncis. Air putih adalah minuman utama; teh dan kopi tanpa gula umumnya boleh, sedangkan minuman manis, sirup, dan jus kemasan sebaiknya dihindari.

### 5. Kebiasaan Pendukung yang Sama Pentingnya

Berjalan kaki ringan 10 sampai 15 menit setelah makan membantu otot menggunakan glukosa dan meredam lonjakan gula darah. Aktivitas fisik teratur, tidur cukup, dan pengelolaan stres juga memengaruhi sensitivitas insulin. Pantau gula darah sesuai anjuran dokter, catat makanan bila gula darah sering tidak terkendali, dan jangan mengubah dosis obat sendiri hanya karena merasa sudah makan sehat. Bila Anda ingin memahami hubungan puasa dan insulin, baca artikel efektivitas intermittent fasting di situs ini, tetapi jangan mencobanya tanpa persetujuan dokter karena berisiko hipoglikemia bagi pengguna obat tertentu.

### 6. Pertanyaan yang Sering Diajukan

Apakah penyandang diabetes boleh makan buah manis? Boleh, dalam porsi wajar dan sebaiknya buah utuh, karena seratnya membantu memperlambat penyerapan gula dibandingkan jus. Apakah nasi merah wajib menggantikan nasi putih? Tidak wajib, tetapi nasi merah dan karbohidrat berserat lain umumnya lebih ramah gula darah; bila tetap memilih nasi putih, kurangi porsinya dan perbanyak sayur serta protein. Apakah pemanis buatan aman digunakan? Pemanis non-kalori yang terdaftar umumnya dapat digunakan dalam batas wajar, tetapi melatih lidah mengurangi rasa manis tetap strategi jangka panjang yang lebih baik. Bagaimana bila gula darah tetap tinggi meski sudah menjaga makan? Segera konsultasikan ke dokter karena mungkin perlu penyesuaian obat, pemeriksaan penyakit penyerta, atau evaluasi pola makan secara lebih rinci bersama ahli gizi. Mencatat menu dan hasil pemantauan gula darah selama beberapa hari juga membantu Anda dan tenaga kesehatan melihat pola yang paling berpengaruh, sehingga penyesuaian menu berikutnya menjadi lebih tepat dan tidak sekadar berdasarkan perkiraan semata.

Artikel ini bersifat edukasi umum dan bukan pengganti konsultasi medis. Kebutuhan karbohidrat dan menu setiap penyandang diabetes berbeda tergantung obat, berat badan, dan penyakit penyerta, jadi diskusikan dengan dokter dan ahli gizi Anda.`,
        cat: 'Gizi Klinik', read: '8 menit baca', img: 'https://images.pexels.com/photos/3872370/pexels-photo-3872370.jpeg?auto=compress&cs=tinysrgb&h=627&fit=crop&w=1200',
    },
    {
        title: 'Cara Membuat Kuesioner FFQ (Food Frequency Questionnaire) untuk Skripsi Gizi',
        excerpt: 'FFQ dipakai untuk melihat pola makan jangka panjang responden. Berikut langkah menyusun daftar bahan makanan, skala frekuensi, porsi, uji validitas, dan cara mengolah datanya untuk skripsi gizi.',
        content: `Food Frequency Questionnaire atau FFQ adalah instrumen untuk menilai kebiasaan makan responden dalam periode tertentu, misalnya satu bulan atau tiga bulan terakhir. Berbeda dengan food recall 24 jam yang menangkap asupan satu hari, FFQ lebih cocok untuk melihat pola konsumsi jangka panjang, misalnya seberapa sering seseorang mengonsumsi makanan tinggi purin, sumber zat besi, atau makanan ultra-proses. Karena itu FFQ sering dipakai pada penelitian hubungan pola makan dengan status gizi atau penyakit.

### 1. Tentukan Tujuan dan Periode Referensi

Langkah pertama adalah memperjelas apa yang ingin diukur. Apakah Anda menilai asupan zat gizi tertentu, kelompok makanan tertentu, atau pola makan secara umum? Jawaban itu menentukan isi kuesioner. Tetapkan juga periode referensi yang realistis diingat responden, umumnya satu bulan terakhir untuk FFQ semi-kuantitatif. Periode yang terlalu panjang membuat jawaban makin tidak akurat, sedangkan periode terlalu pendek tidak menggambarkan kebiasaan. Tuliskan periode ini secara eksplisit di instruksi kuesioner dan sampaikan secara lisan saat wawancara agar semua responden menjawab dengan kerangka waktu yang sama.

### 2. Susun Daftar Bahan Makanan

Daftar makanan adalah jantung FFQ. Susun dari bahan makanan yang benar-benar dikonsumsi populasi Anda, bukan menyalin daftar dari penelitian di daerah atau negara lain. Cara yang baik adalah melakukan survei awal atau food recall pada sebagian kecil responden untuk mengetahui makanan yang paling sering muncul, lalu mengelompokkannya: makanan pokok, lauk hewani, lauk nabati, sayuran, buah, susu dan olahannya, makanan jajanan, serta minuman manis. Jumlah item umumnya berkisar 50 sampai 120 bahan; terlalu sedikit membuat asupan terlewat, terlalu banyak membuat responden lelah dan jawaban asal. Untuk topik spesifik, misalnya asupan zat besi remaja putri, daftar dapat dipersempit pada sumber zat besi dan faktor penghambat serta peningkat penyerapannya.

### 3. Skala Frekuensi dan Ukuran Porsi

Setiap bahan makanan ditanyakan frekuensinya dengan pilihan yang jelas, misalnya tidak pernah, 1 sampai 3 kali per bulan, 1 sampai 2 kali per minggu, 3 sampai 6 kali per minggu, 1 kali per hari, dan lebih dari 1 kali per hari. Pada FFQ semi-kuantitatif, tambahkan ukuran porsi yang biasa dikonsumsi dengan bantuan ukuran rumah tangga seperti sendok makan, potong, gelas, atau mangkuk, idealnya dibantu foto makanan atau food model. Frekuensi kemudian dikonversi ke satuan per hari, misalnya 1 kali per minggu sama dengan sekitar 0,14 kali per hari, lalu dikalikan berat porsi dalam gram untuk memperkirakan asupan harian. Dokumentasikan semua faktor konversi ini di bab metode agar penelitian Anda dapat direplikasi.

### 4. Uji Validitas dan Reliabilitas

Sebelum dipakai, kuesioner perlu diuji pada responden di luar sampel penelitian yang karakteristiknya mirip. Uji validitas item umumnya memakai korelasi skor item dengan skor total, sedangkan reliabilitas dilihat dari konsistensi internal, misalnya nilai Cronbach alpha. Selain angka statistik, perhatikan juga validitas wajah: apakah bahasa pertanyaan mudah dipahami, apakah ada bahan makanan yang tidak dikenal responden, dan berapa lama waktu pengisian. FFQ yang baik dapat diselesaikan dalam waktu yang wajar tanpa membuat responden jenuh. Perbaiki item yang tidak valid atau membingungkan, lalu laporkan hasil uji ini secara jujur di skripsi Anda.

### 5. Pengolahan dan Analisis Data

Data FFQ diolah dengan mengalikan frekuensi harian, berat porsi, dan kandungan zat gizi per 100 gram bahan dari tabel komposisi pangan Indonesia, kemudian dijumlahkan per responden. Hasilnya dapat dikategorikan, misalnya asupan kurang, cukup, dan lebih berdasarkan angka kecukupan gizi, atau pola konsumsi jarang dan sering berdasarkan median. Ingat keterbatasannya: FFQ bergantung pada ingatan dan perkiraan porsi, sehingga cenderung melebih-lebihkan atau meremehkan asupan; karena itu banyak peneliti menggabungkannya dengan food recall 24 jam berulang untuk saling melengkapi. Bila Anda membutuhkan pendampingan menyusun instrumen, membersihkan data, atau mengolah hasil FFQ dengan SPSS, tim Akar Tuntas dapat membantu melalui halaman Akar Tuntas di situs ini.

### 6. Pertanyaan yang Sering Diajukan

Apa beda FFQ dan food recall 24 jam? FFQ menilai kebiasaan makan dalam periode lebih panjang, sedangkan food recall menangkap asupan aktual satu hari tertentu sehingga perlu diulang beberapa kali agar mewakili kebiasaan. Berapa jumlah item FFQ yang ideal? Tidak ada angka mutlak; sesuaikan dengan tujuan dan populasi, umumnya puluhan item yang benar-benar dikonsumsi responden lebih baik daripada daftar panjang yang tidak relevan. Apakah FFQ boleh diisi sendiri oleh responden? Boleh bila responden mampu membaca dan memahami instruksi, tetapi wawancara terbimbing biasanya menghasilkan data porsi yang lebih konsisten. Bagaimana bila hasil uji validitas ada item yang tidak valid? Periksa redaksi dan relevansinya, perbaiki atau keluarkan item tersebut, lalu laporkan prosesnya secara transparan di bab metode.

Artikel ini bersifat edukasi akademik umum. Selalu sesuaikan instrumen dengan pedoman kampus dan arahan dosen pembimbing Anda sebelum pengambilan data.`,
        cat: 'Penelitian Gizi', read: '8 menit baca', img: 'https://images.pexels.com/photos/8654753/pexels-photo-8654753.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500',
    },
    {
        title: 'Diet Kolesterol: Makanan yang Dianjurkan, Dibatasi, dan Contoh Menunya',
        excerpt: 'Kolesterol tinggi lebih dipengaruhi pola makan keseluruhan daripada satu makanan. Berikut makanan yang dianjurkan, yang perlu dibatasi, peran serat larut dan lemak jenuh, serta contoh menu sehari.',
        content: `Mendengar kata kolesterol, banyak orang langsung menghindari telur dan seafood, padahal gambaran ilmiahnya lebih luas. Kadar kolesterol darah, terutama kolesterol LDL yang sering disebut kolesterol jahat, dipengaruhi oleh pola makan keseluruhan, berat badan, aktivitas fisik, faktor keturunan, dan kondisi medis lain. Lemak jenuh dan lemak trans dalam makanan umumnya berpengaruh lebih besar menaikkan LDL dibandingkan kolesterol dari makanan itu sendiri bagi kebanyakan orang. Karena itu diet kolesterol yang efektif berfokus pada pola makan, bukan pantangan tunggal.

### 1. Makanan yang Dianjurkan

Serat larut adalah sekutu utama karena membantu mengikat kolesterol di saluran cerna. Sumbernya antara lain oat, kacang merah, kacang hijau, lentil, apel, pir, jeruk, dan sayuran. Ikan berlemak seperti kembung, tuna, sarden, dan salmon menyediakan omega-3 yang baik untuk kesehatan jantung; konsumsi ikan sekitar dua kali seminggu adalah anjuran umum dalam banyak pedoman. Protein nabati seperti tempe, tahu, dan kacang-kacangan membantu menggantikan sebagian daging merah. Lemak tak jenuh dari minyak zaitun, minyak kanola, alpukat, dan kacang-kacangan dalam porsi wajar lebih baik daripada lemak hewani padat. Buah dan sayur berwarna beragam juga menyediakan antioksidan yang mendukung kesehatan pembuluh darah.

### 2. Makanan yang Perlu Dibatasi

Batasi sumber lemak jenuh: daging merah berlemak, kulit ayam, jeroan, mentega, keju berlemak tinggi, santan kental berlebihan, dan gorengan yang dimasak dengan minyak berulang. Lemak trans dari margarin tertentu, kue kering, biskuit, dan makanan ultra-proses sebaiknya dihindari sebisa mungkin; periksa label informasi nilai gizi untuk kandungan lemak jenuh dan natriumnya. Daging olahan seperti sosis, nugget, dan kornet umumnya tinggi lemak jenuh dan garam. Telur tidak harus dihindari total oleh orang sehat, tetapi bagi yang kolesterolnya tinggi atau memiliki diabetes, jumlah kuning telur biasanya perlu dibatasi sesuai anjuran dokter. Gula berlebih dan minuman manis juga perlu dikurangi karena berkaitan dengan trigliserida tinggi.

### 3. Contoh Menu Sehari

Sarapan: oat dimasak dengan susu rendah lemak, potongan apel, dan taburan kacang; atau roti gandum dengan telur rebus dan tomat. Makan siang: nasi merah, ikan kembung bakar, tumis brokoli dan wortel dengan sedikit minyak, tempe bacem, dan sambal. Selingan: jeruk atau segenggam kacang rebus tanpa garam berlebih. Makan malam: sup kacang merah sayuran, ayam tanpa kulit panggang, dan lalapan. Minuman utama air putih; kopi dan teh tanpa gula umumnya boleh. Menu ini hanya contoh kerangka, porsinya menyesuaikan kebutuhan energi dan kondisi masing-masing.

### 4. Kebiasaan di Luar Piring

Penurunan berat badan berlebih, walau hanya beberapa kilogram, sering membantu memperbaiki profil lipid. Aktivitas fisik aerobik teratur seperti jalan cepat, bersepeda, atau berenang membantu menaikkan kolesterol HDL dan menurunkan trigliserida. Berhenti merokok dan membatasi alkohol juga penting bagi kesehatan jantung secara keseluruhan. Ingat bahwa perubahan pola makan membutuhkan waktu berminggu-minggu sampai berbulan-bulan untuk terlihat pada hasil laboratorium, jadi konsistensi lebih penting daripada diet ketat sesaat. Bila dokter meresepkan obat penurun kolesterol, pola makan sehat adalah pendamping, bukan pengganti obat.

### 5. Kapan Harus Periksa ke Dokter

Periksakan profil lipid secara berkala terutama bila ada riwayat keluarga penyakit jantung dini, diabetes, hipertensi, atau Anda berusia di atas 40 tahun. Segera konsultasi bila hasil laboratorium menunjukkan LDL sangat tinggi atau disertai gejala seperti nyeri dada. Ahli gizi dapat membantu menyusun menu yang sesuai selera dan anggaran Anda, karena diet yang berhasil adalah diet yang bisa dipertahankan. Untuk memahami peran ikan berlemak lebih jauh, baca artikel bukti ilmiah omega-3 di situs ini.

### 6. Pertanyaan yang Sering Diajukan

Apakah telur menyebabkan kolesterol naik? Bagi kebanyakan orang sehat, kolesterol dari telur berpengaruh lebih kecil dibandingkan lemak jenuh dan lemak trans, tetapi penderita kolesterol tinggi tetap perlu membatasi kuning telur sesuai anjuran dokter. Apakah minyak kelapa lebih sehat daripada minyak sawit? Keduanya mengandung lemak jenuh cukup tinggi, sehingga jumlah pemakaian dan cara memasak tetap perlu diperhatikan. Berapa lama diet terlihat hasilnya di laboratorium? Umumnya perubahan pola makan yang konsisten mulai terlihat dalam beberapa minggu sampai tiga bulan, tergantung kondisi awal dan kepatuhan. Apakah suplemen penurun kolesterol bisa menggantikan diet? Tidak; suplemen bukan pengganti pola makan, aktivitas fisik, dan obat yang diresepkan dokter bila memang diperlukan. Membaca label informasi nilai gizi setiap kali membeli makanan kemasan, terutama kandungan lemak jenuh, lemak trans, natrium, dan gula, adalah kebiasaan sederhana yang dampaknya besar karena membantu Anda memilih produk yang lebih ramah jantung tanpa harus menghafal semua pantangan.

Artikel ini bersifat edukasi umum dan bukan pengganti konsultasi medis. Diskusikan target kolesterol dan rencana terapi Anda dengan dokter.`,
        cat: 'Gizi Klinik', read: '8 menit baca', img: 'https://images.pexels.com/photos/5604832/pexels-photo-5604832.jpeg?auto=compress&cs=tinysrgb&h=627&fit=crop&w=1200',
    },
    {
        title: 'Kebutuhan Gizi Ibu Hamil per Trimester: Makanan yang Dianjurkan dan Dihindari',
        excerpt: 'Kebutuhan energi ibu hamil naik bertahap tiap trimester, dengan protein, asam folat, zat besi, dan kalsium sebagai prioritas. Berikut panduan makanan yang dianjurkan, dibatasi, dan dihindari selama kehamilan.',
        content: `Kehamilan bukan berarti makan untuk dua orang dalam arti porsi dua kali lipat. Kebutuhan energi ibu hamil memang meningkat, tetapi kenaikannya bertahap: pada trimester pertama tambahan energinya kecil, lalu bertambah pada trimester kedua dan ketiga seiring pertumbuhan janin. Yang jauh lebih penting daripada sekadar banyak makan adalah kualitas gizinya, karena janin membangun otak, tulang, dan organ dari zat gizi yang ibu konsumsi.

### 1. Trimester Pertama: Fokus Asam Folat dan Atasi Mual

Pada tiga bulan pertama, organ janin mulai terbentuk, sehingga asam folat sangat penting untuk mencegah cacat tabung saraf. Sumber asam folat antara lain sayuran hijau seperti bayam dan brokoli, kacang-kacangan, jeruk, dan makanan yang difortifikasi; dokter umumnya juga memberikan suplemen asam folat sejak sebelum atau awal kehamilan. Mual dan muntah sering terjadi pada fase ini. Strategi yang membantu: makan porsi kecil tetapi sering, pilih makanan kering seperti biskuit tawar atau roti di pagi hari, hindari makanan berlemak dan berbau tajam, serta cukup minum di antara waktu makan. Bila muntah berlebihan sampai tidak bisa makan dan minum, segera periksa ke fasilitas kesehatan.

### 2. Trimester Kedua: Protein, Zat Besi, dan Kalsium

Memasuki trimester kedua, nafsu makan biasanya membaik dan kebutuhan energi naik lebih nyata. Protein dibutuhkan untuk pertumbuhan janin dan plasenta; sumbernya ikan, ayam, telur, daging tanpa lemak, susu, tempe, tahu, dan kacang-kacangan. Zat besi penting mencegah anemia yang berisiko menyebabkan bayi lahir dengan berat rendah; sumbernya daging merah, hati dalam jumlah wajar, ikan, telur, dan sayuran hijau, dan penyerapannya dibantu vitamin C dari buah seperti jeruk dan jambu biji. Kalsium untuk tulang janin diperoleh dari susu dan olahannya, ikan teri, tempe, tahu, dan sayuran hijau. Tablet tambah darah dari program pemerintah sebaiknya diminum sesuai anjuran bidan atau dokter.

### 3. Trimester Ketiga: Energi dan Persiapan Persalinan

Pada trimester ketiga janin tumbuh paling pesat, sehingga tambahan energi dan protein mencapai puncaknya, tetapi tetap dalam kisaran beberapa ratus kilokalori di atas kebutuhan sebelum hamil, bukan dua kali lipat. Perut yang membesar membuat ibu cepat kenyang, jadi porsi kecil dan sering tetap membantu. Serat dari sayur, buah, dan biji-bijian utuh membantu mencegah sembelit yang umum terjadi. Asam lemak omega-3 dari ikan berlemak mendukung perkembangan otak janin. Pantau kenaikan berat badan sesuai anjuran tenaga kesehatan; kenaikan yang terlalu sedikit maupun berlebihan sama-sama perlu diperhatikan.

### 4. Makanan yang Dibatasi dan Dihindari

Hindari alkohol sepenuhnya selama kehamilan. Batasi kafein dari kopi, teh, dan minuman berenergi. Hindari makanan mentah atau setengah matang seperti telur setengah matang, daging dan seafood mentah, serta susu yang tidak dipasteurisasi karena risiko infeksi. Ikan dengan kandungan merkuri tinggi seperti hiu, todak, dan king mackerel sebaiknya dihindari; pilih ikan yang lebih aman seperti kembung, lele, nila, dan sarden. Batasi makanan ultra-proses, gorengan, dan minuman manis yang padat kalori tetapi miskin zat gizi. Cuci bersih buah dan sayur, dan masak daging sampai matang untuk mengurangi risiko infeksi toksoplasma dan listeria.

### 5. Contoh Pola Makan dan Pemantauan

Kerangka hari yang baik mencakup makanan pokok, lauk hewani dan nabati, sayuran, buah, serta susu atau sumber kalsium lain, dengan selingan sehat seperti buah, yogurt, atau kacang rebus. Gunakan prinsip Isi Piringku sebagai panduan visual porsi, dan perkirakan kebutuhan energi dengan kalkulator di situs ini sebagai titik awal diskusi dengan bidan atau ahli gizi. Lakukan pemeriksaan kehamilan teratur untuk memantau berat badan, tekanan darah, kadar hemoglobin, dan pertumbuhan janin. Setelah melahirkan, kebutuhan gizi ibu menyusui dan MPASI bayi dapat Anda baca pada artikel terkait di situs ini.

### 6. Pertanyaan yang Sering Diajukan

Apakah ibu hamil boleh minum kopi? Kafein sebaiknya dibatasi selama kehamilan, jadi kurangi kopi, teh kental, dan minuman berenergi, serta diskusikan batas amannya dengan dokter. Apakah susu hamil wajib dikonsumsi? Tidak wajib bila kebutuhan gizi tercukupi dari makanan sehari-hari, tetapi susu dapat membantu memenuhi protein dan kalsium bagi ibu yang sulit makan cukup. Bagaimana mengatasi sembelit saat hamil? Perbanyak serat dari sayur, buah, dan biji-bijian utuh, cukup minum air putih, dan tetap aktif bergerak sesuai anjuran tenaga kesehatan. Kapan ibu hamil harus segera periksa? Bila muntah berlebihan, perdarahan, nyeri perut hebat, gerakan janin berkurang, atau sakit kepala hebat disertai pandangan kabur, segera datang ke fasilitas kesehatan terdekat.

Artikel ini bersifat edukasi umum dan bukan pengganti pemeriksaan kehamilan. Setiap kehamilan berbeda, jadi ikuti anjuran dokter kandungan dan bidan Anda, terutama bila ada anemia, diabetes, atau hipertensi dalam kehamilan.`,
        cat: 'Ibu & Anak', read: '8 menit baca', img: 'https://images.pexels.com/photos/7484673/pexels-photo-7484673.jpeg?auto=compress&cs=tinysrgb&w=1200',
    },
    {
        title: 'Resep Menu Diet Diabetes: 3 Masakan Rumahan Rendah Indeks Glikemik',
        excerpt: 'Tiga resep rumahan ramah gula darah: nasi merah ayam panggang, tumis tempe buncis, dan sup ikan sayur. Lengkap dengan bahan, langkah memasak, dan perkiraan gizi per porsi.',
        content: `Mengatur makan untuk diabetes sering terasa seperti daftar larangan panjang, padahal kuncinya lebih sederhana: memilih sumber karbohidrat yang dicerna lebih lambat, menyeimbangkannya dengan protein dan serat, serta menjaga porsi tetap konsisten dari hari ke hari. Indeks glikemik menggambarkan seberapa cepat makanan berkarbohidrat menaikkan gula darah; makanan berserat tinggi dan minim proses umumnya naik lebih perlahan. Artikel ini memberi tiga resep rumahan yang memakai bahan pasar yang mudah ditemukan, tanpa gula tambahan dan tanpa teknik masak yang rumit, supaya pola makan ramah diabetes bisa dipertahankan dalam jangka panjang.

### Prinsip Dasar Menu Ramah Diabetes

Pedoman umum pengelolaan diabetes menekankan pola makan seimbang, bukan diet ekstrem tanpa karbohidrat. Karbohidrat tetap dibutuhkan sebagai sumber energi, tetapi jenis dan porsinya diatur: utamakan karbohidrat kompleks seperti nasi merah, ubi, jagung, dan kacang-kacangan, batasi gula tambahan dari minuman manis, kue, dan saus manis, serta perbanyak sayur nontepung. Mengombinasikan karbohidrat dengan protein dan sedikit lemak sehat dalam satu piring membantu memperlambat kenaikan gula darah setelah makan. Cara memasak juga berpengaruh: merebus, mengukus, memanggang, dan menumis dengan sedikit minyak lebih dianjurkan daripada menggoreng dalam minyak banyak. Terakhir, jadwal makan yang teratur membantu kerja obat dan insulin lebih mudah diprediksi, jadi usahakan tidak melewatkan makan utama.

### Resep 1: Nasi Merah Ayam Panggang Bumbu Kuning

Bahan untuk 2 porsi: 150 gram beras merah, 200 gram dada ayam tanpa kulit, 2 siung bawang putih, 3 butir bawang merah, 1 ruas kunyit, 1 batang serai, 1 lembar daun salam, setengah sendok teh garam, seperempat sendok teh merica, 1 sendok teh minyak, dan lalapan timun serta tomat. Cara membuat: masak beras merah dengan air lebih banyak dari nasi putih hingga pulen. Haluskan bawang, kunyit, dan merica, tumis sebentar dengan minyak, masukkan serai dan daun salam, lalu lumuri ayam dan diamkan sekitar 20 menit. Panggang ayam di teflon antilengket atau oven hingga matang dan kecokelatan, iris, lalu sajikan di atas nasi merah bersama lalapan. Perkiraan gizi per porsi: energi sekitar 450 kkal, protein sekitar 32 gram, karbohidrat sekitar 55 gram, serat sekitar 5 gram. Angka ini perkiraan dan berubah mengikuti ukuran bahan serta banyaknya minyak.

### Resep 2: Tumis Tempe Buncis Cabai Hijau

Bahan untuk 2 porsi: 150 gram tempe, 150 gram buncis, 4 buah cabai hijau besar, 3 siung bawang putih, 4 butir bawang merah, 1 sendok makan kecap manis rendah gula bila ada atau kecap biasa dalam jumlah kecil, setengah sendok teh garam, dan 1 sendok makan minyak. Cara membuat: potong tempe dadu, panggang atau sangrai di teflon hingga permukaannya kering dan sedikit kecokelatan agar tidak menyerap banyak minyak. Tumis bawang dan cabai hingga harum, masukkan buncis yang sudah diiris serong, tambahkan sedikit air, lalu masukkan tempe, garam, dan kecap. Masak sebentar saja supaya buncis tetap renyah dan warnanya hijau. Sajikan dengan nasi merah atau ubi rebus porsi sedang. Perkiraan gizi per porsi lauknya saja: energi sekitar 230 kkal, protein sekitar 15 gram, karbohidrat sekitar 16 gram, serat sekitar 6 gram. Tempe memberi protein nabati dan serat yang membantu rasa kenyang lebih lama.

### Resep 3: Sup Ikan Sayur Asam Segar

Bahan untuk 2 porsi: 250 gram ikan kembung atau ikan tongkol segar, 1 buah wortel, 100 gram kembang kol, 1 buah tomat, 2 batang daun bawang, 3 siung bawang putih, 4 butir bawang merah, 1 ruas jahe, 1 batang serai, 2 lembar daun jeruk, air jeruk nipis, garam secukupnya, dan 700 mililiter air. Cara membuat: rebus air bersama bawang, jahe, serai, dan daun jeruk hingga harum. Masukkan wortel dan kembang kol, masak hingga setengah empuk, lalu masukkan ikan dan tomat. Masak dengan api sedang sampai ikan matang, bumbui garam, dan akhiri dengan perasan jeruk nipis serta irisan daun bawang. Kuah bening tanpa santan membuat sup ini ringan, sementara sayurnya menambah volume dan serat tanpa menambah banyak energi. Perkiraan gizi per porsi: energi sekitar 260 kkal, protein sekitar 28 gram, karbohidrat sekitar 10 gram, serat sekitar 3 gram.

### Tips Belanja dan Meal Prep

Belanja mingguan lebih mudah bila bahan pokoknya tetap: beras merah atau ubi, ayam tanpa kulit, ikan segar, tempe, tahu, telur, dan sayur musiman yang murah. Di akhir pekan, Anda bisa memasak nasi merah untuk dua sampai tiga hari, memarinasi ayam dalam beberapa kantong bumbu berbeda, dan memotong sayur keras seperti wortel dan buncis agar tinggal dimasak. Simpan lauk matang di kulkas dalam wadah tertutup dan panaskan hingga benar-benar panas sebelum dimakan. Untuk camilan, siapkan buah utuh, kacang rebus, atau yogurt tanpa gula tambahan, dan biasakan membaca label kemasan untuk melihat kandungan gula serta karbohidrat total per sajian. Sebagai titik awal, Anda dapat memperkirakan kebutuhan energi dan zat gizi harian dengan kalkulator di situs ini, lalu menyesuaikannya dengan kondisi Anda. Bagi mahasiswa gizi dan kesehatan masyarakat yang sedang menyusun skripsi atau mengolah data penelitian, halaman Akar Tuntas di situs ini menjelaskan layanan pendampingan yang tersedia.

### Penutup

Tiga resep di atas menunjukkan bahwa menu diabetes tidak harus hambar atau mahal: kuncinya ada pada pilihan karbohidrat, keseimbangan protein dan serat, serta porsi yang konsisten. Artikel ini bersifat edukasi umum dan bukan pengganti konsultasi dengan dokter atau ahli gizi. Intervensi gizi untuk pasien diabetes perlu pendampingan tenaga kesehatan, terutama bila Anda memakai obat penurun gula darah atau insulin, memiliki penyakit ginjal, atau sedang hamil, karena kebutuhan karbohidrat dan target gula darah setiap orang berbeda. Jangan menghentikan atau mengubah dosis obat berdasarkan artikel ini.`,
        cat: 'Gizi Klinis', read: '8 menit baca', img: 'https://images.pexels.com/photos/36565532/pexels-photo-36565532/free-photo-of-delicious-roasted-chicken-with-vegetables.jpeg?w=600',
    },
    {
        title: 'Resep Rendah Garam untuk Hipertensi: Masakan DASH yang Tetap Gurih',
        excerpt: 'Pola makan DASH menekankan sayur, buah, biji-bijian utuh, dan protein rendah lemak dengan garam terbatas. Berikut tiga resep rendah garam yang tetap gurih berkat rempah, asam, dan teknik masak yang tepat.',
        content: `Banyak orang mengira makanan untuk tekanan darah tinggi pasti hambar. Padahal, rasa gurih tidak hanya datang dari garam: bawang, rempah, cabai, jeruk nipis, tomat, jamur, dan proses memanggang atau menumis hingga kecokelatan semuanya membangun rasa. Pola makan DASH, yang banyak dirujuk dalam pedoman umum hipertensi, menekankan sayur dan buah dalam jumlah besar, biji-bijian utuh, susu rendah lemak, ikan, unggas, dan kacang-kacangan, sambil membatasi garam, daging merah berlemak, dan makanan olahan. Tiga resep berikut menerapkan prinsip itu dengan bahan rumahan Indonesia.

### Prinsip Rendah Garam ala DASH

Anjuran umum yang sering dikutip dari WHO adalah membatasi garam kurang dari 5 gram per hari, kira-kira setara satu sendok teh garam dapur untuk seluruh makanan sehari, termasuk garam yang tersembunyi di kecap, saus, makanan kemasan, dan makanan warung. Karena itu, langkah terbesar biasanya bukan menghilangkan garam masakan rumah sama sekali, melainkan mengurangi makanan olahan dan bumbu instan yang sangat asin. Di dapur, kurangi garam secara bertahap agar lidah beradaptasi, ganti sebagian rasa asin dengan asam dari jeruk nipis atau belimbing wuluh, pedas dari cabai, dan aroma rempah seperti ketumbar, kunyit, lengkuas, dan daun jeruk. Kalium dari buah, sayur, dan kacang-kacangan juga menjadi bagian penting pola DASH, tetapi orang dengan gangguan ginjal harus berhati-hati dan berkonsultasi dulu sebelum menaikkan asupan kalium.

### Resep 1: Ayam Panggang Rempah Tanpa Kulit

Bahan untuk 2 porsi: 250 gram dada atau paha ayam tanpa kulit, 4 siung bawang putih, 5 butir bawang merah, 1 sendok teh ketumbar bubuk, setengah sendok teh kunyit bubuk, seperempat sendok teh merica, setengah sendok teh garam, 1 sendok teh minyak, dan perasan jeruk nipis. Cara membuat: haluskan bawang dan rempah, campur dengan minyak dan jeruk nipis, lumuri ayam, lalu diamkan minimal 30 menit di kulkas. Panggang di oven atau teflon dengan api sedang hingga matang dan permukaannya kecokelatan; proses pencokelatan inilah yang memberi rasa gurih dalam tanpa tambahan garam. Sajikan dengan nasi merah dan tumis sayur. Perkiraan gizi per porsi: energi sekitar 280 kkal, protein sekitar 36 gram, natrium perkiraan 350 miligram bergantung garam yang dipakai. Angka tersebut perkiraan, bukan hasil analisis laboratorium.

### Resep 2: Sayur Bening Bayam Jagung dan Tempe Kukus

Bahan untuk 2 porsi: 2 ikat bayam, 1 buah jagung manis dipotong, 1 buah wortel, 150 gram tempe, 3 siung bawang putih, 4 butir bawang merah, 1 ruas temu kunci atau jahe, setengah sendok teh garam, dan 800 mililiter air. Cara membuat: rebus air bersama bawang dan temu kunci, masukkan jagung dan wortel hingga empuk, lalu masukkan bayam terakhir dan masak sebentar saja agar warnanya tetap hijau dan gizinya terjaga. Tempe cukup dikukus lalu disajikan dengan sambal tomat segar tanpa terasi berlebihan: tomat dan cabai direbus, diulek dengan sedikit garam dan jeruk limau. Jagung memberi rasa manis alami yang menyeimbangkan sedikitnya garam. Perkiraan gizi per porsi: energi sekitar 300 kkal, protein sekitar 16 gram, serat sekitar 7 gram, natrium perkiraan 400 miligram.

### Resep 3: Ikan Kembung Bakar Sambal Dabu-Dabu

Bahan untuk 2 porsi: 2 ekor ikan kembung ukuran sedang, 1 buah jeruk nipis, setengah sendok teh garam, 5 butir bawang merah, 2 buah tomat, 6 buah cabai rawit, 1 batang daun bawang, dan 1 sendok teh minyak panas. Cara membuat: lumuri ikan dengan jeruk nipis dan garam, diamkan 15 menit, lalu bakar atau panggang hingga matang. Untuk sambal dabu-dabu, iris bawang merah, tomat, cabai, dan daun bawang, campur dengan perasan jeruk nipis, lalu siram minyak panas secukupnya. Sambal segar yang asam dan pedas membuat ikan terasa kaya rasa walau garamnya sedikit. Sajikan dengan nasi dan lalapan. Perkiraan gizi per porsi: energi sekitar 320 kkal, protein sekitar 30 gram, lemak sekitar 16 gram yang sebagian besar berasal dari ikan berlemak, natrium perkiraan 380 miligram.

### Tips Belanja dan Meal Prep

Fokuskan belanja pada bahan segar: ayam tanpa kulit, ikan, tempe, tahu, telur, sayur hijau, wortel, jagung, tomat, dan buah musiman. Batasi stok sosis, nugget, kornet, ikan asin, dan bumbu instan karena natriumnya tinggi dan sulit dikendalikan. Buat campuran bumbu kering sendiri dari ketumbar, kunyit, merica, dan bawang bubuk tanpa garam agar memasak tetap cepat. Marinasi ayam dan ikan dalam porsi sekali masak, simpan di freezer, dan cairkan di kulkas semalam sebelumnya. Saat makan di luar, minta masakan dibuat dengan garam dan kecap lebih sedikit, serta pisahkan sambal dan saus agar Anda yang mengatur jumlahnya. Sebagai titik awal, Anda dapat memperkirakan kebutuhan energi dan zat gizi harian dengan kalkulator di situs ini, lalu menyesuaikannya dengan kondisi Anda. Bagi mahasiswa gizi dan kesehatan masyarakat yang sedang menyusun skripsi atau mengolah data penelitian, halaman Akar Tuntas di situs ini menjelaskan layanan pendampingan yang tersedia.

### Penutup

Rendah garam bukan berarti rendah rasa; rempah, asam, pedas, dan teknik memanggang adalah senjata utamanya. Artikel ini bersifat edukasi umum dan bukan pengganti konsultasi dengan dokter atau ahli gizi. Intervensi gizi untuk pasien hipertensi perlu pendampingan tenaga kesehatan, terutama bila tekanan darah belum terkendali, Anda memakai obat antihipertensi, atau memiliki penyakit ginjal, jantung, maupun diabetes. Jangan menghentikan atau mengubah obat tekanan darah berdasarkan artikel ini, dan tetap pantau tekanan darah sesuai anjuran dokter.`,
        cat: 'Gizi Klinis', read: '8 menit baca', img: 'https://images.pexels.com/photos/16134555/pexels-photo-16134555/free-photo-of-jedzenie-zywnosc-talerz-posilek.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500',
    },
    {
        title: 'Resep Diet Kolesterol: Menu Ikan dan Sayur Rendah Lemak Jenuh',
        excerpt: 'Menurunkan kolesterol lebih efektif dengan mengurangi lemak jenuh dan menambah serat larut. Tiga resep ikan dan sayur berikut praktis, mengenyangkan, dan memakai bahan yang mudah didapat.',
        content: `Ketika hasil laboratorium menunjukkan kolesterol LDL tinggi, pertanyaan pertama biasanya makanan apa yang harus dihindari. Jawaban yang lebih membantu adalah pola makan apa yang perlu dibangun: lebih sedikit lemak jenuh dari daging berlemak, kulit ayam, jeroan, mentega, dan gorengan, serta lebih banyak serat larut dari oat, kacang-kacangan, buah, dan sayur. Ikan berlemak seperti kembung, tongkol, dan sarden juga dianjurkan dalam pedoman umum kesehatan jantung karena kandungan lemak omega-3-nya. Tiga resep berikut menerjemahkan prinsip itu menjadi masakan sehari-hari.

### Prinsip Diet Rendah Lemak Jenuh

Lemak jenuh adalah pendorong utama kenaikan kolesterol LDL dari sisi makanan, sehingga target pertamanya adalah mengganti sumber lemak, bukan menghilangkan lemak sama sekali. Ganti mentega dan minyak berlebih dengan minyak nabati dalam jumlah wajar, pilih ayam tanpa kulit dan daging tanpa lemak terlihat, serta batasi santan kental, keju berlemak, dan makanan yang digoreng rendam. Serat larut membantu mengikat sebagian kolesterol di saluran cerna; sumbernya antara lain oat, kacang merah, lentil, apel, jeruk, dan sayur seperti wortel dan okra. Cara memasak yang dianjurkan adalah memanggang, mengukus, merebus, dan menumis cepat dengan sedikit minyak. Aktivitas fisik teratur dan berhenti merokok juga merupakan bagian dari pengelolaan kolesterol secara menyeluruh.

### Resep 1: Pepes Ikan Kembung Kemangi

Bahan untuk 2 porsi: 2 ekor ikan kembung, 1 ikat kemangi, 2 buah tomat, 5 butir bawang merah, 3 siung bawang putih, 4 buah cabai merah, 1 ruas kunyit, 1 batang serai, 2 lembar daun salam, setengah sendok teh garam, dan daun pisang untuk membungkus. Cara membuat: haluskan bawang, cabai, dan kunyit, lumuri ikan, lalu bungkus bersama kemangi, tomat, serai, dan daun salam. Kukus sekitar 25 menit hingga matang, lalu bakar sebentar di atas teflon agar aromanya keluar. Pepes matang tanpa minyak tambahan, sehingga lemaknya hampir seluruhnya berasal dari ikan itu sendiri. Perkiraan gizi per porsi: energi sekitar 300 kkal, protein sekitar 29 gram, lemak sekitar 17 gram, serat sekitar 2 gram. Nilai ini perkiraan dan bergantung pada ukuran ikan.

### Resep 2: Sup Kacang Merah Sayur

Bahan untuk 3 porsi: 200 gram kacang merah kering yang sudah direndam semalam atau kacang merah kaleng yang dibilas, 2 buah wortel, 100 gram buncis, 2 buah tomat, 1 buah bawang bombai kecil, 3 siung bawang putih, 1 sendok makan minyak zaitun atau minyak sayur, setengah sendok teh garam, merica, dan 1 liter air. Cara membuat: tumis bawang bombai dan bawang putih hingga harum, masukkan kacang merah dan air, rebus hingga kacang empuk. Tambahkan wortel, buncis, dan tomat, masak hingga sayur matang tetapi tidak lembek, lalu bumbui garam dan merica. Sup ini kaya serat larut dan protein nabati, cocok sebagai menu makan malam ringan atau pendamping nasi porsi kecil. Perkiraan gizi per porsi: energi sekitar 280 kkal, protein sekitar 13 gram, serat sekitar 11 gram, lemak sekitar 6 gram.

### Resep 3: Tumis Brokoli Jamur Tahu

Bahan untuk 2 porsi: 200 gram brokoli, 150 gram jamur tiram atau jamur kancing, 150 gram tahu putih, 3 siung bawang putih, 1 sendok makan minyak, 1 sendok makan kecap asin rendah natrium bila ada, setengah sendok teh minyak wijen, dan merica. Cara membuat: panggang tahu di teflon antilengket hingga permukaannya kecokelatan tanpa digoreng rendam. Tumis bawang putih, masukkan jamur hingga layu dan airnya menyusut, lalu masukkan brokoli dan sedikit air, masak sebentar agar tetap hijau dan renyah. Campurkan tahu, kecap, minyak wijen, dan merica, aduk rata, lalu angkat. Perkiraan gizi per porsi: energi sekitar 240 kkal, protein sekitar 15 gram, serat sekitar 6 gram, lemak sekitar 13 gram yang sebagian besar tidak jenuh.

### Tips Belanja dan Meal Prep

Susun daftar belanja di sekitar ikan segar, ayam tanpa kulit, tahu, tempe, kacang-kacangan kering, oat, sayur berwarna, dan buah. Kacang merah dan kacang hijau kering murah dan tahan lama; rendam dan rebus dalam jumlah besar di akhir pekan, lalu simpan per porsi di freezer untuk sup dan campuran nasi. Bumbui ikan dengan rempah dan jeruk sebelum dibekukan agar tinggal dikukus atau dipanggang. Baca label makanan kemasan dan perhatikan lemak jenuh serta lemak trans per sajian, bukan hanya total kalorinya. Ganti camilan gorengan dengan buah, kacang panggang tanpa garam berlebih, atau yogurt rendah lemak. Sebagai titik awal, Anda dapat memperkirakan kebutuhan energi dan zat gizi harian dengan kalkulator di situs ini, lalu menyesuaikannya dengan kondisi Anda. Bagi mahasiswa gizi dan kesehatan masyarakat yang sedang menyusun skripsi atau mengolah data penelitian, halaman Akar Tuntas di situs ini menjelaskan layanan pendampingan yang tersedia.

### Penutup

Menu rendah lemak jenuh tetap bisa lezat bila ikan, kacang-kacangan, dan sayur menjadi bintangnya. Artikel ini bersifat edukasi umum dan bukan pengganti konsultasi dengan dokter atau ahli gizi. Intervensi gizi untuk pasien dengan kolesterol tinggi perlu pendampingan tenaga kesehatan, terutama bila LDL sangat tinggi, ada riwayat penyakit jantung atau stroke, diabetes, atau Anda memakai obat penurun kolesterol. Pola makan adalah pendamping terapi, bukan pengganti obat yang diresepkan dokter.`,
        cat: 'Gizi Klinis', read: '7 menit baca', img: 'https://images.pexels.com/photos/14141800/pexels-photo-14141800.jpeg?auto=compress&cs=tinysrgb&w=1920',
    },
    {
        title: 'Diet Asam Urat: Makanan yang Dibatasi dan Contoh Resep Aman',
        excerpt: 'Asam urat tinggi berkaitan dengan purin, berat badan, dan minuman manis. Artikel ini merangkum makanan yang sebaiknya dibatasi serta tiga resep rumahan yang lebih aman untuk keseharian.',
        content: `Serangan asam urat yang membuat sendi jempol kaki bengkak dan nyeri sering datang setelah pesta makan daging dan seafood. Asam urat adalah hasil akhir pemecahan purin, zat yang terdapat alami di banyak makanan dan juga diproduksi tubuh. Bila kadarnya terlalu tinggi dan mengkristal di sendi, terjadilah serangan gout. Makanan bukan satu-satunya penyebab, karena faktor keturunan, fungsi ginjal, berat badan, dan obat tertentu juga berperan, tetapi pola makan yang tepat membantu mengurangi frekuensi serangan. Berikut makanan yang umumnya dibatasi dan contoh resep yang lebih aman.

### Prinsip Diet untuk Asam Urat

Pedoman umum menyarankan membatasi makanan sangat tinggi purin, terutama jeroan seperti hati, ginjal, dan otak, serta sebagian seafood seperti kerang, udang dalam jumlah besar, dan ikan teri. Daging merah dan daging olahan sebaiknya dibatasi porsi dan frekuensinya. Alkohol, terutama bir, dan minuman berpemanis fruktosa seperti soda dan jus kemasan juga dikaitkan dengan kenaikan asam urat, sehingga sebaiknya dihindari atau sangat dibatasi. Sebaliknya, sayur, buah, biji-bijian utuh, dan produk susu rendah lemak umumnya dianggap aman; penelitian modern menunjukkan sayur yang mengandung purin seperti bayam dan kembang kol tidak perlu ditakuti berlebihan. Menjaga berat badan sehat secara bertahap dan minum air cukup juga penting, sedangkan diet sangat rendah kalori atau puasa ekstrem justru dapat memicu serangan.

### Resep 1: Ayam Kukus Jahe Daun Bawang

Bahan untuk 2 porsi: 250 gram dada ayam tanpa kulit, 1 ruas jahe diiris korek api, 2 batang daun bawang, 3 siung bawang putih, 1 sendok makan kecap asin rendah natrium bila ada, setengah sendok teh minyak wijen, merica, dan perasan jeruk nipis. Cara membuat: lumuri ayam dengan bawang putih cincang, merica, dan jeruk nipis, diamkan 15 menit. Kukus ayam bersama jahe sekitar 20 menit hingga matang, lalu siram kecap dan minyak wijen, taburi daun bawang. Daging unggas tanpa kulit dalam porsi wajar umumnya lebih aman daripada jeroan dan daging merah berlemak. Perkiraan gizi per porsi: energi sekitar 240 kkal, protein sekitar 37 gram, lemak sekitar 8 gram. Nilai ini perkiraan.

### Resep 2: Sayur Asem Tempe dan Jagung

Bahan untuk 3 porsi: 150 gram tempe, 1 buah jagung manis, 100 gram labu siam, 100 gram kacang panjang, segenggam daun melinjo, 2 buah tomat, 4 butir bawang merah, 2 siung bawang putih, 3 buah cabai merah, 1 ruas lengkuas, 2 lembar daun salam, air asam jawa, setengah sendok teh garam, dan sedikit gula bila perlu. Cara membuat: rebus air bersama bumbu halus, lengkuas, dan daun salam. Masukkan jagung dan labu siam hingga setengah empuk, lalu tempe, kacang panjang, tomat, dan daun melinjo. Bumbui air asam dan garam, masak sebentar, lalu angkat. Kuah asam segar membuat menu tanpa daging tetap terasa lengkap. Perkiraan gizi per porsi: energi sekitar 220 kkal, protein sekitar 11 gram, serat sekitar 6 gram.

### Resep 3: Telur Balado Ringan dan Tumis Kangkung

Bahan untuk 2 porsi: 4 butir telur, 6 buah cabai merah, 5 butir bawang merah, 2 siung bawang putih, 1 buah tomat, 1 ikat kangkung, 1 sendok makan minyak, setengah sendok teh garam, dan sedikit gula. Cara membuat: rebus telur hingga matang, kupas, lalu panggang sebentar di teflon hingga permukaannya sedikit kecokelatan sebagai pengganti menggoreng. Haluskan cabai, bawang, dan tomat, tumis dengan minyak hingga matang dan harum, bumbui, lalu masukkan telur dan aduk hingga terbalut bumbu. Tumis kangkung terpisah dengan bawang putih dan sedikit garam, masak cepat dengan api besar. Telur termasuk sumber protein yang rendah purin sehingga sering menjadi andalan menu asam urat. Perkiraan gizi per porsi: energi sekitar 300 kkal, protein sekitar 16 gram, lemak sekitar 20 gram.

### Tips Belanja dan Meal Prep

Isi kulkas dengan protein yang lebih aman: telur, ayam tanpa kulit, tahu, tempe, dan susu atau yogurt rendah lemak. Jadikan jeroan, kerang, dan daging merah makanan sesekali dalam porsi kecil, bukan menu mingguan. Siapkan bumbu dasar merah dan bumbu dasar putih dalam wadah kecil di freezer agar memasak sayur dan lauk tetap cepat tanpa bumbu instan. Sediakan botol air minum yang mudah terlihat untuk membantu kecukupan cairan, dan ganti soda serta teh manis dengan air putih, infused water, atau teh tawar. Catat makanan yang terasa memicu serangan pada diri Anda, karena pemicu dapat berbeda antarorang. Sebagai titik awal, Anda dapat memperkirakan kebutuhan energi dan zat gizi harian dengan kalkulator di situs ini, lalu menyesuaikannya dengan kondisi Anda. Bagi mahasiswa gizi dan kesehatan masyarakat yang sedang menyusun skripsi atau mengolah data penelitian, halaman Akar Tuntas di situs ini menjelaskan layanan pendampingan yang tersedia.

### Penutup

Mengelola asam urat bukan berarti berhenti makan enak, melainkan memilih protein yang lebih aman, membatasi pemicu yang jelas, dan menjaga berat badan serta hidrasi. Artikel ini bersifat edukasi umum dan bukan pengganti konsultasi dengan dokter atau ahli gizi. Intervensi gizi untuk pasien asam urat atau gout perlu pendampingan tenaga kesehatan, terutama bila serangan sering berulang, ada benjolan tofus, batu ginjal, atau gangguan fungsi ginjal. Obat penurun asam urat yang diresepkan dokter tidak boleh dihentikan hanya karena pola makan sudah diperbaiki.`,
        cat: 'Gizi Klinis', read: '8 menit baca', img: 'https://images.pexels.com/photos/4729958/pexels-photo-4729958.jpeg?auto=compress&cs=tinysrgb&w=1600&loading=lazy',
    },
    {
        title: 'Menu Tinggi Protein untuk Defisit Kalori: Resep Praktis 30 Gram Protein',
        excerpt: 'Protein cukup membantu menjaga massa otot dan rasa kenyang saat defisit kalori. Tiga resep praktis berikut masing-masing menyediakan perkiraan 30 gram protein tanpa ribet.',
        content: `Saat menurunkan berat badan, tujuan sebenarnya adalah mengurangi lemak sambil mempertahankan massa otot. Protein berperan besar di sini: ia membantu rasa kenyang, membutuhkan energi lebih besar untuk dicerna dibanding lemak dan karbohidrat, dan menyediakan bahan baku untuk mempertahankan otot, apalagi bila dibarengi latihan beban. Tantangannya, banyak menu diet justru kekurangan protein karena porsinya dipotong habis. Artikel ini memberi tiga resep praktis yang masing-masing menyediakan perkiraan 30 gram protein dengan energi yang tetap terkendali, cocok untuk makan siang atau malam saat defisit kalori.

### Prinsip Protein saat Defisit Kalori

Defisit kalori berarti asupan energi sedikit di bawah kebutuhan, bukan makan sesedikit mungkin. Pedoman umum penurunan berat badan menyarankan defisit moderat agar penurunan berlangsung bertahap dan lebih mudah dipertahankan. Di dalam defisit itu, porsi protein justru dijaga atau dinaikkan proporsinya, dengan sumber yang relatif ramping: dada ayam tanpa kulit, ikan, telur, tahu, tempe, yogurt Yunani rendah lemak, dan susu rendah lemak. Sayur dalam porsi besar menambah volume makanan dan serat sehingga piring terasa penuh walau energinya moderat. Karbohidrat tidak perlu dihilangkan; pilih sumber berserat seperti nasi merah, kentang, ubi, dan oat dengan porsi yang disesuaikan. Latihan kekuatan beberapa kali seminggu membantu memberi sinyal pada tubuh untuk mempertahankan otot.

### Resep 1: Ayam Panggang Lada Hitam dan Brokoli

Bahan untuk 1 porsi besar: 130 gram dada ayam tanpa kulit, 150 gram brokoli, 100 gram kentang, 2 siung bawang putih, setengah sendok teh lada hitam kasar, setengah sendok teh garam, 1 sendok teh minyak, dan perasan jeruk nipis. Cara membuat: lumuri ayam dengan bawang putih, lada hitam, garam, dan jeruk nipis, diamkan 15 menit. Panggang ayam di teflon atau air fryer hingga matang dan kecokelatan, lalu istirahatkan beberapa menit sebelum diiris agar tetap juicy. Kukus atau rebus kentang, dan tumis brokoli sebentar dengan sedikit minyak dan bawang putih. Perkiraan gizi per porsi: energi sekitar 420 kkal, protein sekitar 42 gram, karbohidrat sekitar 30 gram, serat sekitar 6 gram. Nilai ini perkiraan dan berubah mengikuti ukuran bahan.

### Resep 2: Omelet Putih Telur Sayur dan Roti Gandum

Bahan untuk 1 porsi: 2 butir telur utuh, 3 putih telur, 50 gram bayam, 1 buah tomat, 50 gram jamur, 30 gram keju rendah lemak parut bila suka, 1 lembar roti gandum, garam, dan merica. Cara membuat: kocok telur dan putih telur dengan garam dan merica. Tumis jamur hingga airnya menyusut, masukkan bayam dan tomat hingga layu, lalu tuang kocokan telur dan masak dengan api kecil sambil diaduk perlahan hingga setengah matang, taburi keju, lipat, dan angkat. Sajikan dengan roti gandum panggang. Kombinasi telur utuh dan putih telur memberi protein tinggi dengan lemak yang tetap terkendali. Perkiraan gizi per porsi: energi sekitar 390 kkal, protein sekitar 34 gram, karbohidrat sekitar 22 gram, serat sekitar 4 gram.

### Resep 3: Bowl Tempe Tahu dan Yogurt Bumbu Kacang Ringan

Bahan untuk 1 porsi: 100 gram tempe, 100 gram tahu putih, 100 gram nasi merah matang, 100 gram wortel dan timun iris, 3 sendok makan yogurt Yunani rendah lemak tanpa gula, 1 sendok teh selai kacang, 1 sendok teh kecap asin, air jeruk nipis, dan cabai bubuk. Cara membuat: potong tempe dan tahu, panggang di teflon atau air fryer hingga kecokelatan. Campur yogurt, selai kacang, kecap, jeruk nipis, dan cabai bubuk menjadi saus kental; yogurt menggantikan sebagian santan atau mayones sehingga protein naik dan energi lebih terkendali. Susun nasi merah, tempe, tahu, dan sayur dalam mangkuk, lalu siram saus. Perkiraan gizi per porsi: energi sekitar 480 kkal, protein sekitar 32 gram, karbohidrat sekitar 45 gram, serat sekitar 8 gram.

### Tips Belanja dan Meal Prep

Beli protein dalam jumlah mingguan lalu bagi per porsi: dada ayam, telur, ikan, tahu, dan tempe adalah pilihan yang relatif terjangkau. Marinasi ayam dengan tiga bumbu berbeda, misalnya lada hitam, bumbu kuning, dan kecap bawang, supaya menu tidak membosankan. Rebus telur dan masak nasi merah atau kentang untuk dua sampai tiga hari, potong sayur keras, dan simpan saus yogurt dalam wadah tertutup di kulkas. Timbang bahan pada awalnya untuk melatih perkiraan porsi, setelah terbiasa Anda bisa memakai ukuran tangan: protein sebesar telapak tangan, karbohidrat sebesar kepalan, dan sayur sebanyak yang diinginkan. Sebagai titik awal, Anda dapat memperkirakan kebutuhan energi dan zat gizi harian dengan kalkulator di situs ini, lalu menyesuaikannya dengan kondisi Anda. Bagi mahasiswa gizi dan kesehatan masyarakat yang sedang menyusun skripsi atau mengolah data penelitian, halaman Akar Tuntas di situs ini menjelaskan layanan pendampingan yang tersedia.

### Penutup

Defisit kalori yang berhasil bukan yang paling ketat, melainkan yang bisa dijalani berbulan-bulan dengan protein cukup dan makanan yang tetap nikmat. Artikel ini bersifat edukasi umum dan bukan pengganti konsultasi dengan dokter atau ahli gizi. Bila Anda memiliki diabetes, hipertensi, gangguan ginjal, riwayat gangguan makan, atau sedang hamil dan menyusui, intervensi penurunan berat badan perlu pendampingan tenaga kesehatan sebelum mengubah pola makan secara berarti.`,
        cat: 'Diet & Metabolisme', read: '7 menit baca', img: 'https://images.pexels.com/photos/19870702/pexels-photo-19870702.jpeg?auto=compress&cs=tinysrgb&w=600&loading=lazy',
    },
    {
        title: 'Resep Menu Ibu Hamil Sehat: Zat Besi, Folat, dan Protein dalam Sehari',
        excerpt: 'Contoh menu sehari untuk ibu hamil yang mengejar zat besi, folat, dan protein dari makanan rumahan: bubur kacang hijau, ayam bayam, dan ikan sayur, lengkap dengan tips keamanan pangan.',
        content: `Selama kehamilan, kebutuhan beberapa zat gizi naik lebih besar daripada kebutuhan energi. Protein dibutuhkan untuk pertumbuhan janin dan plasenta, zat besi untuk membentuk sel darah merah ibu dan janin serta mencegah anemia, dan folat atau asam folat penting terutama pada awal kehamilan untuk pembentukan otak dan sumsum tulang belakang bayi. Kabar baiknya, ketiganya bisa dipenuhi dari makanan rumahan yang terjangkau: telur, ikan, ayam, daging tanpa lemak, tempe, tahu, kacang-kacangan, dan sayuran hijau. Artikel ini menyusun contoh menu sehari beserta resepnya, sebagai gambaran pola, bukan aturan kaku.

### Prinsip Gizi Ibu Hamil

Pedoman umum gizi kehamilan menekankan makan beragam dengan porsi yang naik bertahap, bukan makan dua kali lipat. Setiap hari usahakan ada makanan pokok, lauk hewani, lauk nabati, sayur, buah, dan sumber kalsium seperti susu atau yogurt yang sudah dipasteurisasi. Zat besi dari daging, ikan, dan telur diserap lebih baik daripada dari tumbuhan; penyerapan zat besi nabati dari bayam, kacang, dan tempe dapat dibantu vitamin C dari jeruk, tomat, atau jambu biji pada waktu makan yang sama. Sebaliknya, teh dan kopi kental yang diminum bersamaan dengan makanan dapat menghambat penyerapan zat besi, jadi beri jeda. Suplemen asam folat dan tablet tambah darah umumnya diberikan oleh tenaga kesehatan dan tetap perlu diminum sesuai anjuran, karena makanan saja sering belum mencukupi.

### Resep 1: Bubur Kacang Hijau dan Telur Rebus untuk Sarapan

Bahan untuk 2 porsi: 100 gram kacang hijau, 1 ruas jahe, 1 lembar daun pandan, 2 sendok makan gula merah atau gula pasir sesuai selera, 100 mililiter susu rendah lemak pasteurisasi sebagai pengganti santan kental, sejumput garam, dan 2 butir telur. Cara membuat: rendam kacang hijau beberapa jam atau semalam agar cepat empuk, rebus bersama jahe dan pandan hingga pecah dan lembut, masukkan gula dan garam, lalu tuang susu di akhir dan aduk tanpa mendidih lama. Sajikan hangat bersama telur rebus matang sempurna. Kacang hijau menyumbang folat dan protein nabati, telur menambah protein dan zat gizi penting lain. Perkiraan gizi per porsi: energi sekitar 350 kkal, protein sekitar 17 gram, serat sekitar 7 gram. Nilai ini perkiraan.

### Resep 2: Ayam Tumis Bayam dan Wortel untuk Makan Siang

Bahan untuk 2 porsi: 200 gram dada ayam tanpa kulit, 2 ikat bayam, 1 buah wortel, 3 siung bawang putih, 4 butir bawang merah, 1 sendok makan minyak, setengah sendok teh garam, merica, dan nasi secukupnya. Cara membuat: iris ayam tipis, tumis bawang hingga harum, masukkan ayam dan masak hingga berubah warna dan matang sempurna. Tambahkan wortel iris dan sedikit air, masak hingga empuk, lalu masukkan bayam terakhir dan aduk sebentar hingga layu. Bumbui garam dan merica, sajikan dengan nasi dan buah jeruk sebagai penutup untuk membantu penyerapan zat besi dari bayam. Perkiraan gizi per porsi lauk dan sayurnya: energi sekitar 300 kkal, protein sekitar 34 gram, serat sekitar 4 gram, belum termasuk nasi.

### Resep 3: Sup Ikan Kembung Tomat untuk Makan Malam

Bahan untuk 2 porsi: 2 ekor ikan kembung, 2 buah tomat, 100 gram kembang kol, 1 buah wortel, 3 siung bawang putih, 4 butir bawang merah, 1 ruas jahe, 1 batang serai, 2 lembar daun jeruk, garam secukupnya, air jeruk nipis, dan 700 mililiter air. Cara membuat: rebus air bersama bawang, jahe, serai, dan daun jeruk hingga harum. Masukkan wortel dan kembang kol, masak hingga setengah empuk, lalu masukkan ikan dan tomat dan masak hingga ikan matang sempurna. Bumbui garam dan akhiri dengan jeruk nipis. Ikan kembung memberi protein dan lemak omega-3 dengan harga terjangkau, dan termasuk ikan yang umumnya dianjurkan selama kehamilan dalam porsi wajar. Perkiraan gizi per porsi: energi sekitar 290 kkal, protein sekitar 29 gram, serat sekitar 3 gram.

### Keamanan Pangan dan Tips Meal Prep

Selama kehamilan, keamanan pangan sama pentingnya dengan kandungan gizi. Masak telur, daging, ayam, dan seafood hingga matang sempurna, hindari makanan mentah atau setengah matang, susu dan keju yang tidak dipasteurisasi, serta ikan tinggi merkuri seperti hiu dan todak. Cuci sayur dan buah hingga bersih, dan pisahkan bahan mentah dari makanan matang. Untuk meal prep, masak nasi dan lauk untuk dua hari, simpan dalam wadah tertutup di kulkas, dan panaskan hingga mengepul sebelum dimakan; makanan matang sebaiknya tidak disimpan terlalu lama. Siapkan camilan bergizi seperti buah, kacang rebus, yogurt pasteurisasi, dan susu agar ibu tidak melewatkan makan saat mual atau cepat kenyang. Sebagai titik awal, Anda dapat memperkirakan kebutuhan energi dan zat gizi harian dengan kalkulator di situs ini, lalu menyesuaikannya dengan kondisi Anda. Bagi mahasiswa gizi dan kesehatan masyarakat yang sedang menyusun skripsi atau mengolah data penelitian, halaman Akar Tuntas di situs ini menjelaskan layanan pendampingan yang tersedia.

### Penutup

Menu ibu hamil yang sehat pada dasarnya adalah pola makan seimbang dengan perhatian ekstra pada protein, zat besi, dan folat, ditambah suplemen sesuai anjuran tenaga kesehatan. Artikel ini bersifat edukasi umum dan bukan pengganti pemeriksaan kehamilan atau konsultasi dengan dokter kandungan, bidan, dan ahli gizi. Kehamilan berisiko, misalnya dengan anemia, diabetes, hipertensi, atau kenaikan berat badan yang tidak sesuai, memerlukan pendampingan tenaga kesehatan secara khusus, jadi tetap lakukan pemeriksaan kehamilan teratur dan sampaikan keluhan apa pun pada kunjungan Anda.`,
        cat: 'Ibu & Anak', read: '9 menit baca', img: 'https://images.pexels.com/photos/7485099/pexels-photo-7485099.jpeg?w=600',
    },
    {
        title: 'Pengukuran Antropometri untuk Penelitian: IMT, LILA, dan Lingkar Perut yang Benar',
        excerpt: 'IMT, LILA, dan lingkar perut tampak mudah diukur, tetapi kesalahan kecil pada posisi, alat, dan pencatatan bisa menggeser kesimpulan penelitian. Berikut prosedur baku, titik ukur, dan kendali mutunya.',
        content: `Dalam penelitian gizi, pengukuran antropometri sering dianggap bagian paling mudah: timbang berat badan, ukur tinggi badan, lingkar lengan, dan lingkar perut, lalu catat angkanya. Padahal, kualitas kesimpulan penelitian sangat ditentukan oleh ketepatan pengukuran sederhana ini. Kesalahan beberapa milimeter pada tinggi badan atau beberapa sentimeter pada lingkar perut dapat mengubah kategori status gizi responden, dan bila kesalahan itu terjadi secara sistematis, hasil analisis ikut bergeser. Artikel ini merangkum prosedur pengukuran Indeks Massa Tubuh (IMT), Lingkar Lengan Atas (LILA), dan lingkar perut yang benar untuk keperluan penelitian, termasuk persiapan alat, posisi responden, dan kendali mutu di lapangan.

### Persiapan Alat dan Responden

Gunakan alat yang terkalibrasi dan sama untuk semua responden: timbangan digital atau mekanik yang diletakkan di lantai datar dan keras, stadiometer atau microtoise untuk tinggi badan, serta pita ukur non-elastis (pita LILA atau pita antropometri) yang tidak melar. Periksa titik nol timbangan sebelum sesi pengukuran dan uji dengan beban yang diketahui beratnya bila tersedia. Responden diminta melepas alas kaki, topi, dan benda berat di kantong, serta memakai pakaian seringan mungkin; catat bila kondisi ideal ini tidak tercapai. Jelaskan prosedur secara singkat, minta persetujuan, dan jaga privasi terutama saat mengukur lingkar perut. Pengukuran sebaiknya dilakukan oleh petugas terlatih yang sama, atau bila melibatkan banyak enumerator, lakukan pelatihan dan uji kesesuaian antar-pengukur sebelum turun ke lapangan.

### Mengukur Berat dan Tinggi Badan untuk IMT

IMT dihitung dari berat badan dalam kilogram dibagi kuadrat tinggi badan dalam meter. Saat menimbang, responden berdiri tegak di tengah timbangan, pandangan lurus ke depan, tidak berpegangan, dan berat dicatat setelah angka stabil, umumnya dengan ketelitian 0,1 kilogram. Saat mengukur tinggi badan, tumit, betis, bokong, punggung, dan kepala belakang menempel pada bidang vertikal stadiometer, tumit rapat, dan kepala berada pada posisi Frankfurt, yaitu garis dari lubang telinga ke sudut mata sejajar lantai. Turunkan papan pengukur hingga menyentuh ubun-ubun dengan tekanan ringan, lalu baca hasilnya dengan ketelitian 0,1 sentimeter. Kesalahan yang sering terjadi adalah responden jinjit, lutut menekuk, kepala menunduk atau mendongak, dan rambut tebal yang tidak diratakan. Sebagai contoh perkiraan, selisih tinggi 1 sentimeter pada orang dewasa dapat menggeser nilai IMT sekitar 0,3 sampai 0,5 satuan, cukup untuk memindahkan responden yang berada di dekat batas kategori.

### Mengukur LILA dengan Benar

LILA diukur pada lengan yang tidak dominan, umumnya lengan kiri, kecuali protokol penelitian menentukan lain. Tentukan titik tengah lengan atas terlebih dahulu: minta responden menekuk siku 90 derajat, ukur jarak dari tonjolan bahu (akromion) ke ujung siku (olekranon), lalu tandai titik tengahnya. Setelah itu responden meluruskan lengan rileks di samping tubuh, dan pita dilingkarkan pada tanda titik tengah tersebut, tegak lurus terhadap sumbu lengan, menempel pada kulit tanpa menekan jaringan. Baca hasil pada ketelitian 0,1 sentimeter. Kesalahan umum adalah mengukur pada lengan yang masih menekuk, pita terlalu kencang atau terlalu longgar, dan titik ukur yang ditebak tanpa penandaan. Dalam praktik di Indonesia, LILA di bawah 23,5 sentimeter pada wanita usia subur dan ibu hamil umumnya dipakai sebagai penanda risiko Kurang Energi Kronis, tetapi peneliti tetap wajib menyebut rujukan batas yang dipakai dalam protokolnya.

### Mengukur Lingkar Perut

Lingkar perut menggambarkan lemak abdominal dan melengkapi informasi dari IMT. Titik ukur yang umum dipakai adalah pertengahan antara tepi bawah tulang rusuk terakhir dan puncak tulang panggul (krista iliaka), yang biasanya setinggi atau sedikit di atas pusar; sebagian protokol memakai setinggi pusar, jadi peneliti harus memilih satu definisi dan konsisten. Responden berdiri tegak, kaki rapat, perut rileks, dan pengukuran dibaca pada akhir hembusan napas normal, bukan saat menahan napas atau mengempiskan perut. Pita dilingkarkan horizontal, sejajar lantai, menempel tanpa menekan kulit, dan bila memungkinkan diukur langsung pada kulit atau di atas pakaian tipis dengan catatan. Batas yang sering dirujuk untuk populasi Asia adalah 90 sentimeter atau lebih pada laki-laki dan 80 sentimeter atau lebih pada perempuan sebagai penanda obesitas sentral, namun lagi-lagi rujukan yang dipakai harus ditulis eksplisit di metode penelitian.

### Pencatatan, Pengulangan, dan Kendali Mutu

Lakukan setiap pengukuran minimal dua kali. Bila selisih dua pengukuran melebihi batas toleransi yang ditetapkan protokol, misalnya lebih dari 0,5 sentimeter untuk lingkar atau 0,5 kilogram untuk berat, lakukan pengukuran ketiga dan gunakan rata-rata atau nilai tengah sesuai aturan yang sudah ditulis sebelum pengumpulan data. Catat angka apa adanya di formulir, termasuk satu angka di belakang koma, tanpa membulatkan di lapangan; pembulatan dan pengkategorian dilakukan saat pengolahan data. Periksa kembali data di hari yang sama untuk menangkap angka yang tidak masuk akal, seperti tinggi badan dewasa yang tercatat jauh di luar rentang wajar, selagi responden masih bisa diukur ulang. Dokumentasikan merek dan ketelitian alat, pelatihan enumerator, serta hasil uji reliabilitas antar-pengukur dalam laporan, karena bagian inilah yang dinilai penguji saat mempertahankan metode.

### Interpretasi dan Tautan Lanjutan

IMT, LILA, dan lingkar perut adalah indikator skrining, bukan vonis status gizi seseorang. IMT tidak membedakan massa otot dan massa lemak, LILA dipengaruhi kondisi lengan, dan lingkar perut sensitif terhadap titik ukur, sehingga interpretasi perlu mempertimbangkan usia, jenis kelamin, aktivitas fisik, dan konteks klinis responden. Untuk latihan menghitung IMT dan kebutuhan energi, Anda dapat memakai kalkulator di /kalkulator. Teknik penilaian asupan yang sering dipasangkan dengan antropometri dibahas pada /artikel/cara-melakukan-food-recall-24-jam-untuk-penelitian-gizi dan /artikel/cara-membuat-kuesioner-ffq-food-frequency-questionnaire-untuk-skripsi-gizi. Mahasiswa gizi dan kesehatan masyarakat yang membutuhkan pendampingan olah data dapat membaca layanan di /akar-tuntas. Artikel ini bersifat edukasi dan bukan alat diagnosis; penentuan status gizi individu untuk keperluan klinis perlu dilakukan tenaga kesehatan dengan pemeriksaan lengkap.`,
        cat: 'Riset & Akademik', read: '8 menit baca', img: 'https://images.pexels.com/photos/6461076/pexels-photo-6461076.jpeg?auto=compress&w=1260&h=750&dpr=1',
    },
    {
        title: 'Makanan untuk GERD dan Asam Lambung: yang Aman dan yang Memicu Kambuh',
        excerpt: 'GERD tidak punya satu daftar larangan yang sama untuk semua orang. Berikut makanan yang umumnya lebih aman, pemicu kambuh yang sering dilaporkan, dan kebiasaan makan yang membantu meredakan gejala.',
        content: `Rasa panas di dada, asam atau pahit di mulut, sendawa berulang, dan perut terasa penuh setelah makan adalah keluhan yang sering dikaitkan dengan GERD (gastroesophageal reflux disease) atau refluks asam lambung. Banyak orang lalu mencari daftar makanan yang dilarang selamanya, padahal respons terhadap makanan sangat individual: makanan yang memicu kambuh pada satu orang bisa saja aman bagi orang lain. Artikel ini merangkum makanan yang umumnya lebih mudah ditoleransi, pemicu yang paling sering dilaporkan, serta kebiasaan makan yang membantu, sebagai panduan edukasi untuk mengenali pola pemicu Anda sendiri, bukan sebagai aturan kaku.

### Memahami Refluks Secara Sederhana

Di antara kerongkongan dan lambung terdapat katup otot yang seharusnya menutup setelah makanan lewat. Pada GERD, asam lambung naik kembali ke kerongkongan lebih sering atau bertahan lebih lama, sehingga menimbulkan rasa terbakar dan tidak nyaman. Makanan dapat memperberat gejala melalui beberapa jalan: porsi besar dan makanan berlemak memperlambat pengosongan lambung, beberapa bahan dapat mengiritasi lapisan kerongkongan yang sudah sensitif, dan minuman berkarbonasi menambah gas serta tekanan di lambung. Karena mekanismenya beragam, strategi makan untuk GERD bukan hanya soal jenis makanan, melainkan juga porsi, waktu makan, dan posisi tubuh setelah makan. Catatan harian sederhana berisi makanan, jam makan, dan gejala yang muncul sering lebih berguna daripada menghafal daftar larangan dari internet.

### Makanan yang Umumnya Lebih Aman

Pola makan yang umumnya lebih ramah bagi lambung adalah makanan rendah sampai sedang lemak, tidak terlalu pedas dan asam, serta dimasak dengan cara yang ringan seperti direbus, dikukus, dipanggang, atau ditumis dengan sedikit minyak. Contohnya nasi, bubur, kentang, ubi, dan oat sebagai sumber karbohidrat; dada ayam tanpa kulit, ikan, telur rebus, tahu, dan tempe sebagai sumber protein; serta sayuran yang tidak terlalu asam seperti wortel, buncis, labu, brokoli, dan bayam dalam porsi wajar. Buah yang umumnya lebih ditoleransi antara lain pisang, pepaya, melon, semangka, dan pir, sedangkan buah yang sangat asam perlu dicoba hati-hati. Jahe dalam jumlah wajar sebagai bumbu atau minuman hangat sering terasa menenangkan bagi sebagian orang. Susu dan yogurt rendah lemak biasanya lebih aman daripada yang berlemak penuh, tetapi tetap perhatikan respons pribadi Anda.

### Makanan dan Minuman yang Sering Memicu Kambuh

Pemicu yang paling sering dilaporkan antara lain makanan berlemak dan gorengan, daging berlemak, santan kental, makanan sangat pedas, bawang mentah dalam jumlah banyak, tomat dan saus tomat, buah sitrus dan jusnya, cokelat, pepermin, kopi, teh kental, minuman berkarbonasi, dan alkohol. Perlu digarisbawahi, daftar ini adalah pemicu yang umum, bukan berarti semua orang harus menghindari semuanya selamanya. Cara yang lebih masuk akal adalah menguji satu per satu: bila gejala muncul berulang kali setelah makanan tertentu, kurangi atau hindari makanan itu untuk sementara, lalu coba lagi dalam porsi kecil saat gejala sudah tenang. Menghindari terlalu banyak kelompok makanan tanpa alasan dapat membuat asupan gizi tidak seimbang, terutama protein, serat, dan vitamin dari buah serta sayur. Makanan ultra-proses yang tinggi lemak dan garam juga layak dibatasi, sebagaimana dibahas pada /artikel/dampak-konsumsi-ultra-processed-food-upf-terhadap-mikrobioma-usus.

### Kebiasaan Makan yang Sama Pentingnya

Banyak kekambuhan sebenarnya dipicu cara makan, bukan makanannya. Makanlah dalam porsi lebih kecil tetapi lebih teratur, kunyah perlahan, dan berhenti sebelum terlalu kenyang. Beri jeda perkiraan dua sampai tiga jam antara makan terakhir dan waktu berbaring atau tidur, karena posisi rebah memudahkan asam naik. Bila gejala sering muncul malam hari, meninggikan kepala tempat tidur dapat membantu sebagian orang. Pakaian yang sangat ketat di perut, merokok, dan berat badan berlebih juga dapat memperberat refluks, sehingga pengelolaan berat badan secara bertahap sering menjadi bagian dari anjuran dokter. Untuk memperkirakan kebutuhan energi harian sebagai titik awal mengatur porsi, Anda dapat memakai /kalkulator, lalu menyesuaikannya dengan kondisi dan anjuran tenaga kesehatan.

### Contoh Susunan Makan Sehari

Sebagai gambaran perkiraan, sarapan bisa berupa bubur oat dengan pisang dan telur rebus. Makan siang dapat berisi nasi secukupnya, ayam panggang tanpa kulit, tumis buncis wortel, dan pepaya. Camilan sore misalnya yogurt rendah lemak atau pir. Makan malam sebaiknya lebih awal dan tidak terlalu besar, contohnya nasi porsi sedang, ikan kukus jahe, sup labu dan wortel, lalu berhenti makan setelah itu. Minuman utamanya air putih; bila ingin minuman hangat, pilih yang tidak terlalu asam dan tidak mengandung kafein tinggi. Susunan ini hanya contoh pola, bukan resep terapi, dan porsinya perlu disesuaikan dengan kebutuhan energi, aktivitas, serta penyakit penyerta seperti diabetes atau hipertensi.

### Kapan Harus ke Dokter

Artikel ini bersifat edukasi umum dan bukan pengganti diagnosis maupun pengobatan. GERD tidak dapat dipastikan hanya dari daftar gejala, karena nyeri dada juga bisa berasal dari jantung dan kondisi lain yang serius. Segera cari pertolongan medis bila ada nyeri dada yang menjalar, sesak napas, muntah darah, buang air besar hitam, sulit menelan, muntah berulang, atau berat badan turun tanpa sebab yang jelas. Bila gejala asam lambung muncul berulang, mengganggu tidur dan aktivitas, atau tidak membaik dengan perubahan pola makan dan obat yang dianjurkan, periksakan diri ke dokter untuk evaluasi dan terapi yang tepat. Dengan mengenali pemicu pribadi dan memperbaiki kebiasaan makan, sebagian besar orang dapat mengurangi kekambuhan tanpa harus hidup dengan daftar larangan yang menakutkan.`,
        cat: 'Gizi Klinik', read: '8 menit baca', img: 'https://images.pexels.com/photos/7655884/pexels-photo-7655884.jpeg?auto=compress&cs=tinysrgb&w=1600',
    },
    {
        title: 'Makanan Sebelum dan Sesudah Olahraga: Panduan Protein dan Karbohidrat',
        excerpt: 'Apa yang dimakan sebelum dan sesudah latihan menentukan energi, performa, dan pemulihan. Berikut panduan waktu, porsi perkiraan karbohidrat dan protein, serta contoh menu praktisnya.',
        content: `Banyak orang rajin berolahraga tetapi bingung soal makan: harus makan sebelum latihan atau perut kosong, perlu protein segera setelah latihan atau boleh menunggu, dan seberapa banyak karbohidrat yang cukup. Jawabannya bergantung pada jenis, intensitas, dan durasi latihan, serta tujuan Anda, apakah menjaga kebugaran, menurunkan berat badan, atau menambah massa otot. Kabar baiknya, prinsip dasarnya sederhana dan tidak memerlukan suplemen mahal. Artikel ini merangkum panduan makanan sebelum dan sesudah olahraga, dengan penekanan pada karbohidrat sebagai bahan bakar dan protein sebagai bahan pemulihan, lengkap dengan contoh menu dari bahan yang mudah didapat.

### Prinsip Dasar: Bahan Bakar dan Bahan Bangunan

Karbohidrat adalah sumber energi utama untuk latihan berintensitas sedang sampai tinggi, karena disimpan sebagai glikogen di otot dan hati. Bila simpanan glikogen rendah, latihan terasa lebih berat dan performa menurun lebih cepat. Protein menyediakan asam amino untuk memperbaiki dan membangun jaringan otot yang rusak selama latihan, terutama latihan beban. Lemak dan serat memperlambat pengosongan lambung, sehingga makanan tinggi lemak dan serat sebaiknya tidak dimakan dalam porsi besar tepat sebelum latihan agar tidak menimbulkan rasa begah, mual, atau kram perut. Cairan juga bagian dari strategi: datang ke sesi latihan dalam keadaan cukup terhidrasi dan minum selama serta sesudah latihan, terutama bila berkeringat banyak atau cuaca panas.

### Makanan Sebelum Olahraga

Waktu makan menentukan pilihan menunya. Bila Anda makan perkiraan dua sampai tiga jam sebelum latihan, pilihlah makanan lengkap yang seimbang: sumber karbohidrat seperti nasi, roti, kentang, atau pasta; protein secukupnya seperti ayam, telur, ikan, tahu, atau tempe; serta sayur dalam porsi wajar. Contohnya nasi dengan ayam panggang dan tumis sayur, atau roti gandum isi telur dan selada. Bila waktu yang tersedia hanya perkiraan tiga puluh sampai enam puluh menit, pilih camilan kecil yang didominasi karbohidrat mudah cerna dan rendah lemak, misalnya pisang, roti tawar dengan selai, kurma, atau biskuit gandum dengan susu rendah lemak. Latihan pagi dengan perut kosong dapat ditoleransi sebagian orang untuk sesi ringan dan singkat, tetapi untuk latihan berat atau lama, camilan karbohidrat kecil umumnya membantu menjaga tenaga dan mengurangi pusing.

### Makanan Sesudah Olahraga

Setelah latihan, tubuh perlu mengisi kembali glikogen dan memulai perbaikan otot. Makanan sesudah latihan idealnya mengandung kombinasi karbohidrat dan protein, dimakan dalam rentang perkiraan satu sampai dua jam setelah selesai, atau lebih cepat bila latihan berikutnya berdekatan, misalnya latihan dua kali sehari. Sebagai perkiraan praktis, banyak panduan menyarankan sekitar 20 sampai 40 gram protein pada makan utama setelah latihan beban, disesuaikan dengan ukuran tubuh dan total kebutuhan protein harian, bukan angka mutlak untuk semua orang. Contoh menunya antara lain nasi dengan ikan atau ayam dan sayur, telur dadar dengan roti gandum dan susu, atau nasi merah dengan tempe, tahu, dan sayur bening. Total protein sepanjang hari jauh lebih penting daripada mengejar jendela waktu yang sangat sempit, sebagaimana dijelaskan pada /artikel/berapa-kebutuhan-protein-harian-anda-panduan-per-berat-badan.

### Menyesuaikan dengan Jenis dan Tujuan Latihan

Untuk olahraga daya tahan seperti lari, bersepeda, atau berenang dalam durasi lama, kebutuhan karbohidrat sebelum, selama, dan sesudah latihan lebih besar; pada sesi yang berlangsung lebih dari perkiraan satu jam dengan intensitas tinggi, minuman atau camilan karbohidrat selama latihan dapat membantu. Untuk latihan beban dengan tujuan menambah massa otot, pastikan total energi dan protein harian tercukupi, karena makan sesudah latihan saja tidak cukup bila asupan seharian kurang. Untuk tujuan menurunkan berat badan, makanan sebelum dan sesudah latihan tetap diperlukan, tetapi porsinya dihitung di dalam total kebutuhan energi harian agar defisit tetap terjaga; contoh menu tinggi protein yang mengenyangkan dapat dilihat pada /artikel/menu-tinggi-protein-untuk-defisit-kalori-resep-praktis-30-gram-protein. Anda dapat memperkirakan kebutuhan energi dan zat gizi harian sebagai titik awal melalui /kalkulator.

### Hidrasi dan Kesalahan yang Sering Terjadi

Minumlah air secara berkala sebelum, selama, dan sesudah latihan. Tanda sederhana kecukupan cairan adalah urine berwarna kuning muda dan tidak merasa sangat haus. Minuman olahraga yang mengandung elektrolit dan karbohidrat lebih bermanfaat untuk latihan lama dan berkeringat sangat banyak; untuk latihan ringan di bawah satu jam, air putih umumnya sudah cukup. Kesalahan yang sering terjadi antara lain makan besar berlemak tepat sebelum latihan, melewatkan makan sesudah latihan berat lalu makan berlebihan di malam hari, mengandalkan minuman manis sebagai satu-satunya sumber energi, dan menganggap suplemen protein wajib padahal kebutuhan bisa dipenuhi dari makanan. Suplemen dapat menjadi pilihan praktis bila sulit makan, tetapi sifatnya pelengkap, bukan pengganti pola makan seimbang.

### Penutup

Makanan sebelum olahraga menyiapkan bahan bakar, makanan sesudah olahraga mengisi ulang simpanan energi dan menyediakan protein untuk pemulihan. Atur waktu dan porsi sesuai jarak makan dengan jadwal latihan, pilih karbohidrat mudah cerna menjelang latihan, lalu makan lengkap berisi karbohidrat dan protein setelahnya, sambil menjaga hidrasi sepanjang hari. Artikel ini bersifat edukasi umum dan bukan pengganti konsultasi dengan dokter atau ahli gizi. Bila Anda memiliki diabetes, penyakit ginjal, gangguan jantung, atau kondisi medis lain, serta bila Anda atlet dengan target kompetisi, susunan makan dan latihan sebaiknya dirancang bersama tenaga kesehatan dan pelatih yang memahami kondisi Anda.`,
        cat: 'Nutrisi Harian', read: '8 menit baca', img: 'https://images.pexels.com/photos/5327554/pexels-photo-5327554.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    },
    {
        title: 'Meal Prep Diet Seminggu dengan Budget Hemat: Menu dan Daftar Belanja',
        excerpt: 'Meal prep membuat diet lebih konsisten dan dompet lebih aman. Berikut strategi belanja hemat, contoh menu seminggu, daftar belanja, dan cara menyimpan makanan agar tetap aman.',
        content: `Diet sering gagal bukan karena kurang niat, melainkan karena setiap hari harus memutuskan makan apa, belanja apa, dan memasak apa, sementara waktu dan uang terbatas. Meal prep, yaitu menyiapkan bahan atau makanan untuk beberapa hari sekaligus, memotong keputusan berulang itu. Dengan menu yang direncanakan, belanja menjadi terarah, bahan tidak terbuang, dan godaan jajan di luar lebih mudah dikendalikan. Artikel ini menyusun strategi meal prep diet seminggu dengan budget hemat: prinsip memilih bahan, contoh menu, daftar belanja, jadwal memasak, dan cara menyimpan makanan dengan aman.

### Prinsip Hemat: Bahan Murah yang Bergizi

Kunci hemat adalah memilih bahan pokok yang murah, awet, dan serbaguna. Sumber protein yang relatif terjangkau antara lain telur, tempe, tahu, ikan kembung atau tongkol, ayam utuh yang dipotong sendiri, serta kacang-kacangan kering. Sumber karbohidrat hemat meliputi beras, kentang, ubi, singkong, dan oat dalam kemasan besar. Sayuran pilih yang sedang musim dan tahan simpan, seperti wortel, kol, buncis, labu siam, kangkung, dan bayam, sedangkan buah pilih yang lokal dan musiman seperti pisang, pepaya, jeruk, dan jambu biji. Bumbu dasar bawang merah, bawang putih, cabai, kunyit, jahe, lengkuas, dan daun salam membuat bahan sederhana terasa beragam tanpa perlu saus kemasan mahal. Membeli dalam jumlah mingguan di pasar tradisional, membandingkan harga antar-lapak, dan memasak sendiri hampir selalu lebih hemat daripada membeli lauk jadi setiap hari, sebagai perkiraan umum.

### Contoh Menu Seminggu

Menu berikut adalah contoh pola untuk satu orang dewasa dengan tiga kali makan dan satu camilan, yang porsinya disesuaikan dengan kebutuhan energi masing-masing. Senin: nasi, ayam bumbu kuning, tumis buncis wortel, dan pisang. Selasa: nasi, tempe orek tidak terlalu manis, sayur bening bayam jagung, dan telur rebus. Rabu: kentang rebus atau nasi, ikan kembung panggang, lalapan kol dan timun, sambal tomat matang. Kamis: nasi, tahu dan tempe bacem ringan, tumis kangkung, dan pepaya. Jumat: nasi, sup ayam wortel kentang, dan jeruk. Sabtu: ubi rebus dan telur dadar sayur untuk sarapan, nasi dengan tongkol suwir cabai hijau dan tumis labu siam untuk makan utama. Minggu: gunakan sisa bahan menjadi nasi goreng sayur dengan telur dan tempe, serta sup kacang merah. Sarapan dapat dirotasi antara bubur oat pisang, roti gandum telur, dan ubi atau singkong rebus dengan telur. Pola piringnya mengikuti panduan pada /artikel/panduan-menyusun-menu-isi-piringku-porsi-tepat-tanpa-timbangan.

### Daftar Belanja Mingguan

Sebagai perkiraan untuk satu orang selama seminggu, daftar belanja intinya dapat berupa beras sekitar dua sampai tiga kilogram, telur satu papan isi sepuluh sampai lima belas butir, tempe dan tahu masing-masing beberapa papan atau bungkus, ayam utuh satu ekor, ikan kembung atau tongkol sekitar setengah sampai satu kilogram, serta kacang merah atau kacang hijau kering secukupnya. Sayuran meliputi wortel, buncis, kol, labu siam, kangkung, bayam, jagung, kentang, ubi, tomat, dan timun. Buah meliputi pisang satu sisir, pepaya, dan jeruk atau jambu biji. Bahan pendukungnya bawang merah, bawang putih, cabai, kunyit, jahe, lengkuas, daun salam, garam, merica, kecap secukupnya, dan minyak goreng yang dipakai hemat. Jumlah ini perkiraan dan perlu disesuaikan dengan jumlah anggota keluarga, selera, dan stok yang masih ada di rumah; memeriksa stok sebelum belanja adalah cara paling sederhana mencegah pembelian ganda dan bahan terbuang.

### Jadwal Prep dan Cara Menyimpan

Sisihkan perkiraan satu sampai dua jam di akhir pekan untuk prep utama: cuci dan potong sayuran keras, marinasi ayam dan ikan lalu bagi per porsi, rebus telur, masak nasi atau kentang untuk dua sampai tiga hari, dan buat bumbu dasar halus yang disimpan di kulkas. Di pertengahan minggu, lakukan prep singkat untuk sayuran daun dan lauk yang cepat basi. Makanan matang yang disimpan di kulkas umumnya sebaiknya dikonsumsi dalam perkiraan tiga sampai empat hari, sedangkan lauk mentah berbumbu dapat dibekukan per porsi dan dicairkan di kulkas sebelum dimasak. Simpan dalam wadah tertutup rapat, beri label tanggal, dinginkan makanan matang dengan cepat sebelum masuk kulkas, dan panaskan hingga mengepul saat akan dimakan. Sayuran daun seperti bayam dan kangkung lebih baik dimasak segar daripada disimpan matang berhari-hari, baik dari segi rasa maupun keamanan pangan.

### Menjaga Diet Tetap Berjalan

Meal prep membantu diet karena porsi sudah ditentukan sejak awal. Gunakan wadah dengan ukuran yang sesuai kebutuhan, isi separuh dengan sayur, seperempat protein, dan seperempat karbohidrat sebagai gambaran awal, lalu sesuaikan. Bila tujuan Anda menurunkan berat badan, total energi harian tetap perlu sedikit di bawah kebutuhan; cara memperkirakannya dibahas pada /artikel/cara-menghitung-defisit-kalori-yang-aman-untuk-turun-berat-badan dan dapat dihitung sebagai titik awal di /kalkulator. Siapkan juga camilan terencana seperti buah, telur rebus, atau kacang rebus agar tidak jajan impulsif. Variasikan bumbu setiap minggu, misalnya bumbu kuning, balado ringan, semur ringan, dan tumis bawang, supaya menu hemat tidak terasa membosankan. Bila satu hari meleset dari rencana, kembali saja ke menu berikutnya tanpa perlu menghukum diri dengan melewatkan makan.

### Penutup

Meal prep seminggu dengan budget hemat bertumpu pada bahan lokal yang murah dan bergizi, menu yang direncanakan, belanja yang terarah, serta penyimpanan yang aman. Mulailah dari versi sederhana, misalnya menyiapkan lauk dan sayur untuk tiga hari, lalu perluas menjadi seminggu setelah terbiasa. Artikel ini bersifat edukasi umum dan bukan pengganti konsultasi dengan dokter atau ahli gizi. Bila Anda memiliki diabetes, hipertensi, penyakit ginjal, alergi makanan, atau sedang hamil dan menyusui, susunan menu dan porsi perlu disesuaikan dengan anjuran tenaga kesehatan yang menangani Anda.`,
        cat: 'Perencanaan Makan', read: '8 menit baca', img: 'https://images.pexels.com/photos/30635703/pexels-photo-30635703.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1280',
    },
    {
        title: 'Cara Membaca Label Informasi Nilai Gizi: AKG, Gula, dan Natrium',
        excerpt: 'Label informasi nilai gizi sering dibaca sekilas, padahal takaran saji, persen AKG, gula, dan natrium menentukan apakah produk benar-benar sehat. Berikut cara membacanya langkah demi langkah.',
        content: `Di rak supermarket, kemasan makanan berlomba menampilkan klaim seperti rendah lemak, tinggi serat, atau tanpa gula tambahan. Klaim di bagian depan kemasan adalah bahasa pemasaran, sedangkan kebenaran kandungan produk tertulis di tabel Informasi Nilai Gizi di bagian belakang. Membaca tabel ini sebenarnya tidak sulit bila tahu urutannya: mulai dari takaran saji, lalu energi, kemudian persen Angka Kecukupan Gizi atau AKG, dan terakhir zat yang perlu dibatasi seperti gula, natrium, dan lemak jenuh. Artikel ini menjelaskan cara membaca label langkah demi langkah agar Anda dapat membandingkan produk dengan adil dan memilih yang benar-benar lebih sehat.

### Langkah Pertama: Takaran Saji dan Jumlah Sajian

Kesalahan paling umum adalah membaca angka kalori tanpa melihat takaran sajinya. Takaran saji adalah jumlah produk yang menjadi dasar perhitungan tabel, misalnya 30 gram atau satu gelas, dan di bawahnya tertulis jumlah sajian per kemasan. Bila satu kemasan berisi empat sajian dan Anda menghabiskan seluruhnya, semua angka di tabel harus dikalikan empat, termasuk kalori, gula, dan natrium. Produsen kadang membuat takaran saji sangat kecil sehingga angka gula dan lemak tampak rendah. Karena itu, biasakan menghitung kandungan untuk jumlah yang benar-benar akan Anda makan, bukan hanya per sajian. Untuk membandingkan dua produk sejenis, samakan dulu basisnya, misalnya per 100 gram atau per porsi yang sama, agar perbandingan tidak menyesatkan.

### Memahami Persen AKG

Persen AKG menunjukkan kontribusi satu sajian terhadap kebutuhan gizi harian rata-rata, yang pada label Indonesia umumnya dihitung berdasarkan kebutuhan energi 2.150 kkal per hari. Artinya, bila persen AKG lemak total tertulis 20 persen, satu sajian produk itu menyumbang seperlima jatah lemak harian orang dewasa rata-rata. Sebagai perkiraan praktis yang sering dipakai dalam edukasi label, nilai sekitar 5 persen AKG atau kurang dianggap rendah untuk zat tersebut, sedangkan sekitar 20 persen AKG atau lebih dianggap tinggi. Gunakan patokan ini dua arah: untuk zat yang perlu dibatasi seperti lemak jenuh, gula, dan natrium, pilih persen yang rendah; untuk zat yang dianjurkan seperti serat, protein, kalsium, dan zat besi, persen yang lebih tinggi umumnya lebih baik. Ingat, kebutuhan tiap orang berbeda menurut usia, jenis kelamin, dan aktivitas, jadi persen AKG adalah pembanding umum, bukan target pribadi yang persis.

### Membaca Gula dengan Benar

Pada tabel, gula biasanya tertulis sebagai gula total dalam gram. Satu sendok teh gula pasir beratnya perkiraan empat gram, sehingga produk dengan gula 20 gram per sajian setara kira-kira lima sendok teh gula, angka yang sering mengejutkan pada minuman kemasan, yogurt berperisa, sereal sarapan, dan saus. Perhatikan juga daftar komposisi: gula dapat muncul dengan nama lain seperti sukrosa, glukosa, fruktosa, sirup jagung, madu, gula merah, dan konsentrat jus buah. Klaim tanpa gula tambahan tidak selalu berarti rendah gula, karena bahan alaminya sendiri bisa mengandung gula cukup tinggi. Pedoman umum menyarankan membatasi gula tambahan dalam sehari; cara praktisnya adalah membandingkan produk sejenis dan memilih yang gram gulanya lebih rendah, serta mengurangi frekuensi minuman manis kemasan.

### Membaca Natrium dan Menghubungkannya dengan Garam

Natrium adalah komponen garam dapur yang berkaitan dengan tekanan darah. Pada label, natrium tertulis dalam miligram, dan sebagai perkiraan, kandungan garam dapat dihitung dengan mengalikan natrium sekitar dua setengah kali; misalnya natrium 400 miligram setara kira-kira satu gram garam. Angka natrium tinggi sering tersembunyi pada mie instan, kerupuk, sosis dan daging olahan, kecap dan saus, makanan kaleng, serta camilan gurih. Banyak orang mengira sumber garam utamanya adalah garam yang ditambahkan saat memasak, padahal makanan kemasan dan makanan siap saji dapat menyumbang porsi besar tanpa terasa sangat asin. Bila Anda sedang mengelola hipertensi, membandingkan natrium antar-produk dan memilih yang lebih rendah adalah langkah konkret; contoh penerapannya dalam menu dibahas pada /artikel/menu-diet-hipertensi-ala-dash-panduan-praktis-rendah-garam.

### Daftar Komposisi dan Klaim di Kemasan

Daftar komposisi disusun dari bahan terbanyak ke paling sedikit, sehingga tiga bahan pertama memberi gambaran besar isi produk. Bila gula, tepung terigu, atau minyak berada di urutan awal pada produk yang diklaim sehat, pertimbangkan kembali. Perhatikan juga lemak jenuh dan lemak trans, serta panjang daftar bahan tambahan; produk dengan komposisi panjang dan banyak bahan yang tidak dikenal umumnya termasuk makanan ultra-proses, yang dampaknya dibahas pada /artikel/dampak-konsumsi-ultra-processed-food-upf-terhadap-mikrobioma-usus. Klaim seperti rendah lemak perlu dicek silang, karena produk rendah lemak kadang mengganti lemak dengan gula agar tetap enak. Sebaliknya, klaim tinggi serat atau sumber protein dapat diverifikasi dari gram serat dan protein pada tabel. Untuk memperkirakan kebutuhan energi harian Anda sebagai konteks membaca label, gunakan /kalkulator.

### Penutup

Membaca label informasi nilai gizi adalah keterampilan kecil dengan dampak besar: periksa takaran saji dan jumlah sajian, gunakan persen AKG sebagai pembanding, lalu nilai gula, natrium, dan lemak jenuh sebelum percaya pada klaim di depan kemasan. Dengan kebiasaan ini, memilih produk yang lebih sehat menjadi keputusan berdasarkan angka, bukan slogan. Artikel ini bersifat edukasi umum dan bukan pengganti konsultasi dengan dokter atau ahli gizi. Bila Anda memiliki diabetes, hipertensi, penyakit ginjal, atau kondisi lain yang memerlukan pembatasan gula, natrium, atau zat gizi tertentu, target harian Anda sebaiknya ditentukan bersama tenaga kesehatan.`,
        cat: 'Nutrisi Harian', read: '7 menit baca', img: 'https://images.pexels.com/photos/6097883/pexels-photo-6097883.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    },
    {
        title: 'Berapa Kalori Kopi Susu Gula Aren? Rincian dan Cara Membuatnya Lebih Ringan',
        excerpt: 'Kopi susu gula aren segelas bisa menyumbang kalori setara camilan besar. Berikut rincian perkiraan kalorinya, sumber gulanya, dan cara memesan versi yang lebih ringan tanpa kehilangan rasa.',
        content: `Kopi susu gula aren adalah salah satu minuman kekinian paling populer di Indonesia, dan juga salah satu yang kalorinya paling sering diremehkan. Karena bentuknya cair, banyak orang menganggapnya sekadar minuman pendamping, padahal segelas kopi susu manis dengan susu full cream dan sirup gula aren dapat menyumbang energi yang setara dengan camilan padat. Artikel ini merinci perkiraan kalori kopi susu gula aren, dari mana saja kalori itu berasal, dan bagaimana cara memesan atau membuatnya di rumah dalam versi yang lebih ringan. Semua angka di bawah adalah perkiraan umum karena resep tiap kedai berbeda.

### Rincian Perkiraan Kalori per Gelas

Untuk gelas ukuran reguler sekitar 350 sampai 400 mililiter, kopi susu gula aren umumnya diperkirakan mengandung sekitar 250 sampai 400 kkal, tergantung takaran sirup, jenis susu, dan ada tidaknya krimer tambahan. Komponen terbesarnya bukan kopinya, melainkan gula aren cair dan susu. Sirup gula aren yang dituang bebas bisa mencapai beberapa sendok makan, dan setiap sendok makan gula menyumbang perkiraan 50 sampai 60 kkal. Susu full cream menambah lemak dan kalori, sedangkan krimer nabati atau susu kental manis yang kadang ditambahkan membuat angkanya naik lebih jauh. Sebagai pembanding, kopi hitam tanpa gula kalorinya mendekati nol, dan kopi susu tanpa gula dengan susu rendah lemak umumnya jauh lebih ringan. Untuk melihat seberapa besar sumbangan segelas kopi terhadap kebutuhan energi harian Anda, hitung dulu kebutuhan Anda di /kalkulator.

### Kenapa Gula Cair Lebih Mudah Berlebihan

Kalori dari minuman manis cenderung tidak memberi rasa kenyang sebesar makanan padat dengan kalori yang sama, sehingga total asupan harian mudah bertambah tanpa terasa. Gula cair juga diserap lebih cepat, yang pada sebagian orang memicu rasa lapar kembali tidak lama setelah minum. Bila kebiasaan ini terjadi setiap hari, tambahan beberapa ratus kkal per hari dapat menghambat penurunan berat badan, bahkan bila makanan utama sudah diatur. Prinsip defisit yang aman dibahas pada /artikel/cara-menghitung-defisit-kalori-yang-aman-untuk-turun-berat-badan. Membaca kandungan gula pada minuman kemasan juga bisa dilatih dengan panduan /artikel/cara-membaca-label-informasi-nilai-gizi-akg-gula-dan-natrium.

### Cara Memesan Versi Lebih Ringan

Beberapa penyesuaian sederhana dapat memangkas kalori cukup besar tanpa menghilangkan kenikmatan. Pertama, minta level gula seperempat atau setengah dari takaran biasa; lidah biasanya beradaptasi dalam beberapa hari. Kedua, pilih susu rendah lemak atau susu segar tanpa krimer tambahan, dan hindari tambahan susu kental manis. Ketiga, pilih ukuran gelas terkecil dan jadikan kopi manis sebagai selingan beberapa kali seminggu, bukan kewajiban harian. Keempat, bila ingin rasa manis tetap terasa, minta es lebih sedikit agar minuman tidak cepat encer dan Anda tidak tergoda menambah sirup. Di rumah, Anda bisa membuat versi sendiri dengan kopi tubruk atau espresso, susu rendah lemak, dan gula aren yang ditakar satu sendok teh sampai satu sendok makan, sehingga takarannya terkendali.

### Kafein dan Waktu Minum

Selain kalori, perhatikan kafeinnya. Segelas kopi susu umumnya mengandung kafein yang cukup untuk mengganggu tidur bila diminum sore atau malam hari pada orang yang sensitif. Tidur yang kurang dapat memengaruhi nafsu makan keesokan harinya. Bila Anda hamil, menyusui, memiliki gangguan lambung, kecemasan, atau sedang mengonsumsi obat tertentu, batas kafein yang aman perlu dibicarakan dengan tenaga kesehatan. Untuk lambung yang sensitif, makanan dan minuman pemicu dibahas pada /artikel/makanan-untuk-gerd-dan-asam-lambung-yang-aman-dan-yang-memicu-kambuh.

### Penutup

Kopi susu gula aren tidak harus dilarang, tetapi perlu dihitung sebagai bagian dari asupan harian, bukan dianggap nol kalori. Dengan mengurangi level gula, memilih susu yang lebih ringan, dan mengatur frekuensinya, Anda tetap bisa menikmatinya sambil menjaga target berat badan. Artikel ini bersifat edukasi umum dan bukan pengganti konsultasi dengan dokter atau ahli gizi. Bila Anda memiliki diabetes atau kondisi yang memerlukan pembatasan gula, takaran gula yang aman sebaiknya ditentukan bersama tenaga kesehatan yang menangani Anda.`,
        cat: 'Nutrisi Harian', read: '6 menit baca', img: 'https://images.pexels.com/photos/27548785/pexels-photo-27548785/free-photo-of-cafeina-cafe-bebidas-beber.jpeg?auto=compress&cs=tinysrgb&w=1200&loading=lazy',
    },
    {
        title: 'Diet untuk PCOS: Pola Makan yang Membantu Mengelola Gejala',
        excerpt: 'PCOS berkaitan erat dengan resistensi insulin, sehingga pola makan berperan besar dalam pengelolaannya. Berikut prinsip diet PCOS, makanan yang dianjurkan dan dibatasi, serta contoh menu sehari.',
        content: `Sindrom ovarium polikistik atau PCOS adalah gangguan hormonal yang cukup sering dialami perempuan usia reproduksi, dengan gejala seperti haid tidak teratur, jerawat, pertumbuhan rambut berlebih, dan kesulitan menurunkan berat badan. Pada banyak penderita, PCOS berkaitan dengan resistensi insulin, yaitu kondisi ketika tubuh membutuhkan insulin lebih banyak untuk mengendalikan gula darah. Karena kaitan inilah pola makan menjadi salah satu pilar pengelolaan PCOS, berdampingan dengan aktivitas fisik, tidur yang cukup, dan pengobatan dari dokter bila diperlukan. Artikel ini membahas prinsip diet PCOS secara umum sebagai edukasi, bukan sebagai pengganti penanganan medis.

### Prinsip Utama: Kendalikan Lonjakan Gula Darah

Tujuan utama pola makan PCOS adalah menjaga gula darah dan insulin tetap stabil. Caranya adalah memilih karbohidrat berserat tinggi dengan indeks glikemik lebih rendah, selalu memasangkan karbohidrat dengan protein dan lemak sehat, serta membatasi gula tambahan dan makanan ultra-proses. Contoh karbohidrat yang lebih bersahabat antara lain nasi merah, oat, kentang dengan kulit, ubi, jagung, dan roti gandum utuh, dengan porsi yang disesuaikan kebutuhan energi. Perbandingan nasi putih dan nasi merah dibahas pada /artikel/kalori-nasi-putih-vs-nasi-merah-mana-yang-lebih-baik-untuk-diet. Protein yang cukup juga membantu rasa kenyang dan menjaga massa otot; cara memperkirakan kebutuhannya ada pada /artikel/berapa-kebutuhan-protein-harian-anda-panduan-per-berat-badan.

### Makanan yang Dianjurkan

Sayuran beragam warna, buah utuh, kacang-kacangan, ikan berlemak seperti kembung dan salmon, telur, ayam tanpa kulit, tempe, tahu, dan yogurt plain umumnya menjadi fondasi menu PCOS yang baik. Lemak sehat dari minyak zaitun, alpukat, dan kacang-kacangan dalam porsi wajar membantu kenyang lebih lama. Makanan kaya serat membantu memperlambat penyerapan gula dan mendukung kesehatan usus. Bila Anda juga ingin menurunkan berat badan, penurunan yang bertahap dan berkelanjutan lebih dianjurkan daripada diet ekstrem; kerangkanya dibahas pada /artikel/cara-menghitung-defisit-kalori-yang-aman-untuk-turun-berat-badan, dan kebutuhan energi awal dapat diperkirakan di /kalkulator.

### Makanan yang Sebaiknya Dibatasi

Minuman manis, teh dan kopi bergula tinggi, kue, biskuit, sereal manis, serta makanan ultra-proses sebaiknya dibatasi karena mudah menaikkan gula darah dan insulin. Karbohidrat olahan dalam porsi besar tanpa pendamping protein juga sebaiknya dikurangi. Bukan berarti makanan tersebut haram selamanya, tetapi frekuensi dan porsinya perlu diatur agar pola makan keseluruhan tetap mendukung pengelolaan gejala. Membaca label kemasan membantu mengenali gula tersembunyi; panduannya ada pada /artikel/cara-membaca-label-informasi-nilai-gizi-akg-gula-dan-natrium.

### Contoh Menu Sehari

Sebagai gambaran umum, sarapan dapat berupa oat dengan yogurt plain, pisang, dan kacang. Makan siang dapat berupa nasi merah, ikan kembung panggang, tumis buncis wortel, dan lalapan. Camilan sore dapat berupa buah atau telur rebus. Makan malam dapat berupa sup ayam sayur dengan kentang, atau tempe dan tahu bacem ringan dengan sayur bening. Porsi tiap orang berbeda menurut berat badan, aktivitas, dan kondisi medis, sehingga contoh ini adalah pola, bukan resep baku. Untuk mahasiswa gizi yang mendalami intervensi diet, layanan pendampingan dan olah data tersedia di /akar-tuntas.

### Penutup

Diet PCOS pada dasarnya adalah pola makan seimbang yang menekankan serat, protein cukup, karbohidrat berkualitas, dan pembatasan gula tambahan, dijalankan konsisten dalam jangka panjang. Artikel ini bersifat edukasi umum dan bukan pengganti konsultasi dengan dokter atau ahli gizi. Diagnosis dan pengobatan PCOS, termasuk obat untuk haid, kesuburan, atau gula darah, harus ditentukan oleh dokter yang memeriksa Anda, dan pola makan sebaiknya disesuaikan bersama tenaga kesehatan.`,
        cat: 'Diet & Metabolisme', read: '7 menit baca', img: 'https://images.pexels.com/photos/6327571/pexels-photo-6327571.jpeg?auto=compress&cs=tinysrgb&w=750',
    },
    {
        title: 'Gizi Lansia untuk Mencegah Sarkopenia: Protein, Vitamin D, dan Latihan',
        excerpt: 'Massa dan kekuatan otot menurun seiring usia, tetapi sarkopenia dapat diperlambat. Berikut kebutuhan protein lansia, peran vitamin D dan kalsium, serta contoh menu ramah lansia.',
        content: `Sarkopenia adalah penurunan massa dan kekuatan otot yang terjadi seiring bertambahnya usia. Kondisi ini membuat lansia lebih mudah lelah, sulit bangkit dari kursi, berisiko jatuh, dan lebih lama pulih setelah sakit. Kabar baiknya, sarkopenia bukan takdir yang tidak bisa diubah: asupan protein yang cukup, vitamin D dan kalsium yang memadai, serta latihan kekuatan yang teratur dapat memperlambat bahkan memperbaiki kondisi otot lansia. Artikel ini membahas prinsip gizi lansia untuk mencegah sarkopenia sebagai edukasi umum bagi keluarga dan pendamping.

### Protein: Kebutuhan Lansia Justru Lebih Tinggi

Banyak keluarga mengira lansia cukup makan sedikit, padahal kebutuhan protein per kilogram berat badan pada lansia umumnya lebih tinggi daripada dewasa muda karena tubuh lansia kurang efisien memanfaatkan protein untuk membangun otot. Sebagai perkiraan umum dalam literatur gizi, lansia sehat sering dianjurkan mengonsumsi protein sekitar 1,0 sampai 1,2 gram per kilogram berat badan per hari, dan dapat lebih tinggi pada kondisi sakit atau pemulihan, dengan penyesuaian oleh tenaga kesehatan. Sumber protein yang mudah dikunyah dan dicerna antara lain telur, ikan, ayam suwir, tempe, tahu, susu, dan yogurt. Membagi protein merata di tiga waktu makan umumnya lebih baik daripada menumpuknya di satu waktu makan. Cara memperkirakan kebutuhan protein dibahas pada /artikel/berapa-kebutuhan-protein-harian-anda-panduan-per-berat-badan, dan kebutuhan energi awal dapat dicek di /kalkulator.

### Vitamin D, Kalsium, dan Kesehatan Tulang

Otot dan tulang bekerja sebagai satu kesatuan. Vitamin D membantu penyerapan kalsium dan berperan dalam fungsi otot, sedangkan kalsium menjaga kepadatan tulang. Sumber kalsium antara lain susu dan produknya, ikan kecil yang dimakan dengan tulangnya, tahu yang dibuat dengan garam kalsium, dan sayuran hijau. Vitamin D diperoleh dari paparan sinar matahari yang wajar, ikan berlemak, telur, dan makanan terfortifikasi. Bila dicurigai kekurangan vitamin D, pemeriksaannya melalui tes darah dan suplementasinya sebaiknya atas anjuran dokter, bukan dosis coba-coba.

### Energi Cukup dan Cairan

Lansia yang makan terlalu sedikit akan kehilangan otot lebih cepat karena tubuh memecah protein otot untuk energi. Karena itu, total energi harian perlu cukup, dengan karbohidrat dan lemak sehat sebagai sumber tenaga agar protein dapat dipakai untuk otot. Rasa haus pada lansia sering menurun, sehingga minum perlu dijadwalkan, bukan menunggu haus, kecuali bila ada pembatasan cairan dari dokter karena penyakit jantung atau ginjal. Menu lunak atau cincang dapat membantu lansia dengan masalah gigi dan menelan, tetapi perubahan tekstur karena gangguan menelan harus dinilai tenaga kesehatan.

### Latihan Kekuatan Sederhana

Gizi saja tidak cukup tanpa rangsangan gerak. Latihan kekuatan ringan seperti bangkit-duduk dari kursi, jalan kaki teratur, dan latihan dengan botol air sebagai beban dapat membantu mempertahankan otot, disesuaikan dengan kemampuan dan keamanan lansia. Kombinasi protein cukup dan latihan kekuatan umumnya memberi hasil lebih baik daripada salah satunya saja. Makanan sebelum dan sesudah aktivitas dibahas pada /artikel/makanan-sebelum-dan-sesudah-olahraga-panduan-protein-dan-karbohidrat.

### Contoh Menu Sehari Ramah Lansia

Sarapan dapat berupa bubur oat susu dengan telur rebus dan pisang. Makan siang dapat berupa nasi lembut, ikan kembung kukus, sayur bening bayam jagung, dan tempe bacem. Camilan dapat berupa yogurt plain atau susu. Makan malam dapat berupa sup ayam wortel kentang dengan tahu. Porsi disesuaikan dengan berat badan, penyakit penyerta, dan kemampuan makan masing-masing lansia.

### Penutup

Mencegah sarkopenia bertumpu pada protein yang cukup dan terbagi rata, energi dan cairan yang memadai, vitamin D dan kalsium yang tercukupi, serta latihan kekuatan yang aman dan teratur. Artikel ini bersifat edukasi umum dan bukan pengganti konsultasi dengan dokter atau ahli gizi. Lansia dengan penyakit ginjal, diabetes, gangguan menelan, atau penurunan berat badan yang tidak disengaja perlu penilaian langsung oleh tenaga kesehatan sebelum mengubah pola makannya.`,
        cat: 'Gizi Masyarakat', read: '7 menit baca', img: 'https://images.pexels.com/photos/5067748/pexels-photo-5067748.jpeg?cs=tinysrgb&dpr=1&w=500',
    },
    {
        title: 'Probiotik vs Prebiotik: Perbedaan, Sumber Makanan, dan Manfaatnya',
        excerpt: 'Probiotik dan prebiotik sering tertukar, padahal perannya berbeda dan saling melengkapi. Berikut perbedaan keduanya, sumber makanan alaminya, dan kapan suplemen perlu dipertimbangkan.',
        content: `Istilah probiotik dan prebiotik makin sering muncul pada label yogurt, minuman fermentasi, dan suplemen kesehatan usus. Keduanya berkaitan dengan mikrobioma usus, yaitu komunitas mikroorganisme yang hidup di saluran pencernaan dan berperan dalam pencernaan, kekebalan, dan metabolisme. Meski namanya mirip, probiotik dan prebiotik adalah dua hal berbeda yang bekerja saling melengkapi. Artikel ini menjelaskan perbedaannya, sumber makanan alaminya, dan hal yang perlu diperhatikan sebelum membeli suplemen.

### Apa Itu Probiotik

Probiotik adalah mikroorganisme hidup, terutama bakteri baik dari kelompok Lactobacillus dan Bifidobacterium, yang bila dikonsumsi dalam jumlah cukup memberi manfaat bagi kesehatan. Sumber makanan probiotik yang umum antara lain yogurt dengan kultur hidup, kefir, tempe, kimchi, acar fermentasi, dan minuman fermentasi tertentu. Perlu dicatat, tidak semua makanan fermentasi otomatis mengandung probiotik hidup dalam jumlah berarti, karena proses pemanasan setelah fermentasi dapat mematikan mikroorganismenya. Manfaat probiotik bersifat spesifik menurut strain dan kondisi, misalnya membantu sebagian kasus diare terkait antibiotik, sehingga klaim umum bahwa semua probiotik menyembuhkan semua masalah usus perlu disikapi kritis.

### Apa Itu Prebiotik

Prebiotik adalah komponen makanan, terutama serat tertentu, yang tidak dicerna manusia tetapi menjadi makanan bagi bakteri baik di usus besar. Contohnya inulin dan fruktooligosakarida pada bawang, bawang putih, pisang yang belum terlalu matang, oat, asparagus, dan kacang-kacangan, serta pati resisten pada nasi atau kentang yang dimasak lalu didinginkan. Dengan memberi makan bakteri baik, prebiotik membantu bakteri tersebut menghasilkan asam lemak rantai pendek yang mendukung kesehatan dinding usus. Berbeda dengan probiotik yang menambahkan mikroorganisme, prebiotik memberi makan mikroorganisme yang sudah ada.

### Keduanya Bekerja Bersama

Pola makan yang mendukung mikrobioma umumnya menggabungkan keduanya: makanan fermentasi sebagai sumber probiotik dan makanan kaya serat beragam sebagai sumber prebiotik. Keragaman tanaman dalam menu mingguan, misalnya sayuran, buah, kacang-kacangan, dan biji-bijian yang bervariasi, adalah strategi sederhana yang sering dianjurkan. Sebaliknya, pola makan tinggi makanan ultra-proses dan rendah serat dapat mengurangi keragaman bakteri usus; dampaknya dibahas pada /artikel/dampak-konsumsi-ultra-processed-food-upf-terhadap-mikrobioma-usus. Menyusun menu berserat tinggi yang praktis dapat dibantu panduan /artikel/panduan-menyusun-menu-isi-piringku-porsi-tepat-tanpa-timbangan.

### Perlukah Suplemen Probiotik

Bagi orang sehat, makanan umumnya cukup dan suplemen probiotik tidak selalu diperlukan. Suplemen dapat dipertimbangkan pada kondisi tertentu atas saran tenaga kesehatan, misalnya selama atau setelah penggunaan antibiotik. Pilih produk dengan strain dan jumlah koloni yang tercantum jelas, perhatikan tanggal kedaluwarsa dan cara penyimpanan, dan waspadai klaim berlebihan. Pada orang dengan kekebalan sangat lemah, penyakit kritis, atau kateter vena sentral, probiotik dapat berisiko dan hanya boleh digunakan atas pengawasan dokter. Keluhan pencernaan yang menetap, darah pada tinja, atau penurunan berat badan tanpa sebab jelas perlu diperiksa, bukan diobati sendiri dengan suplemen.

### Penutup

Probiotik adalah bakteri baiknya, prebiotik adalah makanannya, dan keduanya paling baik diperoleh dari pola makan beragam yang kaya serat dan menyertakan makanan fermentasi. Artikel ini bersifat edukasi umum dan bukan pengganti konsultasi dengan dokter atau ahli gizi. Bila Anda memiliki gangguan pencernaan yang menetap atau kondisi kekebalan tertentu, diskusikan penggunaan probiotik dan perubahan pola makan dengan tenaga kesehatan yang menangani Anda.`,
        cat: 'Kesehatan Pencernaan', read: '6 menit baca', img: 'https://images.pexels.com/photos/6823324/pexels-photo-6823324.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
        title: 'Kekurangan Vitamin D: Gejala, Penyebab, dan Sumber Makanan Terbaik',
        excerpt: 'Kekurangan vitamin D sering tidak bergejala jelas padahal berdampak pada tulang dan otot. Berikut gejala yang perlu diwaspadai, kelompok berisiko, dan sumber makanan serta sinar matahari yang aman.',
        content: `Vitamin D dikenal sebagai vitamin sinar matahari karena tubuh dapat memproduksinya di kulit saat terpapar sinar ultraviolet. Vitamin ini berperan penting dalam penyerapan kalsium, kesehatan tulang dan gigi, serta fungsi otot dan kekebalan. Meski Indonesia berada di daerah tropis, kekurangan vitamin D tetap dapat terjadi, terutama pada orang yang jarang beraktivitas di luar ruangan, selalu tertutup pakaian atau tabir surya, dan asupan makanannya rendah vitamin D. Artikel ini membahas gejala, penyebab, dan sumber vitamin D sebagai edukasi umum.

### Gejala Kekurangan Vitamin D

Kekurangan vitamin D ringan sering tidak menimbulkan gejala yang khas. Bila berlanjut, keluhan yang dapat muncul antara lain nyeri tulang, nyeri atau lemah otot, mudah lelah, dan pada anak dapat mengganggu pertumbuhan tulang. Pada orang dewasa, kekurangan berat dalam jangka panjang dapat menyebabkan osteomalasia, yaitu pelunakan tulang, dan meningkatkan risiko osteoporosis serta patah tulang. Karena gejalanya tidak spesifik, kepastian kekurangan vitamin D hanya dapat ditegakkan melalui pemeriksaan kadar vitamin D dalam darah yang diinterpretasikan dokter bersama kondisi klinis Anda.

### Kelompok yang Berisiko

Risiko kekurangan lebih tinggi pada orang yang bekerja di dalam ruangan sepanjang hari, lansia, orang dengan kulit lebih gelap yang membutuhkan paparan lebih lama untuk produksi yang sama, orang dengan obesitas, serta penderita gangguan penyerapan lemak seperti penyakit celiac atau penyakit radang usus. Bayi yang hanya menerima ASI dan jarang terpapar matahari juga termasuk kelompok yang perlu perhatian. Pada lansia, vitamin D berkaitan dengan kekuatan otot dan risiko jatuh; kaitannya dengan sarkopenia dibahas pada /artikel/gizi-lansia-untuk-mencegah-sarkopenia-protein-vitamin-d-dan-latihan.

### Sumber Makanan Vitamin D

Sumber makanan vitamin D yang baik antara lain ikan berlemak seperti salmon, makarel, sarden, dan ikan kembung, kuning telur, hati, serta makanan terfortifikasi seperti susu dan sereal tertentu. Jumlah vitamin D dari makanan umumnya terbatas, sehingga kombinasi makanan dan paparan matahari yang wajar adalah strategi utama bagi kebanyakan orang. Paparan matahari sebaiknya singkat dan teratur pada pagi atau sore hari dengan tetap melindungi kulit dari terbakar; durasi yang tepat berbeda menurut warna kulit, musim, dan lokasi, dan berjemur berlebihan meningkatkan risiko kerusakan kulit. Untuk kebutuhan gizi harian secara umum, Anda dapat memperkirakan kebutuhan energi di /kalkulator dan membaca label fortifikasi dengan panduan /artikel/cara-membaca-label-informasi-nilai-gizi-akg-gula-dan-natrium.

### Suplemen: Kapan dan Bagaimana

Suplemen vitamin D bermanfaat bila memang terbukti kurang atau berisiko tinggi, tetapi dosisnya sebaiknya ditentukan tenaga kesehatan berdasarkan hasil pemeriksaan. Mengonsumsi dosis besar tanpa pengawasan dalam jangka panjang dapat menyebabkan kelebihan vitamin D dengan gejala mual, muntah, haus berlebihan, dan gangguan ginjal. Karena itu, hindari mengikuti dosis dari media sosial tanpa pemeriksaan. Bila Anda sedang hamil, menyusui, atau mengonsumsi obat tertentu, konsultasikan dulu sebelum memakai suplemen apa pun. Untuk mahasiswa yang meneliti status vitamin D atau zat gizi mikro lain, pendampingan metodologi dan olah data tersedia di /akar-tuntas.

### Penutup

Kekurangan vitamin D sering tersembunyi, tetapi dapat dicegah dengan paparan matahari yang wajar, makanan sumber vitamin D, dan pemeriksaan bila berisiko atau bergejala. Artikel ini bersifat edukasi umum dan bukan pengganti konsultasi dengan dokter atau ahli gizi. Diagnosis dan dosis suplemen vitamin D harus ditentukan oleh dokter berdasarkan pemeriksaan Anda.`,
        cat: 'Micronutrients', read: '6 menit baca', img: 'https://images.pexels.com/photos/13889315/pexels-photo-13889315.jpeg?auto=compress&cs=tinysrgb&w=750',
    },
    {
        title: 'Memilih Uji Statistik Skripsi Gizi di SPSS: Chi-Square, T-Test, atau Mann-Whitney?',
        excerpt: 'Salah memilih uji statistik adalah revisi paling sering di sidang skripsi gizi. Berikut pohon keputusan sederhana: lihat skala data, jumlah kelompok, berpasangan atau tidak, dan normalitas — lalu tentukan chi-square, t-test, Mann-Whitney, atau uji lainnya di SPSS.',
        content: 'Bab hasil sudah di depan mata, data food recall dan antropometri sudah terkumpul, tetapi satu pertanyaan menghentikan semuanya: uji statistiknya pakai apa? Chi-square, t-test, Mann-Whitney, atau yang lain? Pertanyaan ini terdengar teknis, padahal jawabannya mengikuti pola yang sederhana. Uji yang tepat ditentukan oleh empat hal: skala data variabelmu, jumlah kelompok yang dibandingkan, apakah datanya berpasangan atau bebas, dan apakah data numerikmu berdistribusi normal. Artikel ini menyusun keempatnya menjadi pohon keputusan praktis untuk skripsi gizi dan kesehatan masyarakat, lengkap dengan contoh kasus yang paling sering muncul dan jalur menu SPSS-nya.\n\n### Langkah Pertama: Kenali Skala Data Variabelmu\n\nSemua keputusan berawal dari skala data. Data kategorik membagi responden ke dalam kelompok, misalnya status anemia (anemia/tidak anemia), kategori IMT (kurus/normal/gemuk), atau tingkat pengetahuan (kurang/cukup/baik). Data numerik berupa angka yang bermakna hitung, misalnya kadar hemoglobin, skor pengetahuan, asupan protein dalam gram, atau lingkar perut dalam sentimeter. Aturan praktisnya: bila kedua variabel yang dihubungkan sama-sama kategorik, jalurnya adalah chi-square. Bila yang dibandingkan adalah angka numerik antar-kelompok, jalurnya adalah keluarga t-test atau uji nonparametrik pasangannya. Bila kedua variabel sama-sama numerik dan pertanyaannya tentang hubungan, jalurnya adalah korelasi. Data asupan dari food recall dibahas pada /artikel/cara-melakukan-food-recall-24-jam-untuk-penelitian-gizi, sedangkan penyusunan instrumen frekuensi makan ada pada /artikel/cara-membuat-kuesioner-ffq-food-frequency-questionnaire-untuk-skripsi-gizi.\n\n### Kedua Variabel Kategorik: Chi-Square\n\nContoh klasik skripsi gizi: hubungan tingkat pengetahuan ibu (kurang/baik) dengan kejadian stunting pada balita (stunting/tidak stunting). Kedua variabel kategorik, jadi uji yang dipakai adalah chi-square untuk melihat apakah proporsi stunting berbeda bermakna antar-kelompok pengetahuan. Di SPSS jalurnya Analyze, Descriptive Statistics, Crosstabs, masukkan kedua variabel ke baris dan kolom, lalu pada tombol Statistics centang Chi-square. Syarat yang sering dilupakan: nilai harapan (expected count) pada sel-sel tabel sebaiknya tidak terlalu kecil; patokan umum yang dipakai adalah tidak ada sel dengan expected count di bawah 5, atau maksimal 20 persen sel. Bila syarat ini dilanggar pada tabel 2x2, gunakan Fisher\'s Exact Test yang juga ditampilkan SPSS pada output yang sama. Laporkan juga ukuran efeknya, misalnya odds ratio untuk tabel 2x2, bukan hanya nilai p, supaya pembaca tahu seberapa kuat hubungannya.\n\n### Membandingkan Angka Antar Dua Kelompok: T-Test atau Mann-Whitney\n\nContoh berikutnya: perbedaan rata-rata asupan protein antara remaja putri anemia dan tidak anemia. Di sini variabel hasilnya numerik (asupan protein) dan kelompoknya dua serta bebas, artinya responden kelompok pertama berbeda orang dengan kelompok kedua. Pilihan ujinya bergantung pada normalitas data numerik di masing-masing kelompok. Bila data berdistribusi normal, gunakan Independent Samples T-Test. Bila tidak normal dan transformasi data tidak menolong, gunakan padanan nonparametriknya, Mann-Whitney U Test. Di SPSS, t-test ada di Analyze, Compare Means, Independent-Samples T Test, sedangkan Mann-Whitney ada di Analyze, Nonparametric Tests, Legacy Dialogs, 2 Independent Samples. Pada output t-test, perhatikan dulu uji Levene untuk kesamaan varians, lalu baca baris nilai p yang sesuai. Pada Mann-Whitney, yang dibandingkan pada dasarnya adalah peringkat data, sehingga hasil lebih tepat dilaporkan bersama median dan rentang antarkuartil tiap kelompok, bukan hanya rata-rata.\n\n### Sebelum–Sesudah pada Orang yang Sama: Paired T-Test atau Wilcoxon\n\nBila pengukuran dilakukan dua kali pada responden yang sama, misalnya skor pengetahuan gizi sebelum dan sesudah penyuluhan, atau berat badan sebelum dan sesudah intervensi diet, datanya disebut berpasangan dan ujinya berbeda. Bila selisih kedua pengukuran berdistribusi normal, gunakan Paired Samples T-Test. Bila tidak normal, gunakan Wilcoxon Signed Ranks Test. Kesalahan yang sering terjadi adalah memakai independent t-test untuk data sebelum–sesudah, padahal kedua pengukuran berasal dari orang yang sama sehingga tidak bebas. Di SPSS, paired t-test ada di Analyze, Compare Means, Paired-Samples T Test, dan Wilcoxon ada di Analyze, Nonparametric Tests, Legacy Dialogs, 2 Related Samples. Pengukuran antropometri yang benar agar data sebelum–sesudahmu valid dibahas pada /artikel/pengukuran-antropometri-untuk-penelitian-imt-lila-dan-lingkar-perut-yang-benar.\n\n### Lebih dari Dua Kelompok dan Hubungan Antar Angka\n\nBila kelompok yang dibandingkan lebih dari dua, misalnya rata-rata asupan zat besi pada tiga kelompok usia, padanan parametriknya adalah One-Way ANOVA dan padanan nonparametriknya Kruskal-Wallis. Bila ANOVA bermakna, lanjutkan dengan uji post hoc untuk mengetahui pasangan kelompok mana yang berbeda, jangan berhenti pada nilai p keseluruhan. Sementara itu, bila pertanyaanmu adalah hubungan antara dua variabel numerik, misalnya hubungan asupan kalsium dengan kepadatan tulang atau hubungan skor FFQ dengan kadar hemoglobin, gunakan korelasi Pearson bila kedua variabel numerik dan hubungannya linear serta berdistribusi normal, atau korelasi Spearman bila data ordinal atau tidak normal. Ingat, korelasi menunjukkan hubungan, bukan sebab-akibat, dan kekuatan hubungan dibaca dari koefisien korelasinya, bukan hanya dari nilai p.\n\n### Uji Normalitas: Kapan dan Bagaimana Membacanya\n\nNormalitas diperiksa pada data numerik yang akan diuji, umumnya dengan Shapiro-Wilk untuk sampel kecil sampai menengah dan Kolmogorov-Smirnov untuk sampel besar, melalui Analyze, Descriptive Statistics, Explore, lalu centang Normality plots with tests. Nilai p di atas 0,05 berarti data tidak terbukti menyimpang dari distribusi normal, sehingga uji parametrik dapat dilanjutkan. Namun jangan jadikan uji normalitas satu-satunya hakim: pada sampel sangat besar, penyimpangan kecil pun bisa bermakna secara statistik, dan pada sampel sangat kecil uji ini kurang peka. Lengkapi dengan melihat histogram dan nilai skewness, dan putuskan secara masuk akal, lalu tuliskan alasan pemilihan ujimu di bab metode. Penguji jauh lebih menghargai alasan yang ditulis jelas daripada uji yang kebetulan benar.\n\n### Membaca Nilai P dan Kesalahan yang Sering Terjadi\n\nNilai p di bawah 0,05 umumnya dibaca sebagai ada perbedaan atau hubungan yang bermakna secara statistik pada taraf kepercayaan 95 persen. Itu bukan berarti perbedaannya besar atau penting secara klinis, dan nilai p di atas 0,05 bukan bukti bahwa tidak ada hubungan sama sekali, bisa saja sampelmu kurang besar. Karena itu selalu laporkan besaran efeknya: selisih rata-rata, odds ratio, atau koefisien korelasi, beserta interval kepercayaannya bila tersedia. Kesalahan lain yang sering muncul adalah menguji banyak variabel tanpa rencana, mengubah kategori data hanya demi mendapatkan nilai p kecil, dan menyalin output SPSS mentah-mentah ke bab hasil tanpa interpretasi. Tabel hasil sebaiknya kamu susun ulang dengan bahasa penelitianmu sendiri, mengikuti format kampus.\n\n### Penutup\n\nMemilih uji statistik sebenarnya mengikuti urutan yang tetap: tentukan skala data, hitung jumlah kelompok, periksa berpasangan atau bebas, lalu cek normalitas untuk data numerik. Kategorik dengan kategorik memakai chi-square, dua kelompok bebas memakai t-test atau Mann-Whitney, sebelum–sesudah memakai paired t-test atau Wilcoxon, lebih dari dua kelompok memakai ANOVA atau Kruskal-Wallis, dan hubungan antar angka memakai korelasi Pearson atau Spearman. Bila kamu mahasiswa gizi atau kesehatan masyarakat dan ingin didampingi memahami olah data skripsimu, bukan sekadar menerima output, layanan pendampingannya ada di /akar-tuntas. Artikel ini bersifat edukasi metodologi; keputusan uji akhir tetap mengikuti desain penelitianmu dan arahan dosen pembimbing.',
        cat: 'Penelitian Gizi', read: '8 menit baca', img: 'https://images.pexels.com/photos/7947999/pexels-photo-7947999.jpeg?auto=compress&cs=tinysrgb&w=940',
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
                    <div className="block">
                        <span className="text-sm font-medium text-[#1A365D]/80">Jenis kelamin</span>
                        <div className="mt-1 grid grid-cols-2 gap-2" role="group" aria-label="Jenis kelamin">
                            {[['pria', 'Pria'], ['wanita', 'Wanita']].map(([value, label]) => (
                                <button key={value} type="button" onClick={() => setSex(value)} aria-pressed={sex === value}
                                    className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all active:scale-[0.97] ${sex === value ? 'border-[#319795] bg-[#319795] text-white shadow-md shadow-[#319795]/25' : 'border-[#1A365D]/15 bg-white text-[#1A365D]/70 hover:border-[#319795]/50 hover:text-[#319795]'}`}>
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>
                    <NumberField label="Usia" value={age} onChange={setAge} suffix="tahun" min="1" max="120" step="1" />
                    <NumberField label="Berat badan" value={weight} onChange={setWeight} suffix="kg" min="1" max="500" />
                    <NumberField label="Tinggi badan" value={height} onChange={setHeight} suffix="cm" min="50" max="250" />
                    <div className="block sm:col-span-2 lg:col-span-3">
                        <span className="text-sm font-medium text-[#1A365D]/80">Tingkat aktivitas harian</span>
                        <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-5" role="group" aria-label="Tingkat aktivitas harian">
                            {[
                                ['1.2', 'Sangat ringan', 'Kerja duduk, jarang olahraga'],
                                ['1.375', 'Ringan', 'Olahraga 1–3 hari/minggu'],
                                ['1.55', 'Sedang', 'Olahraga 3–5 hari/minggu'],
                                ['1.725', 'Berat', 'Olahraga 6–7 hari/minggu'],
                                ['1.9', 'Sangat berat', 'Atlet / kerja fisik berat'],
                            ].map(([value, label, desc]) => (
                                <button key={value} type="button" onClick={() => setActivity(value)} aria-pressed={activity === value}
                                    className={`rounded-2xl border p-3.5 text-left transition-all active:scale-[0.97] ${activity === value ? 'border-[#319795] bg-[#319795] text-white shadow-md shadow-[#319795]/25' : 'border-[#1A365D]/15 bg-white text-[#1A365D] hover:border-[#319795]/50'}`}>
                                    <span className="block text-sm font-semibold">{label}</span>
                                    <span className={`mt-0.5 block text-xs leading-snug ${activity === value ? 'text-white/85' : 'text-[#1A365D]/55'}`}>{desc}</span>
                                </button>
                            ))}
                        </div>
                        <p className="mt-2 text-xs text-[#1A365D]/55" role="status">Aktivitas terpilih langsung mengubah hasil Kebutuhan Kalori (TDEE) di bawah.</p>
                    </div>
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
                    <div className="mt-8 rounded-3xl bg-[#1A365D] p-6 text-white md:p-8">
                        <p className="font-display text-xl font-bold md:text-2xl">Skripsi atau olah data gizimu mentok?</p>
                        <p className="mt-2 text-sm leading-relaxed text-white/80">Tim Akar Tuntas membantu pendampingan skripsi, olah data gizi dan statistik, tugas/makalah/jurnal, serta print dan jilid antar area Unimed–UINSU Tuntungan. Konsultasi awal lewat WhatsApp, Senin–Jumat 07.00–22.00 WIB.</p>
                        <div className="mt-5 flex flex-wrap gap-3">
                            <a href="https://wa.me/6282175939107?text=Halo%20Akar%20Tuntas%2C%20saya%20mau%20konsultasi%20skripsi%2Folah%20data%20gizi." target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-[#0B2E1F] transition hover:brightness-105">Chat WhatsApp Akar Tuntas</a>
                            <a href="/kalkulator" onClick={navigate('/kalkulator')} className="rounded-full bg-white/10 px-5 py-2.5 text-sm font-bold text-white ring-1 ring-white/30 transition hover:bg-white/20">Hitung di Kalkulator Gratis</a>
                        </div>
                    </div>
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
