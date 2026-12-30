export interface NavLinkItem {
  id: string;
  label: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export type ProgramIconKey = 'science' | 'language' | 'entrepreneurship';

export interface ProgramItem {
  id: string;
  icon: ProgramIconKey;
  title: string;
  description: string;
}

export type FacilityIconKey =
  | 'scienceLab'
  | 'computerLab'
  | 'library'
  | 'sportsField'
  | 'classroom'
  | 'prayerRoom';

export interface FacilityItem {
  id: string;
  icon: FacilityIconKey;
  title: string;
  description: string;
}

export interface RegistrationStep {
  number: string;
  title: string;
  description: string;
}

export const SITE_TEXT = {
  schoolName: 'SMA Nusa Cendekia',
  city: 'Pekalongan, Jawa Tengah',
  tagline: 'Berpikir Jernih, Berkarya Nyata',
  footerDisclaimer:
    'SMA Nusa Cendekia adalah sekolah fiktif untuk contoh tampilan. Dibuat oleh Mizumoto Creative Studio.',
  demoWaNote:
    'Demo: tombol ini tersambung ke WhatsApp Mizumoto Creative Studio.',
  whatsappCta: 'Hubungi via WhatsApp',
  whatsappAriaLabel: 'Hubungi via WhatsApp (buka di tab baru)',
  openMenuAriaLabel: 'Buka menu navigasi',
  closeMenuAriaLabel: 'Tutup menu navigasi',
  homeAriaLabel: 'Kembali ke beranda SMA Nusa Cendekia',
  navAriaLabel: 'Navigasi utama',
  footerNavAriaLabel: 'Navigasi kaki halaman',
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'tentang', label: 'Tentang' },
  { id: 'program', label: 'Program' },
  { id: 'fasilitas', label: 'Fasilitas' },
  { id: 'pendaftaran', label: 'Pendaftaran' },
  { id: 'kontak', label: 'Kontak' },
];

export const HERO_CONTENT = {
  eyebrow: 'SMA Nusa Cendekia • Pekalongan',
  headline: 'Tempat siswa belajar berpikir jernih dan berkarya nyata',
  intro:
    'SMA swasta di Pekalongan dengan ruang kelas lega dan jumlah siswa terbatas, guru yang dekat dengan siswa, serta program yang menyiapkan langkah setelah lulus.',
  primaryCta: 'Hubungi via WhatsApp',
  secondaryCta: 'Lihat Program',
  image: '/images/hero.webp?v=2',
  imageAlt:
    'Suasana kegiatan belajar di ruang kelas SMA yang lega dan terang oleh cahaya jendela, terlihat seorang guru menjelaskan di depan papan tulis putih kepada para siswa yang duduk rapi',
  illustrationAriaLabel:
    'Ilustrasi geometris abstrak bertema pendidikan dan pertumbuhan siswa',
} as const;

export const ABOUT_CONTENT = {
  heading: 'Tentang Kami',
  text: 'SMA Nusa Cendekia adalah sekolah menengah atas swasta di Pekalongan. Kami percaya siswa belajar paling baik di kelas yang tidak terlalu ramai, bersama guru yang mengenal mereka satu per satu.',
  visionLabel: 'Visi Sekolah',
  vision:
    'Melahirkan lulusan yang berpikir jernih, berkarakter, dan siap berkarya di masyarakat.',
  stats: [
    { value: '2012', label: 'Mulai beroperasi' },
    { value: '24', label: 'Guru dan staf pengajar' },
    { value: 'Maks. 24', label: 'Siswa per kelas' },
  ] satisfies StatItem[],
} as const;

export const PROGRAMS_CONTENT = {
  heading: 'Program Pendidikan',
  intro:
    'Tiga fokus pembelajaran untuk membantu siswa membangun pemahaman, keterampilan, dan kebiasaan baik.',
  items: [
    {
      id: 'sains-teknologi',
      icon: 'science',
      title: 'Sains dan Teknologi',
      description:
        'Belajar lewat percobaan dan proyek, dari praktikum sampai pengenalan pemrograman.',
    },
    {
      id: 'bahasa-komunikasi',
      icon: 'language',
      title: 'Bahasa dan Komunikasi',
      description:
        'Melatih menulis, berdebat, dan presentasi dalam bahasa Indonesia dan Inggris.',
    },
    {
      id: 'kewirausahaan-karakter',
      icon: 'entrepreneurship',
      title: 'Kewirausahaan dan Karakter',
      description:
        'Proyek usaha kecil dan kegiatan kepemimpinan yang dikelola siswa.',
    },
  ] satisfies ProgramItem[],
} as const;

