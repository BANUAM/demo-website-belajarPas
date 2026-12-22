import { LearningPersona, LearningStyleId, QuizQuestion } from "@/types/quiz";

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    category: "Menyerap Materi Baru",
    question: "Pas dosen atau guru lagi jelasin materi baru yang cukup rumit, cara apa yang paling bikin kamu cepat nyambung?",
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
      {
        id: "q1-d",
        label: "Bikin poin-poin terstruktur dari definisi sampai kesimpulannya.",
        style: "analitis",
      },
    ],
  },
  {
    id: 2,
    category: "Persiapan Ujian",
    question: "H-3 sebelum UTS, UAS, atau UTBK, strategi belajar andalanmu biasanya seperti apa?",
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
      {
        id: "q2-d",
        label: "Bikin jadwal belajar per bab pakai checklist dan target jam yang jelas.",
        style: "analitis",
      },
    ],
  },
  {
    id: 3,
    category: "Mengingat Informasi",
    question: "Kalau harus hafal konsep penting atau rumus, trik apa yang paling ampuh buatmu?",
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
      {
        id: "q3-d",
        label: "Pahami logika asal-usul rumusnya dulu baru diringkas jadi cheat sheet.",
        style: "analitis",
      },
    ],
  },
  {
    id: 4,
    category: "Suasana Belajar",
    question: "Spot dan suasana belajar kayak gimana yang paling bikin kamu masuk ke 'flow state'?",
    options: [
      {
        id: "q4-a",
        label: "Meja rapi dengan pencahayaan bagus, sticky notes estetik, dan layar bersih.",
        style: "visual",
      },
      {
        id: "q4-b",
        label: "Sambil dengerin lo-fi/instrumental atau belajar bareng di kafe yang hidup.",
        style: "auditori",
      },
      {
        id: "q4-c",
        label: "Tempat yang fleksibel biar bisa pindah posisi, jalan sebentar, atau gerak.",
        style: "kinestetik",
      },
      {
        id: "q4-d",
        label: "Ruangan tenang, minim distraksi, lengkap dengan timer Pomodoro.",
        style: "analitis",
      },
    ],
  },
  {
    id: 5,
    category: "Kerja Kelompok & Tugas",
    question: "Waktu dapet tugas kelompok di kelas atau organisasi kampus, peran apa yang paling sering kamu ambil?",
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
      {
        id: "q5-d",
        label: "Project manager: bagi jobdesk, susun timeline, dan rapihin dokumen akhir.",
        style: "analitis",
      },
    ],
  },
  {
    id: 6,
    category: "Menghadapi Kebosanan",
    question: "Kalau materi pelajaran atau jurnal kuliah terasa super ngebosenin, kamu ngatasinnya gimana?",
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
      {
        id: "q6-d",
        label: "Pecah materi jadi bagian-bagian kecil (micro-goals) biar cepat dicentang.",
        style: "analitis",
      },
    ],
  },
  {
    id: 7,
    category: "Format Catatan Favorit",
    question: "Kalau orang lain minjem catatanmu, kira-kira bentuknya bakal kelihatan kayak apa?",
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
      {
        id: "q7-d",
        label: "Super rapi pakai bullet points, numbering, tabel perbandingan, dan ringkasan.",
        style: "analitis",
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
      {
        id: "q8-d",
        label: "Semua target di to-do list hari ini berhasil tercentang tuntas.",
        style: "analitis",
      },
    ],
  },
];

