import { LearningPersona, LearningStyleId, QuizQuestion } from "@/types/quiz";

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    category: "Menyerap Materi Baru",
    question:
      "Pas dosen atau guru lagi jelasin materi baru yang cukup rumit, cara apa yang paling bikin kamu cepat nyambung?",
    options: [
      {
        id: "q1-a",
        label: "Liat diagram, infografis, atau coret-coretan skema di papan/slide.",
        style: "visual",
      },
      {
        id: "q1-b",
        label: "Dengerin penjelasan langsung sambil nyimak intonasi & cerita contohnya.",
        style: "auditori",
      },
      {
        id: "q1-c",
        label: "Langsung nyobain contoh soal atau praktik sendiri di laptop/buku.",
        style: "kinestetik",
      },
    ],
  },
  {
    id: 2,
    category: "Persiapan Ujian",
    question:
      "H-3 sebelum UTS, UAS, atau UTBK, strategi belajar andalanmu biasanya seperti apa?",
    options: [
      {
        id: "q2-a",
        label: "Review catatan warna-warni, mind map, atau nonton video animasi materi.",
        style: "visual",
      },
      {
        id: "q2-b",
        label: "Ngajarin ulang materi ke teman (atau ngomong sendiri) biar makin nempel.",
        style: "auditori",
      },
      {
        id: "q2-c",
        label: "Babat habis bank soal dan tryout biar kebiasa sama pola pertanyaannya.",
        style: "kinestetik",
      },
    ],
  },
  {
    id: 3,
    category: "Mengingat Informasi",
    question:
      "Kalau harus hafal konsep penting atau rumus, trik apa yang paling ampuh buatmu?",
    options: [
      {
        id: "q3-a",
        label: "Ngebayangin posisi gambar atau warna stabilo di halaman buku.",
        style: "visual",
      },
      {
        id: "q3-b",
        label: "Bikin singkatan unik atau ngulangin ucapannya dengan suara pelan.",
        style: "auditori",
      },
      {
        id: "q3-c",
        label: "Nulis ulang berkali-kali sambil ngerjain kasus nyata.",
        style: "kinestetik",
      },
    ],
  },
  {
    id: 4,
    category: "Suasana Belajar",
    question:
      "Spot dan suasana belajar kayak gimana yang paling bikin kamu masuk ke 'flow state'?",
    options: [
      {
        id: "q4-a",
        label: "Meja rapi dengan pencahayaan bagus, sticky notes estetik, dan layar bersih.",
        style: "visual",
      },
      {
        id: "q4-b",
        label: "Sambil dengerin lo-fi/instrumental atau belajar bareng di tempat yang hidup.",
        style: "auditori",
      },
      {
        id: "q4-c",
        label: "Tempat yang fleksibel biar bisa pindah posisi, jalan sebentar, atau gerak.",
        style: "kinestetik",
      },
    ],
  },
  {
    id: 5,
    category: "Kerja Kelompok & Tugas",
    question:
      "Waktu dapet tugas kelompok di kelas atau organisasi kampus, peran apa yang paling sering kamu ambil?",
    options: [
      {
        id: "q5-a",
        label: "Desain slide presentasi, bikin mockup, atau visualisasi data biar kece.",
        style: "visual",
      },
      {
        id: "q5-b",
        label: "Jadi presenter atau moderator diskusi karena enak ngejelasin ke orang.",
        style: "auditori",
      },
      {
        id: "q5-c",
        label: "Eksekutor teknis: bikin prototipe, ngoding, atau turun langsung ke lapangan.",
        style: "kinestetik",
      },
    ],
  },
  {
    id: 6,
    category: "Menghadapi Kebosanan",
    question:
      "Kalau materi pelajaran atau jurnal kuliah terasa super ngebosenin, kamu ngatasinnya gimana?",
    options: [
      {
        id: "q6-a",
        label: "Cari video YouTube dengan visual keren yang bahas topik yang sama.",
        style: "visual",
      },
      {
        id: "q6-b",
        label: "Diskusi sama teman atau cari podcast yang ngebahas topiknya secara santai.",
        style: "auditori",
      },
      {
        id: "q6-c",
        label: "Break 5 menit buat stretching, lalu lanjut dengan tantangan soal cepat.",
        style: "kinestetik",
      },
    ],
  },
  {
    id: 7,
    category: "Format Catatan Favorit",
    question:
      "Kalau orang lain minjem catatanmu, kira-kira bentuknya bakal kelihatan kayak apa?",
    options: [
      {
        id: "q7-a",
        label: "Penuh panah, kotak highlight, sketsa kecil, dan warna berbeda tiap topik.",
        style: "visual",
      },
      {
        id: "q7-b",
        label: "Singkat aja, kadang malah lebih sering rekam voice note atau simpan link audio.",
        style: "auditori",
      },
      {
        id: "q7-c",
        label: "Banyak coretan latihan, langkah percobaan, dan contoh kasus praktis.",
        style: "kinestetik",
      },
    ],
  },
  {
    id: 8,
    category: "Evaluasi Diri",
    question: "Setelah selesai belajar 1 sesi, kamu merasa paling puas kalau...",
    options: [
      {
        id: "q8-a",
        label: "Bisa ngebayangin gambaran besar (big picture) materinya di kepala.",
        style: "visual",
      },
      {
        id: "q8-b",
        label: "Bisa ngejelasin ulang isi materinya ke orang lain tanpa gagap.",
        style: "auditori",
      },
      {
        id: "q8-c",
        label: "Berhasil nyelesain latihan atau bikin sesuatu yang jalan dari nol.",
        style: "kinestetik",
      },
    ],
  },
];