export const FACILITIES_CONTENT = {
  heading: 'Fasilitas Sekolah',
  intro:
    'Ruang belajar yang sederhana, terawat, dan mendukung kegiatan harian siswa.',
  items: [
    {
      id: 'lab-ipa',
      icon: 'scienceLab',
      title: 'Laboratorium IPA',
      description: 'Praktikum dengan peralatan yang cukup untuk satu kelas.',
    },
    {
      id: 'lab-komputer',
      icon: 'computerLab',
      title: 'Laboratorium Komputer',
      description: 'Komputer untuk belajar pemrograman dan desain.',
    },
    {
      id: 'perpustakaan',
      icon: 'library',
      title: 'Perpustakaan',
      description: 'Ruang baca yang tenang dengan koleksi buku dan referensi.',
    },
    {
      id: 'lapangan-olahraga',
      icon: 'sportsField',
      title: 'Lapangan Olahraga',
      description: 'Lapangan serbaguna untuk olahraga dan upacara.',
    },
    {
      id: 'ruang-kelas',
      icon: 'classroom',
      title: 'Ruang Kelas Nyaman',
      description: 'Kelas dengan sirkulasi udara baik dan cahaya cukup.',
    },
    {
      id: 'ruang-ibadah',
      icon: 'prayerRoom',
      title: 'Ruang Ibadah',
      description: 'Tempat ibadah yang bersih dan mudah dijangkau.',
    },
  ] satisfies FacilityItem[],
} as const;

export const REGISTRATION_CONTENT = {
  heading: 'Alur Pendaftaran',
  intro:
    'Empat langkah sederhana untuk mengenal sekolah kami dan memulai proses pendaftaran.',
  steps: [
    {
      number: '1',
      title: 'Hubungi admin',
      description: 'Tanyakan informasi lewat WhatsApp.',
    },
    {
      number: '2',
      title: 'Kunjungi sekolah',
      description: 'Lihat fasilitas dan bertemu guru.',
    },
    {
      number: '3',
      title: 'Serahkan berkas',
      description:
        'Berkas diserahkan langsung di sekolah, tidak diunggah lewat website.',
    },
    {
      number: '4',
      title: 'Konfirmasi',
      description: 'Admin mengonfirmasi dan menjelaskan langkah berikutnya.',
    },
  ] satisfies RegistrationStep[],
} as const;

export const CONTACT_CONTENT = {
  heading: 'Kontak',
  intro:
    'Silakan hubungi kami untuk pertanyaan seputar kegiatan belajar, kunjungan sekolah, atau pendaftaran siswa baru.',
  addressLabel: 'Alamat',
  address:
    'Jl. Contoh Pendidikan No. 1, Pekalongan, Jawa Tengah (alamat fiktif untuk contoh)',
  hoursLabel: 'Jam Layanan',
  hours: 'Senin sampai Jumat, 07.30 sampai 15.00 WIB',
  whatsappCta: 'Hubungi via WhatsApp',
  formTitle: 'Kirim Pesan',
  fields: {
    name: {
      label: 'Nama',
      placeholder: 'Masukkan nama lengkap Anda',
      requiredError: 'Mohon isi nama Anda.',
    },
    whatsapp: {
      label: 'Nomor WhatsApp',
      placeholder: 'Contoh: 081234567890',
      requiredError: 'Mohon isi nomor WhatsApp Anda.',
      invalidError: 'Mohon masukkan nomor WhatsApp yang valid (minimal 8 digit).',
    },
    message: {
      label: 'Pesan',
      placeholder: 'Tuliskan pertanyaan atau kebutuhan Anda',
      requiredError: 'Mohon tuliskan pesan Anda.',
    },
  },
  submitLabel: 'Kirim Pesan',
  fallback: {
    notice:
      'Jika tab WhatsApp tidak terbuka otomatis, salin nomor berikut atau tekan tombol untuk membuka WhatsApp langsung.',
    copyLabel: 'Salin nomor',
    copiedLabel: 'Nomor disalin',
    openLinkLabel: 'Buka WhatsApp',
    copyError: 'Gagal menyalin otomatis. Silakan salin nomor di atas secara manual.',
  },
} as const;
