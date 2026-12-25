/**
 * Flat partner lists for the top-level sections on the Mitra page.
 * Names without a logo file are layout samples, as noted on the page.
 */
import type { Partner } from "../lib/types";

export const governmentPartners: Partner[] = [
  { file: "binamarga.png", name: "Bina Marga" },
  { file: "jabar.png", name: "Pemerintah Provinsi Jawa Barat" },
  { file: "purwakarta.png", name: "Pemerintah Kabupaten Purwakarta" },
];

export const businessPartners: Partner[] = [
  { file: "pwc.png", name: "PwC" },
  { file: "pln.png", name: "PLN" },
  { file: "pupuk.png", name: "Pupuk Indonesia" },
  { file: "samudera.png", name: "Samudera Indonesia" },
  { file: "taspen.jpg", name: "Taspen" },
  { file: "ptpn8.png", name: "PTPN VIII" },
  { file: "primacom.png", name: "Primacom" },
  { file: "propcon.png", name: "Propcon" },
  { file: "ppi.png", name: "Perusahaan Perdagangan Indonesia" },
];

export const universityPartners: Partner[] = [
  { name: "Universitas Indonesia" },
  { name: "Universitas Syiah Kuala" },
  { name: "Institut Teknologi Bandung" },
];

export const ngoPartners: Partner[] = [
  { file: "pulih.png", name: "Pulih" },
];

export const internationalPartners: Partner[] = [
  { file: "ngosource.png", name: "NGOsource" },
  { name: "The Asia Foundation" },
  { name: "Toni Ruttimann" },
];
