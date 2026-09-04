export type Project = {
  slug: string;
  title: string;
  /** Nama klien, atau "Proyek internal" kalau produk sendiri. */
  client: string;
  year: number;
  /** Masalah yang dihadapi klien, satu kalimat. */
  problem: string;
  /** Hasil yang terukur. Hindari kalimat pemasaran tanpa angka. */
  outcome: string;
  tags: string[];
  /** Isi hanya kalau halaman studi kasusnya benar-benar sudah ada. */
  href?: string;
};

export const PROJECTS: Project[] = [];