export const LEARNING_PERSONAS: Record<LearningStyleId, LearningPersona> = {
  visual: {
    id: "visual",
    title: "Visual",
    subtitle: "Si Peta Pikiran",
    badge: "Gaya Belajar Visual",
    accentBg: "from-indigo-500 to-violet-600",
    description:
      "Otak kamu memproses informasi paling cepat lewat gambar, warna, diagram, dan tata letak. Kamu gampang ingat letak catatan dan suka melihat gambaran besar sebelum masuk ke detail.",
    tips: [
      "Gunakan color-coding (3-4 warna stabilo) untuk membedakan definisi, rumus, dan contoh.",
      "Ubah bab teks yang panjang menjadi mind map atau flowchart 1 halaman sebelum ujian.",
      "Manfaatkan video pembelajaran visual dan flashcard bergambar saat review cepat.",
      "Rapikan area meja belajarmu agar fokus visualmu tidak terpecah oleh distraksi.",
    ],
  },
  auditori: {
    id: "auditori",
    title: "Auditori",
    subtitle: "Si Pendengar Tajam",
    badge: "Gaya Belajar Auditori",
    accentBg: "from-sky-500 to-cyan-600",
    description:
      "Kamu paling mudah paham ketika mendengar penjelasan secara lisan, berdiskusi, atau mengubah materi menjadi cerita. Mengucapkan konsep dengan suaramu sendiri bikin ingatanmu jauh lebih kuat.",
    tips: [
      "Terapkan Teknik Feynman: jelaskan ulang materi dengan suara lantang seolah mengajar teman.",
      "Rekam ringkasan materi 2-3 menit di HP lalu dengarkan ulang saat perjalanan.",
      "Gunakan musik instrumental atau lo-fi tanpa lirik agar pemrosesan kata tetap fokus.",
      "Ajak teman diskusi atau sesi tanya-jawab lisan H-3 sebelum UTS/UAS/UTBK.",
    ],
  },
  kinestetik: {
    id: "kinestetik",
    title: "Kinestetik",
    subtitle: "Si Eksekutor Praktis",
    badge: "Gaya Belajar Kinestetik",
    accentBg: "from-orange-500 to-rose-500",
    description:
      "Membaca teori terlalu lama bikin kamu cepat bosan. Kamu baru benar-benar paham ketika langsung mencoba, mengerjakan latihan soal, simulasi, atau mengaitkan materi dengan praktik nyata.",
    tips: [
      "Jangan terlalu lama membaca teori—langsung kerjakan latihan soal setelah 15 menit baca konsep dasar.",
      "Pakai teknik Pomodoro (25 menit fokus, 5 menit stretching/jalan sebentar) biar energi tetap terjaga.",
      "Catat poin penting dengan menulis tangan atau gunakan flashcard fisik yang bisa dipegang.",
      "Ubah materi menjadi mini-project atau studi kasus nyata supaya langsung nempel.",
    ],
  },
};

export const STYLE_LABELS: Record<LearningStyleId, string> = {
  visual: "Visual",
  auditori: "Auditori",
  kinestetik: "Kinestetik",
};
