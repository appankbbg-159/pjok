/* SiapAjar PJOK Fase D - data.js
   Berisi semua data/konfigurasi pembelajaran PJOK SMP Fase D (Kelas VII, VIII, IX).
   Logika aplikasi ada di index.html. */
'use strict';

// ============================================================
// KONFIGURASI SUPABASE KHUSUS PJOK FASE D (menggunakan tabel & RPC pjok_d_*
// sehingga 100% terpisah dan TIDAK menimpa database SiapAjar SD Fase A)
// ============================================================
const SUPABASE_URL = 'https://zcpbblexnokqnrkabyba.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_yogry_dgt3sUzeGloPtvWw_SJmGwIXz';
const SB_SESSION_KEY = 'siapajar_pjok_d_session_v1';

// ============================================================
// KONSTANTA UMUM
// ============================================================
const STORAGE_KEY = 'siapajar_pjok_fase_d_v1';

const DIMENSI_LIST = [
  'Keimanan & Ketakwaan terhadap Tuhan YME',
  'Kewargaan',
  'Penalaran Kritis',
  'Kreativitas',
  'Kolaborasi',
  'Kemandirian',
  'Kesehatan',
  'Komunikasi'
];

const HAMBATAN_LIST = [
  'Kebugaran kardiorespirasi / daya tahan fisik masih rendah',
  'Koordinasi gerak dasar & keseimbangan belum stabil',
  'Kurang percaya diri / canggung saat praktik di depan teman',
  'Memiliki riwayat cedera ringan / keterbatasan kondisi fisik',
  'Butuh demonstrasi visual & pemecahan gerak bertahap',
  'Kesulitan mengontrol emosi & sportivitas (fair play) dalam tim'
];

const MAPEL_NAMES = {
  pjok: 'PJOK (Pendidikan Jasmani, Olahraga & Kesehatan)'
};

const BULAN_NAMES = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

