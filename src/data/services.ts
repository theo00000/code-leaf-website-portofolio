/**
 * File ini berekstensi .ts, jadi TIDAK boleh berisi JSX.
 * Ikon disimpan sebagai kunci teks, lalu Services.tsx yang memetakan kunci
 * itu ke elemen SVG. Efek sampingnya bagus: data tetap murni dan bisa
 * dipindah ke CMS atau API nanti tanpa mengubah bentuknya.
 */
export type ServiceIcon = 'mobile' | 'erp' | 'iot' | 'ai';

export type ServiceTone = 'tone-forest' | 'tone-sun' | 'tone-leaf' | 'tone-mint';

export type Service = {
    slug: string;
    title: string;
    desc: string;
    icon: ServiceIcon;
    tone: ServiceTone;
    /** Pesan WhatsApp yang terisi otomatis saat tombol layanan ini ditekan. */
    inquiry: string;
};

export const SERVICES: Service[] = [
    {
        slug: 'aplikasi-mobile',
        title: 'Aplikasi mobile',
        desc: 'Aplikasi Android dan iOS untuk pelanggan atau tim lapangan, dibangun sekali untuk dua platform.',
        icon: 'mobile',
        tone: 'tone-forest',
        inquiry: 'Halo Code Leaf, saya mau tanya soal pembuatan aplikasi mobile.',
    },
    {
        slug: 'erp',
        title: 'Sistem ERP',
        desc: 'Satu sistem untuk stok, penjualan, dan keuangan, supaya angka tidak lagi tersebar di banyak spreadsheet.',
        icon: 'erp',
        tone: 'tone-sun',
        inquiry: 'Halo Code Leaf, saya mau tanya soal sistem ERP.',
    },
    {
        slug: 'iot',
        title: 'IoT dan monitoring',
        desc: 'Sensor di lapangan terhubung ke dashboard, lengkap dengan peringatan otomatis saat ada yang menyimpang.',
        icon: 'iot',
        tone: 'tone-leaf',
        inquiry: 'Halo Code Leaf, saya mau tanya soal solusi IoT dan monitoring.',
    },
    {
        slug: 'ai',
        title: 'AI dan machine learning',
        desc: 'Model prediksi yang benar-benar jalan di produksi, bukan berhenti sebagai notebook di laptop.',
        icon: 'ai',
        tone: 'tone-mint',
        inquiry: 'Halo Code Leaf, saya mau tanya soal AI dan machine learning.',
    },
];