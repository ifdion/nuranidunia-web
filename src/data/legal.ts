import type { ArticleBlock, ArticleRail } from "../lib/types";

export const draftNotice =
  "Draf untuk peninjauan — belum merupakan kebijakan resmi Yayasan Nurani Dunia. Isi perlu diperiksa dan disetujui sebelum situs dipublikasikan.";

export const privacyBody: ArticleBlock[] = [
  { kind: "lead", text: "Halaman ini menjelaskan informasi yang perlu Anda pertimbangkan saat menghubungi yayasan melalui situs ini. Praktik pengelolaan data yang belum terverifikasi ditandai untuk ditinjau." },
  { kind: "heading", id: "cakupan", text: "Ruang lingkup" },
  { kind: "paragraph", text: "Draf ini mencakup penggunaan situs informasi Yayasan Nurani Dunia. Layanan pihak ketiga yang Anda buka melalui tautan, termasuk aplikasi surel, WhatsApp, dan media sosial, memiliki ketentuan privasi masing-masing." },
  { kind: "heading", id: "informasi", text: "Informasi yang Anda berikan" },
  { kind: "paragraph", text: "Formulir kontak meminta nama, alamat surel, topik, dan pesan. Pada versi situs ini, formulir menyiapkan pesan di aplikasi surel Anda; pesan baru dikirim ketika Anda mengirimkannya dari aplikasi tersebut. Mengisi formulir saja tidak mengirim pesan ke server yayasan." },
  { kind: "paragraph", text: "Pesan yang Anda kirim melalui surel atau kanal lain dapat memuat data pribadi yang Anda sertakan sendiri. Hindari mengirim kata sandi, PIN, kode OTP, informasi rekening lengkap, dokumen identitas, atau data sensitif yang tidak diperlukan." },
  { kind: "heading", id: "penggunaan", text: "Tujuan penggunaan informasi" },
  { kind: "paragraph", text: "Informasi dalam pesan dapat diperlukan untuk memahami pertanyaan, menindaklanjuti komunikasi, atau membahas program, kemitraan, dan dukungan. Tujuan pemrosesan yang sebenarnya, dasar pemrosesan yang berlaku, serta pihak yang bertanggung jawab perlu dikonfirmasi oleh yayasan sebelum kebijakan resmi diterbitkan." },
  { kind: "heading", id: "teknologi", text: "Kuki, analitik, dan catatan teknis" },
  { kind: "paragraph", text: "Keterangan tentang kuki, alat analitik, catatan akses server, alamat IP, dan penyedia infrastruktur belum diverifikasi untuk lingkungan produksi. Halaman ini tidak menyatakan bahwa situs bebas dari pelacakan atau pencatatan teknis." },
  { kind: "paragraph", text: "Sebelum publikasi, yayasan perlu memeriksa layanan yang aktif, data yang dikumpulkan, tujuan penggunaannya, masa penyimpanan, serta pilihan persetujuan atau pengaturan yang harus tersedia bagi pengunjung." },
  { kind: "heading", id: "penyimpanan", text: "Penyimpanan, akses, dan penerima data" },
  { kind: "paragraph", text: "Masa penyimpanan pesan, prosedur penghapusan, pembatasan akses, pengamanan, penerima data, dan kemungkinan pemrosesan lintas negara belum dikonfirmasi. Kebijakan resmi perlu menjelaskan hal-hal tersebut berdasarkan praktik nyata, termasuk peran penyedia surel dan layanan komunikasi." },
  { kind: "heading", id: "permintaan", text: "Pertanyaan dan permintaan terkait data" },
  { kind: "paragraph", text: "Untuk pertanyaan mengenai informasi yang pernah Anda kirim, hubungi admin@nuranidunia.or.id melalui kanal kontak yayasan. Jelaskan konteks permintaan tanpa menyertakan data sensitif yang tidak diperlukan." },
  { kind: "paragraph", text: "Permintaan akses, koreksi, atau penghapusan perlu ditangani sesuai ketentuan yang berlaku. Proses verifikasi, batas waktu tanggapan, dan kemungkinan pengecualian perlu ditetapkan dalam kebijakan resmi; draf ini tidak menjanjikan hasil atau tenggat tertentu." },
  { kind: "heading", id: "pembaruan", text: "Peninjauan dan pembaruan" },
  { kind: "paragraph", text: "Draf ini belum memiliki tanggal berlaku. Yayasan perlu meninjau kesesuaian hukum dan operasional, melengkapi informasi yang belum terverifikasi, serta menetapkan tanggal berlaku dan mekanisme pemberitahuan perubahan sebelum menerbitkan kebijakan resmi." },
];