// ============================================================
// PRESET MAPEL PJOK FASE D: CP, TP, KKTP, contoh Modul Ajar
// ============================================================
// Bank Referensi Fase D (KepKa BSKAP 046/H/KR/2025 + Deep Learning 8-3-3-4)
const PRESETS = {
  pjok: {
    cp: [
      {
        elemen: 'Terampil Bergerak',
        rumusan: 'Menerapkan keterampilan gerak serta mentransfernya ke dalam berbagai situasi gerak; memperagakan strategi gerak yang dapat dimanfaatkan untuk meningkatkan capaian keterampilan gerak.'
      },
      {
        elemen: 'Belajar melalui Gerak',
        rumusan: 'Membuktikan strategi gerak yang paling efektif dalam situasi gerak yang berbeda; menginvestigasi modifikasi peraturan yang mendukung fair play dan partisipasi inklusif; serta menerapkan kepemimpinan, kolaborasi, dan pengambilan keputusan kelompok ketika berpartisipasi di dalam berbagai aktivitas jasmani.'
      },
      {
        elemen: 'Bergaya Hidup Aktif',
        rumusan: 'Berpartisipasi dalam aktivitas jasmani dan menjelaskan reaksi tubuh terhadap berbagai tingkat intensitas yang berbeda; berpartisipasi dalam aktivitas jasmani di luar ruang dan/atau lingkungan alam dan menggambarkan faktor-faktor yang mempengaruhi partisipasi, baik secara pribadi maupun kelompok.'
      },
      {
        elemen: 'Memilih Hidup yang Menyehatkan',
        rumusan: 'Menganalisis risiko kesehatan akibat gaya hidup dan merancang tindakan pencegahan melalui aktivitas jasmani berdasarkan rekomendasi otoritas kesehatan; merancang pola makan sehat berdasarkan analisis kandungan gizi sesuai kebutuhan aktivitas jasmani; serta mempraktikkan prosedur untuk menangani cedera yang berisiko terhadap kesehatan dan keselamatan berdasarkan prinsip pertolongan pertama.'
      }
    ],
    tps: [
      { id: 'tp1', kode: 'PJ-7.1', elemen: 'Terampil Bergerak', kelas: '7', smt: '1', jp: 9, materi: 'Permainan Invasi: Bola Basket / Sepak Bola Modifikasi', rumusan: 'Menerapkan keterampilan gerak spesifik mengoper, menggiring, dan menembak dalam permainan invasi modifikasi secara efektif.', prasyarat: true, dimensi: ['Kesehatan', 'Kolaborasi'] },
      { id: 'tp2', kode: 'PJ-7.2', elemen: 'Belajar melalui Gerak', kelas: '7', smt: '1', jp: 9, materi: 'Permainan Net: Servis & Passing Bola Voli', rumusan: 'Mempraktikkan gerak spesifik servis bawah dan passing bawah bola voli serta memodifikasi aturan main agar inklusif dan fair play.', prasyarat: false, dimensi: ['Kolaborasi', 'Kewargaan', 'Kesehatan'] },
      { id: 'tp3', kode: 'PJ-7.3', elemen: 'Bergaya Hidup Aktif', kelas: '7', smt: '2', jp: 9, materi: 'Atletik: Lari Jarak Pendek & Lompat Jauh', rumusan: 'Mempraktikkan teknik start jongkok, lari cepat, dan tolakan lompat jauh serta memahami respons denyut nadi terhadap intensitas latihan.', prasyarat: false, dimensi: ['Kesehatan', 'Kemandirian'] },
      { id: 'tp4', kode: 'PJ-7.4', elemen: 'Memilih Hidup yang Menyehatkan', kelas: '7', smt: '2', jp: 9, materi: 'Pola Makan Sehat & Gizi Seimbang Remaja', rumusan: 'Menganalisis kandungan gizi makanan sehari-hari dan merancang menu seimbang sesuai kebutuhan aktivitas jasmani remaja.', prasyarat: false, dimensi: ['Kesehatan', 'Penalaran Kritis'] },
      { id: 'tp5', kode: 'PJ-8.1', elemen: 'Terampil Bergerak', kelas: '8', smt: '1', jp: 9, materi: 'Permainan Lapangan: Kasti / Softball Modifikasi', rumusan: 'Menerapkan strategi memukul, melempar, dan menangkap bola dalam permainan lapangan serta mentransfernya ke situasi permainan tim.', prasyarat: true, dimensi: ['Kesehatan', 'Kolaborasi'] },
      { id: 'tp6', kode: 'PJ-8.2', elemen: 'Terampil Bergerak', kelas: '8', smt: '1', jp: 9, materi: 'Bela Diri Pencak Silat: Kuda-Kuda, Pukulan & Tangkisan', rumusan: 'Memperagakan rangkaian gerak dasar kuda-kuda, pola langkah, pukulan, dan tangkisan pencak silat dengan kontrol diri dan etika.', prasyarat: false, dimensi: ['Kemandirian', 'Kesehatan', 'Keimanan & Ketakwaan terhadap Tuhan YME'] },
      { id: 'tp7', kode: 'PJ-8.3', elemen: 'Bergaya Hidup Aktif', kelas: '8', smt: '2', jp: 9, materi: 'Senam Lantai & Aktivitas Gerak Berirama', rumusan: 'Merangkai gerak senam lantai (guling depan, sikap lilin) dan senam irama kreasi kelompok secara harmonis dan aman.', prasyarat: false, dimensi: ['Kreativitas', 'Kolaborasi', 'Kesehatan'] },
      { id: 'tp8', kode: 'PJ-8.4', elemen: 'Memilih Hidup yang Menyehatkan', kelas: '8', smt: '2', jp: 9, materi: 'Pencegahan Cedera & Pertolongan Pertama (P3K)', rumusan: 'Mempraktikkan prosedur pertolongan pertama pada cedera olahraga ringan (keseleo, memar, kram) menggunakan prinsip RICE.', prasyarat: false, dimensi: ['Penalaran Kritis', 'Kesehatan', 'Kemandirian'] },
      { id: 'tp9', kode: 'PJ-9.1', elemen: 'Belajar melalui Gerak', kelas: '9', smt: '1', jp: 9, materi: 'Taktik & Strategi Permainan Invasi dan Net', rumusan: 'Membuktikan strategi penyerangan dan pertahanan paling efektif serta memimpin kolaborasi tim dalam turnamen mini fair play.', prasyarat: true, dimensi: ['Kolaborasi', 'Komunikasi', 'Penalaran Kritis'] },
      { id: 'tp10', kode: 'PJ-9.2', elemen: 'Bergaya Hidup Aktif', kelas: '9', smt: '1', jp: 9, materi: 'Program Latihan Kebugaran Jasmani Terkait Kesehatan', rumusan: 'Merancang dan mempraktikkan sirkuit latihan kebugaran jasmani (daya tahan, kekuatan, kelentukan) serta memantau zona latihan nadi.', prasyarat: false, dimensi: ['Kesehatan', 'Kemandirian'] },
      { id: 'tp11', kode: 'PJ-9.3', elemen: 'Terampil Bergerak', kelas: '9', smt: '2', jp: 6, materi: 'Atletik Lanjutan: Tolak Peluru & Lari Estafet', rumusan: 'Menerapkan koordinasi gerak tolak peluru gaya menyamping dan teknik pergantian tongkat estafet secara aman dan presisi.', prasyarat: false, dimensi: ['Kesehatan', 'Kolaborasi'] },
      { id: 'tp12', kode: 'PJ-9.4', elemen: 'Memilih Hidup yang Menyehatkan', kelas: '9', smt: '2', jp: 6, materi: 'Pencegahan Risiko Gaya Hidup Sedenter & NAPZA', rumusan: 'Menganalisis risiko gaya hidup sedenter dan penyalahgunaan NAPZA serta merancang kampanye gaya hidup aktif di lingkungan sekolah.', prasyarat: false, dimensi: ['Penalaran Kritis', 'Kewargaan', 'Komunikasi'] }
    ],
    kktp: [
      {
        indikator: 'Keterampilan gerak spesifik mengoper dan menggiring dalam permainan invasi modifikasi',
        dasar: 'Mampu melakukan operan jarak dekat secara statis dengan bimbingan dan bola modifikasi',
        cukup: 'Mampu mengoper dan menggiring bola sambil bergerak pelan namun kontrol masih sering lepas',
        baik: 'Mampu mengoper, menerima, dan menggiring bola dengan kontrol stabil dalam situasi permainan 4v4',
        mahir: 'Mampu mengombinasikan teknik gerak dengan keputusan taktis (cari ruang kosong) serta membantu rekan tim'
      },
      {
        indikator: 'Penerapan strategi, fair play, dan kolaborasi selama aktivitas jasmani',
        dasar: 'Mengikuti aturan dasar permainan dengan pengingat dari guru/wasit sebaya',
        cukup: 'Mematuhi aturan main dan bekerja sama dalam tim meski komunikasi masih pasif',
        baik: 'Aktif berkomunikasi, menghargai keputusan wasit, dan memberi ruang bagi semua anggota tim',
        mahir: 'Menunjukkan kepemimpinan positif, menginisiasi strategi tim, dan mempraktikkan sportivitas teladan'
      }
    ],
    modul: {
      judul: 'Keterampilan Gerak & Strategi Permainan Invasi Modifikasi (4v4 Target Zone)',
      alokasi: '3 x 40 Menit (1 Pertemuan)',
      model: 'Teaching Games for Understanding (TGfU) & Permainan Modifikasi Inklusif',
      karakterMateri: 'Keterampilan psikomotorik, pengambilan keputusan taktis, dan penguatan kebugaran jasmani melalui permainan invasi yang dimodifikasi agar aman dan partisipatif bagi seluruh siswa SMP.',
      dimensi: ['Kesehatan', 'Kolaborasi', 'Penalaran Kritis', 'Kemandirian'],
      lintas: 'IPA (Sistem pernapasan & denyut nadi saat aktivitas aerobik) dan Matematika (Menghitung skor, persentase keberhasilan operan, dan durasi zona latihan).',
      pemantik: 'Mengapa tim yang sering mengoper ke ruang kosong lebih mudah mencetak skor daripada tim yang hanya mengandalkan satu pemain menggiring bola sendirian?',
      kemitraan: 'Kolaborasi antar-rekan sebaya (peer coaching) dan tantangan aktivitas fisik mandiri 30 menit di rumah bersama keluarga.',
      lingkungan: 'Lapangan sekolah yang aman dengan pembatas cone/tali, zona target skor yang jelas, serta budaya tim yang saling mendukung tanpa mengejek kesalahan gerak.',
      digital: 'Alternatif Luring: Peluit, cone, bola modifikasi/karet, kartu tugas taktik, dan stopwatch. Jika tersedia proyektor/HP: video klip singkat pola pergerakan mencari ruang.',
      awal: '1. Berkesadaran: Baris rapi, berdoa, cek kondisi kesehatan/riwayat cedera siswa, dan pengukuran denyut nadi istirahat selama 15 detik (×4).\n2. Bermakna: Guru menyampaikan tujuan pembelajaran dan pertanyaan pemantik tentang pentingnya kerja sama ruang.\n3. Menggembirakan: Pemanasan dinamis melalui permainan "Tag Ball / Kejar Sentuh Bola Berantai" selama 10 menit.',
      memahami: '1. Game Form 1 (TGfU): Siswa bermain invasi 4v4 tanpa dribbling (hanya oper tangkap) selama 5 menit untuk merasakan masalah ruang.\n2. Tactical Awareness: Guru menghentikan sejenak dan memandu diskusi taktis: "Apa yang harus dilakukan teman yang tidak membawa bola?"\n3. Skill Execution: Guru mendemonstrasikan teknik operan dada/kaki bagian dalam dan gerak membuka ruang secara bertahap.',
      mengaplikasi: '1. Latihan Terdiferensiasi (Skill Drill): Siswa berlatih berpasangan dan bertiga sesuai level kesiapan (jarak dan tekanan bek disesuaikan).\n2. Game Form 2 (Permainan Modifikasi 4v4 Target Zone): Tim mendapat poin ekstra jika seluruh anggota tim menyentuh bola sebelum mencetak angka (mendorong inklusivitas).\n3. Siswa mencatat keberhasilan operan dan denyut nadi pasca-permainan pada Kartu Tugas Gerak.',
      merefleksi: '1. Pendinginan (cooling down) peregangan statis sambil mengatur napas.\n2. Refleksi 3-2-1: 3 hal yang dipelajari, 2 hal yang membuat tim kompak, 1 target perbaikan gerak pertemuan berikutnya.\n3. Pengukuran denyut nadi pemulihan dan doa penutup.',
      difKonten: 'Siswa berkemampuan gerak rendah atau kurang percaya diri menggunakan bola yang lebih ringan/sedikit lebih lunak dan jarak target lebih dekat tanpa tekanan bek penuh.',
      difProses: 'Pembagian kelompok seimbang (atau zona khusus) dengan aturan wajib operan berpasangan terlebih dahulu; guru memberikan umpan balik korektif 1 fokus gerak saja.',
      difProduk: 'Asesmen menekankan kemajuan teknik individu dan partisipasi aktif (usaha bergerak), bukan semata jumlah gol/poin.',
      lkpdA: 'Kartu Tugas Level A: Melakukan 5 kali operan berpasangan jarak 3 meter dengan akurasi tepat sasaran dan menuliskan 1 posisi siap yang benar.',
      lkpdB: 'Kartu Tugas Level B: Mempraktikkan kombinasi operan dan gerak lari membuka ruang (give and go) dalam permainan 4v4 serta mencatat denyut nadi sebelum-sesudah.',
      lkpdC: 'Kartu Tugas Level C: Menganalisis strategi pertahanan/penyerangan tim saat 4v4, menjadi kapten/tutor sebaya bagi rekan yang masih kesulitan, dan menyusun 1 skema serangan.',
      asesAwal: 'Cek kesiapan fisik, perlengkapan olahraga aman, serta observasi 2 menit kemampuan dasar mengoper dan menangkap/mengontrol bola.',
      asesFormatif: 'Lembar observasi keterampilan gerak (sikap awal, pelaksanaan, gerak lanjutan) dan ceklis sikap fair play selama permainan 4v4.',
      asesSumatif: 'Unjuk kerja permainan modifikasi 4v4 & Kartu Tugas Gerak. Tindak lanjut: Siswa kategori Perlu Bimbingan mendapat latihan penguatan koordinasi dasar berpasangan selama 10 menit.',
      refleksiGuru: 'Apakah modifikasi aturan sudah membuat siswa yang pendiam atau kemampuan geraknya rendah tetap mendapat kesempatan menyentuh bola dan aktif bergerak?'
    }
  }
};

