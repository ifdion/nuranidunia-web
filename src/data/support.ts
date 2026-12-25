/**
 * Official accounts and the transfer steps shown on the Dukung page.
 * The homepage Support block shows the first bank only.
 */
import type { Bank } from "../lib/types";

export const banks: Bank[] = [
  {
    name: "Bank Mandiri",
    rupiah: "000-00-0000-0001",
    dolar: "000-00-0000-0002",
    swift: "BMRIIDJA",
    holder: "Yayasan Nurani Dunia",
  },
  {
    name: "Bank BCA",
    rupiah: "000-00-0000-0003",
    dolar: "000-00-0000-0004",
    swift: "CENAIDJA",
    holder: "Yayasan Nurani Dunia",
  },
  {
    name: "Bank BNI",
    rupiah: "000-00-0000-0005",
    dolar: "000-00-0000-0006",
    swift: "BNIAIDJA",
    holder: "Yayasan Nurani Dunia",
  },
];

export const transferSteps = [
  { title: "Pilih rekening atau QR", body: "Periksa nama penerima sebelum transfer." },
  { title: "Transfer", body: "Dari bank atau aplikasi pembayaran Anda." },
  { title: "Simpan bukti", body: "Tanggal, nominal, dan nama pengirim." },
  {
    title: "Konfirmasi",
    body: 'Kirim bukti melalui <a href="https://wa.me/6287740382075?text=Konfirmasi%20donasi%20Nurani%20Dunia" target="_blank" rel="noopener">WhatsApp</a> agar tercatat.',
  },
];