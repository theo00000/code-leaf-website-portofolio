/**
 * Satu sumber kebenaran untuk identitas dan kontak.
 * Nomor WhatsApp, email, dan nama perusahaan tidak boleh ditulis ulang
 * di komponen mana pun. Kalau nomornya ganti, hanya file ini yang disentuh.
 */
export const site = {
    name: 'Code Leaf',
    tagline: 'Software house untuk sistem internal, mobile, IoT, dan machine learning',
    url: 'https://codeleaf.id',

    // Format internasional, tanpa tanda plus dan tanpa spasi.
    whatsapp: '62XXXXXXXXXXX',
    email: 'halo@codeleaf.id',
    city: 'Probolinggo, Jawa Timur',

    responseTime: '1 hari kerja',
} as const;

/**
 * Membuat tautan WhatsApp dengan pesan yang sudah terisi.
 *
 * Pesan bawaan bikin calon klien tidak perlu mikir mau nulis apa, dan lo
 * langsung tahu dia datang dari bagian mana. Isinya beda per tombol, jadi
 * CTA di kartu ERP tidak sama dengan CTA di hero.
 */
export function waLink(message?: string): string {
    const base = `https://wa.me/${site.whatsapp}`;
    if (!message) return base;
    return `${base}?text=${encodeURIComponent(message)}`;
}