// ============================================================
// BANK REFERENSI TP PJOK FASE D (4 ELEMEN CP)
// ============================================================
const TP_REF_BANK = {
  pjok: {
    'Terampil Bergerak': [
      { materi: 'Permainan Invasi (Sepak Bola / Basket / Bola Tangan)', rumusan: 'Menerapkan keterampilan gerak spesifik mengoper, menggiring, dan menembak dalam permainan invasi modifikasi secara efektif.', jp: 9, prasyarat: true, dim: ['Kesehatan', 'Kolaborasi'] },
      { materi: 'Permainan Net (Bola Voli / Bulu Tangkis)', rumusan: 'Mempraktikkan gerak spesifik servis, passing, atau pukulan dasar permainan net serta mentransfernya ke situasi permainan.', jp: 9, prasyarat: false, dim: ['Kesehatan', 'Kemandirian'] },
      { materi: 'Permainan Lapangan (Kasti / Softball / Rounders)', rumusan: 'Menerapkan keterampilan melempar, menangkap, dan memukul bola dalam permainan lapangan dengan koordinasi yang baik.', jp: 9, prasyarat: false, dim: ['Kesehatan', 'Kolaborasi'] },
      { materi: 'Atletik (Lari Cepat, Lompat Jauh, Tolak Peluru)', rumusan: 'Mempraktikkan teknik dasar nomor lari, lompat, dan lempar atletik dengan koordinasi gerak dan pendaratan yang aman.', jp: 9, prasyarat: false, dim: ['Kesehatan', 'Kemandirian'] },
      { materi: 'Bela Diri Pencak Silat (Kuda-Kuda & Tangkisan)', rumusan: 'Memperagakan variasi gerak spesifik kuda-kuda, pola langkah, pukulan, dan tangkisan pencak silat dengan pengendalian diri.', jp: 9, prasyarat: false, dim: ['Kemandirian', 'Kesehatan'] }
    ],
    'Belajar melalui Gerak': [
      { materi: 'Modifikasi Aturan & Fair Play dalam Permainan', rumusan: 'Menginvestigasi modifikasi peraturan permainan untuk mendukung fair play, sportivitas, dan partisipasi inklusif semua teman.', jp: 9, prasyarat: true, dim: ['Kolaborasi', 'Kewargaan'] },
      { materi: 'Strategi Penyerangan & Pertahanan Tim', rumusan: 'Membuktikan strategi gerak paling efektif dalam situasi permainan tim serta menerapkan kepemimpinan dan pengambilan keputusan kelompok.', jp: 9, prasyarat: false, dim: ['Penalaran Kritis', 'Kolaborasi', 'Komunikasi'] }
    ],
    'Bergaya Hidup Aktif': [
      { materi: 'Kebugaran Jasmani & Zona Denyut Nadi', rumusan: 'Berpartisipasi aktif dalam sirkuit kebugaran jasmani dan menjelaskan reaksi tubuh (denyut nadi & pernapasan) terhadap intensitas latihan.', jp: 9, prasyarat: true, dim: ['Kesehatan', 'Kemandirian'] },
      { materi: 'Senam Lantai & Aktivitas Gerak Berirama', rumusan: 'Merangkai variasi gerak senam lantai dan aktivitas gerak berirama secara kreatif, ritmis, dan mengutamakan keselamatan.', jp: 9, prasyarat: false, dim: ['Kreativitas', 'Kolaborasi', 'Kesehatan'] }
    ],
    'Memilih Hidup yang Menyehatkan': [
      { materi: 'Gizi Seimbang & Pola Makan Aktif Remaja', rumusan: 'Merancang pola makan sehat berdasarkan analisis kandungan gizi sesuai kebutuhan aktivitas jasmani usia remaja.', jp: 6, prasyarat: false, dim: ['Kesehatan', 'Penalaran Kritis'] },
      { materi: 'Pertolongan Pertama Pada Kecelakaan (P3K)', rumusan: 'Mempraktikkan prosedur penanganan cedera olahraga dan keselamatan diri berdasarkan prinsip pertolongan pertama.', jp: 6, prasyarat: false, dim: ['Penalaran Kritis', 'Kemandirian', 'Kesehatan'] },
      { materi: 'Pencegahan Gaya Hidup Sedenter & Bahaya NAPZA', rumusan: 'Menganalisis risiko kesehatan akibat gaya hidup kurang gerak dan penyalahgunaan NAPZA serta merancang pencegahannya.', jp: 6, prasyarat: false, dim: ['Penalaran Kritis', 'Kewargaan'] }
    ]
  }
};

