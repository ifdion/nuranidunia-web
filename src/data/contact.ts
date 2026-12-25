import type { ContactGridContent } from "../lib/types";

export const contactDetails: ContactGridContent["details"] = {
  title: "Detail kontak",
  items: [
    {
      term: "Kantor pusat",
      detail: 'Jl. Proklamasi No. 37, Pegangsaan Menteng, Jakarta Pusat 10320<br><a href="https://www.google.com/maps/search/?api=1&query=Jl.+Proklamasi+No.+37,+Menteng,+Jakarta+Pusat" target="_blank" rel="noopener">Buka di peta ↗</a>',
    },
    {
      term: "Telepon",
      detail: '<a href="tel:+62213910579">021-3910579</a><span class="small">Nomor kantor yang tercantum di situs yayasan.</span>',
    },
    {
      term: "WhatsApp",
      detail: '<a href="https://wa.me/6287740382075?text=Konfirmasi%20donasi%20Nurani%20Dunia" target="_blank" rel="noopener">+62 877 4038 2075</a><span class="small">Konfirmasi donasi dan pertanyaan singkat.</span>',
    },
    {
      term: "Surel",
      detail: '<a href="mailto:admin@nuranidunia.or.id">admin@nuranidunia.or.id</a>',
    },
    {
      term: "Media sosial",
      detail: '<a href="https://www.youtube.com/@nuranidunia4731" target="_blank" rel="noopener">YouTube ↗</a><br><a href="https://www.facebook.com/yayasan.nuranidunia" target="_blank" rel="noopener">Facebook ↗</a><span class="small">Saluran resmi yayasan.</span>',
    },
    {
      term: "Rekening resmi",
      detail: 'Rupiah <strong style="font-family:var(--mono);font-weight:400;color:var(--blue)">000-00-0000-0001</strong><br>Dolar AS <strong style="font-family:var(--mono);font-weight:400;color:var(--blue)">000-00-0000-0002</strong><br><a href="/dukung/">Lihat cara transfer &amp; konfirmasi</a>',
    },
  ],
  note: "Jangan mengirim PIN, kata sandi, atau kode OTP melalui kanal mana pun. Yayasan tidak meminta data tersebut.",
};

export const contactForm: ContactGridContent["form"] = {
  title: "Kirim pesan",
  intro: "Formulir ini membuka aplikasi surel Anda dengan pesan yang sudah terisi. Tidak ada data yang dikirim ke server dari halaman ini.",
  recipient: "admin@nuranidunia.or.id",
  labels: { name: "Nama", email: "Surel", topic: "Topik", message: "Pesan" },
  topics: ["Pertanyaan umum", "Program", "Kemitraan", "Media", "Donasi"],
  messageHint: "Sertakan konteks yang membantu: program, tempat, atau tenggat.",
  consentLabel: "Saya memahami bahwa pesan ini akan dibuka di aplikasi surel saya; halaman ini tidak menyimpan data.",
  submitLabel: "Kirim pesan",
  note: 'Untuk donasi, konfirmasi melalui <a href="https://wa.me/6287740382075?text=Konfirmasi%20donasi%20Nurani%20Dunia" target="_blank" rel="noopener">WhatsApp</a>. Alamat surel tujuan adalah alamat resmi yayasan.',
};