export const LEARNING_PERSONAS: Record<LearningStyleId, LearningPersona> = {
  visual: {
    id: "visual",
    title: "Visual Explorer",
    subtitle: "Si Peta Pikiran",
    badge: "Visual & Spasial",
    color: "#6366f1",
    accentBg: "from-indigo-500 to-violet-600",
    description:
      "Otak kamu memproses informasi paling cepat lewat gambar, warna, tata letak, dan pola visual. Kamu gampang ingat letak catatan dan suka melihat gambaran besar sebelum masuk ke detail.",
    strengths: [
      "Cepat menangkap hubungan antar konsep lewat diagram",
      "Kreatif dalam merangkum materi menjadi mind map estetik",
      "Peka terhadap detail visual dan presentasi",
    ],
    tips: [
      "Gunakan color-coding (maksimal 3-4 warna stabilo) untuk membedakan definisi, rumus, dan contoh.",
      "Ubah bab teks yang panjang menjadi flowchart atau mind map 1 halaman sebelum ujian.",
      "Manfaatkan video pembelajaran visual dan flashcard bergambar saat review cepat.",
      "Duduk di posisi yang jelas melihat papan tulis atau slide agar fokusmu tidak terpecah.",
    ],
    recommendedTools: ["Canva", "Excalidraw", "Notion", "YouTube Edu"],
  },
  auditori: {
    id: "auditori",
    title: "Audio & Story Learner",
    subtitle: "Si Pendengar Tajam",
    badge: "Auditori & Verbal",
    color: "#0ea5e9",
    accentBg: "from-sky-500 to-cyan-600",
    description:
      "Kamu paling mudah paham ketika mendengar penjelasan secara lisan, berdiskusi, atau mengubah materi menjadi cerita. Mengucapkan konsep dengan suaramu sendiri bikin ingatanmu jauh lebih kuat.",
    strengths: [
      "Tangkas menangkap inti pembicaraan di kelas atau seminar",
      "Jago menjelaskan ulang materi kompleks dengan bahasa santai",
      "Nyaman belajar lewat diskusi kelompok dan tanya jawab",
    ],
    tips: [
      "Terapkan Teknik Feynman: jelaskan ulang materi yang baru dipelajari seolah sedang mengajar teman.",
      "Rekam ringkasan materi 2-3 menit di HP lalu dengarkan ulang saat perjalanan ke sekolah/kampus.",
      "Gunakan musik instrumental atau lo-fi tanpa lirik agar tidak mengganggu pemrosesan kata di otak.",
      "Cari study buddy untuk sesi tanya-jawab lisan H-3 sebelum ujian.",
    ],
    recommendedTools: ["Voice Notes", "Spotify Lo-Fi", "Discord Study", "Podcast Edu"],
  },
  kinestetik: {
    id: "kinestetik",
    title: "Hands-On Builder",
    subtitle: "Si Eksekutor Praktis",
    badge: "Kinestetik & Praktik",
    color: "#f97316",
    accentBg: "from-orange-500 to-rose-500",
    description:
      "Membaca teori terlalu lama bikin kamu cepat bosan. Kamu baru benar-benar paham ketika langsung mencoba, latihan soal, simulasi, atau mengaitkan materi dengan proyek nyata.",
    strengths: [
      "Belajar super cepat lewat trial-and-error dan praktik langsung",
      "Tahan banting mengerjakan latihan soal dan studi kasus",
      "Enerjik dan solutif saat mengerjakan proyek lapangan",
    ],
    tips: [
      "Jangan habiskan waktu hanya membaca buku—langsung lompat ke latihan soal setelah 15 menit baca konsep dasar.",
      "Gunakan teknik Pomodoro (25 menit fokus, 5 menit gerak/stretching) agar energimu tetap terjaga.",
      "Catat poin penting dengan menulis tangan atau pakai flashcard fisik yang bisa dipegang.",
      "Ubah materi teori menjadi mini-project atau simulasi kasus nyata supaya langsung nempel.",
    ],
    recommendedTools: ["Quizizz / Anki", "Pomodoro Timer", "Bank Soal", "Lab / Sandbox"],
  },
  analitis: {
    id: "analitis",
    title: "Structured Strategist",
    subtitle: "Si Perencana Rapi",
    badge: "Analitis & Terstruktur",
    color: "#10b981",
    accentBg: "from-emerald-500 to-teal-600",
    description:
      "Kamu suka keteraturan, logika yang jelas, dan sistem belajar yang terukur. Kamu paling nyaman ketika materi tersusun rapi dari konsep dasar hingga kesimpulan, lengkap dengan target yang jelas.",
    strengths: [
      "Konsisten mengatur jadwal belajar dan deadline tugas",
      "Kuat dalam menganalisis pola, logika, dan struktur argumen",
      "Catatan rapi dan mudah direview kembali kapan saja",
    ],
    tips: [
      "Buat checklist topik per minggu dan pecah tugas besar menjadi sub-tugas berdurasi 30-45 menit.",
      "Gunakan metode Cornell Notes: bagi halaman jadi kolom kata kunci, catatan inti, dan ringkasan bawah.",
      "Lakukan active recall terjadwal (H+1, H+3, H+7) untuk mengunci materi di memori jangka panjang.",
      "Sisihkan 10 menit di akhir hari untuk mengevaluasi progres dan merapikan target esok hari.",
    ],
    recommendedTools: ["Notion / Obsidian", "Google Calendar", "Forest App", "Cornell Notes"],
  },
};

export const STYLE_LABELS: Record<LearningStyleId, string> = {
  visual: "Visual",
  auditori: "Auditori",
  kinestetik: "Kinestetik",
  analitis: "Analitis",
};