// ============================================================
// BANK SINTAKS MODEL & AKTIVITAS PJOK FASE D
// ============================================================
const SINTAKS_BANK = {
  tgfu: {
    nama: 'Teaching Games for Understanding (TGfU)',
    forMeeting: (topik, game, pertNo, totalPert) => {
      if (pertNo === 1) {
        return {
          sintaksLabel: 'TGfU — Tahap 1 s.d. 3 (Game Form, Apresiasi & Kesadaran Taktis)',
          memahami: `[Tahap 1 — Game Form Awal]: Siswa memainkan bentuk modifikasi sederhana "${topik}" selama 5–7 menit untuk mengalami langsung masalah taktis di lapangan (Menggembirakan).\n[Tahap 2 — Game Appreciation]: Guru memandu pemahaman aturan inti dan keselamatan gerak.`,
          mengaplikasi: `[Tahap 3 — Tactical Awareness]: Siswa berdiskusi singkat mengapa strategi tertentu berhasil/gagal, lalu mencoba variasi dasar ${game.inti}`,
          merefleksi: `[Refleksi Pertemuan 1]: Siswa melakukan pendinginan, mengecek denyut nadi, dan menyebutkan 1 strategi ruang yang berhasil ditemukan.`
        };
      }
      if (pertNo === 2 && totalPert >= 3) {
        return {
          sintaksLabel: 'TGfU — Tahap 4 & 5 (Pengambilan Keputusan & Eksekusi Teknik)',
          memahami: `[Tahap 4 — Making Appropriate Decisions]: Guru mengulas masalah taktis pertemuan 1 tentang "${topik}" dan mendemonstrasikan pilihan gerak yang tepat (Bermakna).`,
          mengaplikasi: `[Tahap 5 — Skill Execution]: Siswa berlatih teknik spesifik "${topik}" melalui ${game.inti} dengan diferensiasi jarak dan tekanan sesuai kesiapan.`,
          merefleksi: `[Refleksi Pertemuan 2]: Siswa saling memberi umpan balik berpasangan (peer feedback) tentang ketepatan teknik gerak.`
        };
      }
      return {
        sintaksLabel: totalPert === 1 ? 'TGfU — Lengkap (6 Tahap)' : 'TGfU — Tahap 6 (Performance & Evaluasi Taktik)',
        memahami: totalPert === 1
          ? `[Tahap 1–3 — Game Form & Kesadaran Taktis]: Siswa mencoba permainan awal "${topik}", memahami aturan modifikasi, dan menemukan kebutuhan teknik/taktik.`
          : `[Persiapan Performance]: Guru mengingatkan indikator teknik, strategi tim, dan prinsip fair play pada "${topik}".`,
        mengaplikasi: `[Tahap 5 & 6 — Skill Execution & Performance]: Kelompok menerapkan keterampilan "${topik}" dalam ${game.inti} dengan peran aktif seluruh anggota tim.`,
        merefleksi: `[Pendinginan & Evaluasi]: Peregangan statis, refleksi 3-2-1 tentang sportivitas & taktik, pengukuran nadi pemulihan, dan doa penutup.`
      };
    }
  },
  sem: {
    nama: 'Sport Education Model (SEM)',
    forMeeting: (topik, game, pertNo, totalPert) => {
      if (pertNo === 1) {
        return {
          sintaksLabel: 'SEM — Fase 1 & 2 (Pembentukan Tim, Peran & Latihan Dasar)',
          memahami: `[Pembentukan Tim & Peran]: Siswa dibagi ke tim heterogen (kapten, pelatih teknik, pencatat skor, pengatur alat) untuk topik "${topik}".\n[Pengenalan Aturan]: Guru menjelaskan etika dan standar keselamatan.`,
          mengaplikasi: `[Latihan Pra-Musim]: Setiap tim berlatih teknik dasar "${topik}" dipandu lembar tugas gerak; siswa kemampuan rendah mendapat pendampingan pelatih sebaya.`,
          merefleksi: `[Refleksi Tim]: Kapten memimpin evaluasi singkat kesiapan tim dan kekompakan peran.`
        };
      }
      if (pertNo === 2 && totalPert >= 3) {
        return {
          sintaksLabel: 'SEM — Fase 3 (Kompetisi Formal & Peran Wasit/Statistik)',
          memahami: `[Briefing Pertandingan]: Guru memastikan jadwal rotasi tim bermain dan tim bertugas (wasit/pencatat fair play) untuk "${topik}".`,
          mengaplikasi: `[Pertandingan Antar-Tim]: Pelaksanaan ${game.inti} dengan rotasi peran aktif antara pemain, wasit, dan pencatat statistik.`,
          merefleksi: `[Evaluasi Fair Play]: Tim memberikan apresiasi kepada lawan yang paling sportif.`
        };
      }
      return {
        sintaksLabel: totalPert === 1 ? 'SEM — Lengkap (Festival Mini)' : 'SEM — Fase 4 (Festival Akhir & Penghargaan Fair Play)',
        memahami: totalPert === 1
          ? `[Pembentukan Tim & Aturan]: Siswa membentuk tim dengan peran (pemain, kapten, wasit) dan menyepakati aturan main "${topik}".`
          : `[Persiapan Festival Puncak]: Pemanasan tim dipimpin kapten masing-masing dengan fokus keselamatan dan kerja sama.`,
        mengaplikasi: `[Festival Puncak]: Seluruh tim bertanding secara inklusif dalam ${game.inti} serta menjalankan peran wasit dan pencatat skor secara jujur.`,
        merefleksi: `[Selebrasi & Apresiasi]: Penghargaan kategori Tim Paling Sportif, Tim Paling Kompak, dan refleksi pengalaman belajar.`
      };
    }
  },
  pbl: {
    nama: 'Problem Based Learning (PBL)',
    forMeeting: (topik, game, pertNo, totalPert) => {
      if (pertNo === 1) {
        return {
          sintaksLabel: 'PBL — Tahap 1 s.d. 3 (Orientasi Masalah Gerak & Penyelidikan)',
          memahami: `[Sintaks 1 — Orientasi Masalah]: Guru menyajikan masalah nyata terkait "${topik}" melalui demonstrasi/kasus.\n[Sintaks 2 — Mengorganisasi Belajar]: Siswa dibagi ke kelompok heterogen.`,
          mengaplikasi: `[Sintaks 3 — Penyelidikan Gerak]: Siswa menguji coba variasi gerak "${topik}" di lapangan untuk menemukan solusi paling efektif dan aman.`,
          merefleksi: `[Refleksi Pertemuan 1]: Kelompok mencatat temuan sementara tentang penyebab kesulitan gerak yang ditemukan.`
        };
      }
      if (pertNo === 2 && totalPert >= 3) {
        return {
          sintaksLabel: 'PBL — Tahap 3 & 4 (Uji Solusi & Modifikasi Aktivitas)',
          memahami: `[Ulasan Temuan]: Guru mengonfirmasi temuan awal siswa tentang "${topik}" dan memberi penguatan konsep biomekanika/kesehatan sederhana.`,
          mengaplikasi: `[Sintaks 3 & 4 — Uji Solusi]: Kelompok menerapkan solusi gerak melalui ${game.inti} sambil mencatat perkembangan capaian.`,
          merefleksi: `[Refleksi Pertemuan 2]: Diskusi kelompok mengenai efektivitas solusi yang dicoba.`
        };
      }
      return {
        sintaksLabel: totalPert === 1 ? 'PBL — Lengkap (5 Sintaks)' : 'PBL — Tahap 4 & 5 (Demonstrasi Solusi & Evaluasi)',
        memahami: totalPert === 1
          ? `[Sintaks 1–2 — Orientasi & Organisasi]: Guru menyajikan masalah nyata "${topik}" dan membagi siswa ke dalam kelompok diskusi gerak.`
          : `[Persiapan Demonstrasi]: Kelompok menyempurnakan demonstrasi solusi gerak/kasus "${topik}".`,
        mengaplikasi: `[Sintaks 4 — Menyajikan Hasil]: Kelompok mempraktikkan solusi "${topik}" melalui ${game.inti} dan mempresentasikan kesimpulannya.`,
        merefleksi: `[Sintaks 5 — Evaluasi]: Guru dan siswa menyimpulkan praktik terbaik "${topik}", pendinginan, dan doa penutup.`
      };
    }
  },
  pjbl: {
    nama: 'Project Based Learning (PjBL)',
    forMeeting: (topik, game, pertNo, totalPert) => {
      if (pertNo === 1) {
        return {
          sintaksLabel: 'PjBL — Tahap 1 s.d. 3 (Pertanyaan Mendasar & Rancangan Proyek)',
          memahami: `[Sintaks 1 — Pertanyaan Mendasar]: Guru memantik proyek terkait "${topik}".\n[Sintaks 2 — Desain Proyek]: Kelompok merancang konsep proyek.`,
          mengaplikasi: `[Sintaks 3 — Jadwal & Uji Coba Awal]: Siswa menyusun pembagian tugas dan mencoba draf gerak/rancangan awal di lapangan.`,
          merefleksi: `[Refleksi Pertemuan 1]: Kelompok mengecek kelengkapan rencana proyek untuk pertemuan berikutnya.`
        };
      }
      if (pertNo === 2 && totalPert >= 3) {
        return {
          sintaksLabel: 'PjBL — Tahap 4 (Pelaksanaan Proyek & Monitoring)',
          memahami: `[Penguatan Kriteria]: Guru mengingatkan rubrik keselamatan, kreativitas, dan kekompakan proyek "${topik}".`,
          mengaplikasi: `[Sintaks 4 — Monitoring Proyek]: Kelompok melatih dan menyempurnakan proyek melalui ${game.inti} dengan bimbingan guru.`,
          merefleksi: `[Refleksi Pertemuan 2]: Umpan balik antar-kelompok terhadap progres proyek.`
        };
      }
      return {
        sintaksLabel: totalPert === 1 ? 'PjBL — Lengkap (6 Sintaks)' : 'PjBL — Tahap 5 & 6 (Unjuk Karya & Evaluasi)',
        memahami: totalPert === 1
          ? `[Sintaks 1–3 — Perancangan Proyek]: Kelompok merancang produk/rangkaian gerak "${topik}" secara kolaboratif.`
          : `[Gladi Bersih]: Kelompok melakukan pemanasan dan persiapan akhir sebelum unjuk karya "${topik}".`,
        mengaplikasi: `[Sintaks 5 — Menguji Hasil / Unjuk Karya]: Kelompok menampilkan proyek "${topik}" yang dipadukan dengan ${game.inti}`,
        merefleksi: `[Sintaks 6 — Evaluasi Pengalaman]: Apresiasi karya terbaik, refleksi tantangan kerja tim, pendinginan, dan doa.`
      };
    }
  },
  coop: {
    nama: 'Cooperative Learning (Peer Teaching / STAD)',
    forMeeting: (topik, game, pertNo, totalPert) => {
      if (pertNo === 1) {
        return {
          sintaksLabel: 'Cooperative — Tahap 1 s.d. 3 (Presentasi, Tim Heterogen & Latihan)',
          memahami: `[Tahap 1 — Presentasi Konsep]: Guru mendemonstrasikan teknik kunci "${topik}" dan menjelaskan poin keselamatan.\n[Tahap 2 — Pengorganisasian Tim]: Siswa masuk ke kelompok heterogen (tutor sebaya).`,
          mengaplikasi: `[Tahap 3 — Belajar dalam Tim]: Siswa berpasangan saling mengamati dan mengoreksi gerak dasar "${topik}" menggunakan kartu ceklis.`,
          merefleksi: `[Refleksi Pertemuan 1]: Setiap pasangan menyampaikan 1 perbaikan gerak yang berhasil dicapai.`
        };
      }
      return {
        sintaksLabel: totalPert === 1 ? 'Cooperative — Lengkap (5 Tahap)' : 'Cooperative — Tahap 4 & 5 (Uji Keterampilan & Rekognisi Tim)',
        memahami: totalPert === 1
          ? `[Tahap 1–2 — Demonstrasi & Tim]: Guru mendemonstrasikan "${topik}" dan membagi tim heterogen untuk saling melatih.`
          : `[Review Tim]: Kelompok melakukan pemanasan bersama dan memastikan seluruh anggota siap uji keterampilan "${topik}".`,
        mengaplikasi: `[Tahap 4 — Evaluasi Keterampilan]: Kelompok mempraktikkan "${topik}" dalam ${game.inti} di mana skor tim dihitung dari kemajuan seluruh anggota.`,
        merefleksi: `[Tahap 5 — Rekognisi Tim & Refleksi]: Penghargaan bagi kelompok dengan peningkatan rata-rata terbaik, pendinginan, dan doa penutup.`
      };
    }
  }
};