export const termsBody: ArticleBlock[] = [
  { kind: "lead", text: "Situs ini menyajikan informasi tentang Yayasan Nurani Dunia, program, wilayah kerja, dan publikasinya. Draf ini merangkum ketentuan penggunaan yang diusulkan untuk ditinjau sebelum diberlakukan." },
  { kind: "heading", id: "cakupan", text: "Ruang lingkup situs" },
  { kind: "paragraph", text: "Informasi di situs membantu pengunjung mengenal kegiatan yayasan dan menemukan kanal komunikasi. Isi halaman bukan pengganti kesepakatan tertulis tentang kemitraan, relawan, donasi, atau pelaksanaan program." },
  { kind: "paragraph", text: "Draf ini belum merupakan perjanjian resmi dan tidak menyatakan bahwa Anda telah menyetujui ketentuan hanya dengan mengakses halaman ini. Mekanisme pemberlakuan perlu ditinjau sebelum publikasi." },
  { kind: "heading", id: "penggunaan", text: "Penggunaan yang bertanggung jawab" },
  { kind: "paragraph", text: "Gunakan situs dan kanal kontak untuk tujuan yang sah. Jangan menyamar sebagai yayasan atau pihak lain, mengirim pesan berbahaya, mencoba memperoleh akses tanpa izin, atau mengganggu ketersediaan dan keamanan situs." },
  { kind: "paragraph", text: "Saat menghubungi yayasan, sampaikan informasi yang benar dan relevan. Jangan membagikan data pribadi orang lain tanpa kewenangan atau persetujuan yang diperlukan." },
  { kind: "heading", id: "materi", text: "Materi, foto, dan publikasi" },
  { kind: "paragraph", text: "Materi di situs dapat mencakup tulisan, foto, logo, dan dokumen milik yayasan atau pihak lain. Tersedianya materi untuk dibaca atau diunduh tidak dengan sendirinya memberikan izin untuk menggunakan ulang, mengubah, atau menerbitkannya." },
  { kind: "paragraph", text: "Periksa keterangan sumber dan izin pada materi terkait. Jika izin penggunaan ulang belum jelas, hubungi yayasan terlebih dahulu. Jangan menggunakan logo atau identitas yayasan dengan cara yang menyiratkan dukungan atau kerja sama yang belum disepakati." },
  { kind: "heading", id: "akurasi", text: "Informasi dan koreksi" },
  { kind: "paragraph", text: "Informasi program dan publikasi dapat berubah. Periksa tanggal serta konteks sumber, dan konfirmasikan informasi penting melalui kanal resmi sebelum mengambil tindakan. Jika menemukan kekeliruan, sampaikan halaman dan bagian yang perlu diperiksa kepada yayasan." },
  { kind: "paragraph", text: "Angka, rekening, gambar QR, atau materi yang diberi label contoh pada mockup ini bukan instruksi pembayaran. Jangan melakukan transfer berdasarkan informasi contoh." },
  { kind: "heading", id: "dukungan", text: "Donasi, relawan, dan kemitraan" },
  { kind: "paragraph", text: "Rencana dukungan, partisipasi relawan, atau kemitraan perlu dikonfirmasi langsung dengan yayasan. Ketersediaan program, penerimaan dukungan, penggunaan dana, dan persyaratan terkait mengikuti penjelasan atau kesepakatan resmi yang berlaku, bukan asumsi dari tampilan situs." },
  { kind: "heading", id: "tautan", text: "Tautan ke layanan lain" },
  { kind: "paragraph", text: "Tautan ke media sosial, peta, surel, atau layanan lain membawa Anda ke layanan pihak ketiga. Periksa ketentuan dan kebijakan privasi layanan tersebut. Kehadiran tautan tidak berarti semua isi atau praktik layanan itu dikendalikan oleh yayasan." },
  { kind: "heading", id: "privasi", text: "Privasi dan komunikasi" },
  { kind: "paragraph", text: "Baca draf Kebijakan Privasi untuk mengetahui perilaku formulir kontak pada versi situs ini dan informasi pengelolaan data yang masih perlu dikonfirmasi. Untuk pertanyaan tentang penggunaan situs atau izin materi, hubungi admin@nuranidunia.or.id." },
  { kind: "heading", id: "pembaruan", text: "Peninjauan ketentuan" },
  { kind: "paragraph", text: "Draf ini belum memiliki tanggal berlaku. Yayasan perlu menyetujui isi, menetapkan cara pemberitahuan perubahan, serta meninjau ketentuan tanggung jawab, hukum yang berlaku, dan penyelesaian perselisihan sebelum menerbitkan versi resmi. Draf ini tidak membatasi hak pengunjung yang diberikan oleh hukum." },
];

export function legalRail(related: "privacy" | "terms"): ArticleRail {
  return {
    kind: "summary",
    title: "Tentang draf ini",
    facts: [
      { term: "Status", detail: "Belum disetujui" },
      { term: "Tanggal berlaku", detail: "Belum ditetapkan" },
    ],
    note: "Teks contoh untuk peninjauan isi dan tata letak, bukan kebijakan resmi atau nasihat hukum.",
    links: [
      { href: "/tentang/kontak/", label: "Hubungi yayasan" },
      { href: "mailto:admin@nuranidunia.or.id", label: "Kirim surel" },
      related === "privacy"
        ? { href: "/kebijakan-privasi/", label: "Baca kebijakan privasi" }
        : { href: "/ketentuan-penggunaan/", label: "Baca ketentuan penggunaan" },
    ],
  };
}