const GAME_BANK = {
  invasi_modifikasi: {
    nama: 'Permainan Invasi Modifikasi (4v4 Target Zone)',
    model: 'Teaching Games for Understanding (TGfU) & Modifikasi Inklusif',
    media: 'Bola basket/futsal/bola karet ringan, rompi tim, cone pembatas zona, peluit.',
    inti: 'Permainan "4v4 Target Zone": Tim berusaha mengoper bola ke zona target lawan; poin ekstra diberikan jika semua anggota tim sempat menyentuh bola sebelum mencetak angka.',
    rendah: 'Menggunakan bola yang lebih ringan/lunak, aturan tanpa kontak fisik (non-contact), dan zona aman 2 detik bagi pembawa bola untuk mengambil keputusan operan.',
    lkpdA: 'Mencatat 5 kali keberhasilan operan berpasangan jarak dekat dan memberi tanda centang pada gambar posisi siap yang benar.'
  },
  sirkuit_kebugaran: {
    nama: 'Sirkuit Kebugaran Jasmani (Circuit Training 5 Pos)',
    model: 'Bergaya Hidup Aktif & Pemantauan Denyut Nadi',
    media: 'Matras, skipping/tali, cone, stopwatch/timer, kartu instruksi pos, lembar catat nadi.',
    inti: 'Sirkuit 5 Pos (30 detik kerja, 30 detik istirahat): Pos 1 Jumping Jack, Pos 2 Squat/Wall Sit, Pos 3 Push-up Modifikasi, Pos 4 Shuttle Run, Pos 5 Plank/Peregangan.',
    rendah: 'Durasi kerja disesuaikan menjadi 20 detik atau repetisi target pribadi, serta disediakan opsi modifikasi ringan (misal push-up bertumpu lutut).',
    lkpdA: 'Mencatat denyut nadi istirahat, nadi setelah sirkuit, dan memilih 1 pos yang dirasa paling melatih kekuatan.'
  },
  net_modifikasi: {
    nama: 'Permainan Net Modifikasi (Voli / Bulu Tangkis Adaptif)',
    model: 'Pendekatan Taktis & Modifikasi Alat/Tinggi Net',
    media: 'Net/tali rafia ketinggian adaptif, bola voli ringan/plastik atau kok & raket.',
    inti: 'Permainan "Net 3 Sentuhan": Tim berupaya mengembalikan bola melewati net dengan maksimal 3 sentuhan; boleh 1 kali pantul di lantai untuk menjaga reli tetap hidup.',
    rendah: 'Tinggi net diturunkan, diizinkan menangkap-lalu-mengoper pada sentuhan pertama, serta menggunakan bola lebih ringan agar tidak sakit di lengan.',
    lkpdA: 'Melakukan 5 kali servis bawah/passing berpasangan melewati tali rendah dan menandai posisi kaki tumpu.'
  },
  estafet_atletik: {
    nama: 'Estafet Atletik & Kelincahan (Shuttle & Sprint)',
    model: 'Cooperative Learning & Tantangan Tim Berjenjang',
    media: 'Cone zig-zag, tongkat estafet/pipa paralon ringan, rintangan rendah, stopwatch.',
    inti: 'Permainan "Estafet Kombinasi": Tiap tim berlomba melakukan lari zig-zag, lompat melewati rintangan rendah, dan menyerahkan tongkat estafet dengan teknik yang benar.',
    rendah: 'Jarak lintasan dan tinggi rintangan disesuaikan per jalur; fokus pada teknik ayunan lengan dan pendaratan dua kaki yang aman.',
    lkpdA: 'Mengurutkan 3 fase lari/lompat (awalan – pelaksanaan – akhiran) dan mencatat waktu tempuh tim.'
  },
  irama_kreasi: {
    nama: 'Senam Irama & Kreasi Gerak Kelompok',
    model: 'Project-Based Learning (PjBL) & Ekspresi Gerak Ritmis',
    media: 'Speaker portabel/musik ketukan 4/4, kartu pola langkah kaki & ayunan lengan.',
    inti: 'Kreasi Rangkaian Gerak 4×8 Hitungan: Kelompok merangkai 4 gerakan dasar langkah kaki dan ayunan lengan mengikuti ketukan musik secara serempak.',
    rendah: 'Disediakan kartu panduan urutan gerak visual (4 langkah tetap) dengan tempo musik sedang agar siswa mudah mengikuti ketukan.',
    lkpdA: 'Menuliskan urutan 4 gerakan kelompok beserta jumlah hitungan dan menilai kekompakan diri.'
  },
  simulasi_p3k: {
    nama: 'Simulasi P3K, Gizi Seimbang & Studi Kasus Sehat',
    model: 'Problem Based Learning (PBL) & Role Playing Kesehatan',
    media: 'Kotak P3K sederhana (perban elastis, kasa, es/kompres, plester), kartu kasus cedera/menu gizi.',
    inti: 'Simulasi Tanggap Cedera & Menu Sehat: Kelompok mempraktikkan langkah RICE (Rest, Ice, Compression, Elevation) pada simulasi keseleo atau menyusun menu gizi seimbang remaja.',
    rendah: 'Diberikan kartu langkah bergambar (urutan 1–4) sebagai panduan saat memperagakan penanganan cedera atau memilih kartu makanan bergizi.',
    lkpdA: 'Memasangkan 4 jenis cedera ringan dengan tindakan pertolongan pertama yang tepat pada lembar kerja.'
  },
  pos_keterampilan: {
    nama: 'Pos Latihan Keterampilan Berpasangan (Peer Teaching)',
    model: 'Cooperative Learning & Scaffolding Berjenjang',
    media: 'Kartu ceklis teknik gerak, bola/matras/alat praktik sesuai materi, cone penanda.',
    inti: 'Latihan Berpasangan "Amati & Bantu": Siswa A mempraktikkan gerak, Siswa B mengamati menggunakan kartu ceklis 3 indikator lalu bergantian peran.',
    rendah: 'Pasangan difokuskan pada 1–2 indikator gerak utama saja (misal posisi kaki dan arah pandangan) dengan jarak latihan lebih dekat.',
    lkpdA: 'Memberi tanda centang pada 3 indikator gerak rekan berpasangan dan menuliskan 1 saran positif.'
  },
  turnamen_fairplay: {
    nama: 'Turnamen Mini & Penghargaan Fair Play',
    model: 'Sport Education Model (SEM) & Evaluasi Autentik',
    media: 'Papan skor mini, kartu penilaian fair play, rompi tim, peluit wasit siswa.',
    inti: 'Turnamen Mini 5 Menit/Babak: Tim bertanding secara bergiliran sementara tim lain bertugas sebagai wasit, pencatat skor, dan penilai poin sportivitas.',
    rendah: 'Poin tim tidak hanya dari gol/angka, melainkan 50% berasal dari poin sportivitas, komunikasi positif, dan partisipasi seluruh anggota.',
    lkpdA: 'Mengisi lembar observasi sportivitas tim lawan dan menuliskan 1 sikap fair play yang paling menonjol.'
  }
};

// ============================================================
// DATA KALENDER: JP/MINGGU & LIBUR SKB 3 MENTERI 2027
// ============================================================
const PERMEN_JP_MINGGU = {
  pjok: { '7': 3, '8': 3, '9': 3 }
};

// SKB 3 Menteri Nomor 1205/2026, Nomor 3/2026, Nomor 2/2026 (Resmi Setneg RI)
const LIBUR_SKB_2027 = {
  '2027-01-01': { jenis: 'Libur Nasional', ket: 'Tahun Baru 2027 Masehi' },
  '2027-01-05': { jenis: 'Libur Nasional', ket: 'Isra Mikraj Nabi Muhammad saw. 1448 H' },
  '2027-02-05': { jenis: 'Cuti Bersama', ket: 'Cuti Bersama Tahun Baru Imlek 2578' },
  '2027-02-06': { jenis: 'Libur Nasional', ket: 'Tahun Baru Imlek 2578 Kongzili' },
  '2027-03-08': { jenis: 'Libur Nasional', ket: 'Hari Suci Nyepi Tahun Baru Saka 1949' },
  '2027-03-09': { jenis: 'Cuti Bersama', ket: 'Cuti Bersama Idulfitri 1448 H' },
  '2027-03-10': { jenis: 'Libur Nasional', ket: 'Hari Raya Idulfitri 1448 Hijriah' },
  '2027-03-11': { jenis: 'Libur Nasional', ket: 'Hari Raya Idulfitri 1448 Hijriah' },
  '2027-03-12': { jenis: 'Cuti Bersama', ket: 'Cuti Bersama Idulfitri 1448 H' },
  '2027-03-15': { jenis: 'Cuti Bersama', ket: 'Cuti Bersama Idulfitri 1448 H' },
  '2027-03-25': { jenis: 'Cuti Bersama', ket: 'Cuti Bersama Wafat Yesus Kristus' },
  '2027-03-26': { jenis: 'Libur Nasional', ket: 'Wafat Yesus Kristus' },
  '2027-03-28': { jenis: 'Libur Nasional', ket: 'Hari Kebangkitan Yesus Kristus (Paskah)' },
  '2027-05-01': { jenis: 'Libur Nasional', ket: 'Hari Buruh Internasional' },
  '2027-05-06': { jenis: 'Libur Nasional', ket: 'Kenaikan Yesus Kristus' },
  '2027-05-17': { jenis: 'Libur Nasional', ket: 'Hari Raya Iduladha 1448 Hijriah' },
  '2027-05-18': { jenis: 'Cuti Bersama', ket: 'Cuti Bersama Iduladha 1448 H' },
  '2027-05-19': { jenis: 'Cuti Bersama', ket: 'Cuti Bersama Waisak 2571 BE' },
  '2027-05-20': { jenis: 'Libur Nasional', ket: 'Hari Raya Waisak 2571 BE' },
  '2027-06-01': { jenis: 'Libur Nasional', ket: 'Hari Lahir Pancasila' },
  '2027-06-06': { jenis: 'Libur Nasional', ket: '1 Muharam Tahun Baru Islam 1449 H' },
  '2027-08-15': { jenis: 'Libur Nasional', ket: 'Maulid Nabi Muhammad saw.' },
  '2027-08-17': { jenis: 'Libur Nasional', ket: 'Proklamasi Kemerdekaan RI' },
  '2027-12-24': { jenis: 'Cuti Bersama', ket: 'Cuti Bersama Kelahiran Yesus Kristus' },
  '2027-12-25': { jenis: 'Libur Nasional', ket: 'Kelahiran Yesus Kristus (Natal)' },
  '2027-12-26': { jenis: 'Libur Nasional', ket: 'Isra Mikraj Nabi Muhammad saw. 1449 H' }
};

// ============================================================
// DATA RAPOR KURIKULUM MERDEKA SMP FASE D (PJOK)
// ============================================================
const RAPOR_MAPEL_ORDER = ['pjok'];

const AGAMA_LIST = ['Islam', 'Kristen', 'Katolik', 'Hindu', 'Buddha', 'Konghucu'];

const RAPOR_EKSKUL_DEFAULT = [
  { kegiatan: 'Pendidikan Kepramukaan', predikat: 'Baik', keterangan: 'Aktif mengikuti kegiatan latihan rutin dan menunjukkan sikap kerja sama serta kepemimpinan.' },
  { kegiatan: 'Ekstrakurikuler Olahraga / PMR', predikat: 'Baik', keterangan: 'Berpartisipasi aktif, menjaga sportivitas, dan mengembangkan kebugaran jasmani.' }
];
