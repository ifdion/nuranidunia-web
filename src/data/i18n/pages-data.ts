/** Localized copy for the remaining content pages and data helpers. */
import type { Locale } from "../../lib/i18n";
import { formatDate } from "../../lib/i18n";
import { homeCopy } from "../home-i18n";
import { notes as idNotes, type KabarNote } from "../kabar";
import { placePageList as idPlacePages, type PlacePage } from "../place-pages";
import { placeRegions as idPlaceRegions, placeRegion as idPlaceRegion } from "../places";
import { archiveRows as idArchiveRows, archiveCategories, type ArchiveRow, type ArchiveVocabulary } from "../program-archive";
import { getLocalizedCategories, getLocalizedPosts } from "./programs-data";
import { getHomeCopy } from "../home-i18n";
import { noteTranslations } from "./kabar-notes";
import { placePageTranslations } from "./place-pages-data";
import { legalTranslations, type LegalTranslation } from "./legal-data";
import * as idLegal from "../legal";
import type { ArticleBlock, ArticleRail } from "../../lib/types";
import { getUi } from "./ui";

export { formatDate };

export type PageCopy = {
  trail: { href?: string; label: string }[];
  title: string;
  description: string;
  head: { title: string; pills?: string[]; content: string[]; meta?: { term: string; detail: string }[] };
};

export type LaporanCopy = PageCopy & {
  figures: { title: string; foot: [string, string] };
  publications: { title: string; foot: [string, string] };
};

export const laporanCopy: Record<Locale, LaporanCopy> = {
  id: {
    trail: [{ href: "/", label: "Beranda" }, { label: "Laporan" }],
    title: "Laporan & publikasi — Yayasan Nurani Dunia",
    description: "Laporan dan publikasi Yayasan Nurani Dunia: angka berlabel, laporan pertanggungjawaban, buku, dan media.",
    head: {
      title: "Laporan & publikasi",
      content: ["Angka yang diterbitkan yayasan, beserta jenis, periode, dan sumbernya — serta dokumen yang bisa diunduh dan diperiksa."],
    },
    figures: {
      title: "Angka, dengan jenisnya",
      foot: [
        "Sumber: Yayasan Nurani Dunia — Pendidikan & Dream School; Tentang Kami; catatan jembatan gantung.",
        "Angka kegiatan, bukan klaim dampak.",
      ],
    },
    publications: {
      title: "Publikasi & laporan",
      foot: ["Arsip publikasi lengkap menyusul di situs ini.", "Ukuran berkas mengikuti sumber terbit."],
    },
  },
  en: {
    trail: [{ href: "/", label: "Home" }, { label: "Reports" }],
    title: "Reports & publications — Yayasan Nurani Dunia",
    description: "Reports and publications of Yayasan Nurani Dunia: labelled figures, accountability report, books, and media.",
    head: {
      title: "Reports & publications",
      content: ["Figures published by the foundation, with their type, period, and source — plus documents you can download and examine."],
    },
    figures: {
      title: "Figures, with their types",
      foot: [
        "Source: Yayasan Nurani Dunia — Education & Dream School; About Us; suspension bridge records.",
        "Activity figures, not impact claims.",
      ],
    },
    publications: {
      title: "Publications & reports",
      foot: ["The full publications archive will follow on this site.", "File sizes follow the published source."],
    },
  },
  es: {
    trail: [{ href: "/", label: "Inicio" }, { label: "Informes" }],
    title: "Informes y publicaciones — Yayasan Nurani Dunia",
    description: "Informes y publicaciones de Yayasan Nurani Dunia: cifras etiquetadas, informe de rendición de cuentas, libros y medios.",
    head: {
      title: "Informes y publicaciones",
      content: ["Cifras publicadas por la fundación, con su tipo, período y fuente, además de documentos que puedes descargar y examinar."],
    },
    figures: {
      title: "Cifras, con sus tipos",
      foot: [
        "Fuente: Yayasan Nurani Dunia — Educación y Dream School; Sobre nosotros; registros de puentes colgantes.",
        "Cifras de actividad, no declaraciones de impacto.",
      ],
    },
    publications: {
      title: "Publicaciones e informes",
      foot: ["El archivo completo de publicaciones llegará próximamente a este sitio.", "El tamaño de los archivos sigue a la fuente publicada."],
    },
  },
  zh: {
    trail: [{ href: "/", label: "首页" }, { label: "报告" }],
    title: "报告与出版物 — Yayasan Nurani Dunia",
    description: "Yayasan Nurani Dunia 的报告与出版物：标注来源的数字、问责报告、图书和媒体。",
    head: {
      title: "报告与出版物",
      content: ["基金会已发布的数字，附类型、周期和来源——以及可供下载和查阅的文件。"],
    },
    figures: {
      title: "数字及其类型",
      foot: [
        "来源：Yayasan Nurani Dunia — 教育与梦想学校；关于我们；吊桥记录。",
        "活动数字，而非影响声明。",
      ],
    },
    publications: {
      title: "出版物与报告",
      foot: ["完整出版物档案即将上线。", "文件大小依据已发布来源。"],
    },
  },
};

export type MitraCopy = PageCopy & {
  partnerFoot: [string, string];
  partnerCount: string;
  sections: { title: string; items: { file?: string; name: string }[] }[];
  cta: { title: string; body: string; actions: { href: string; label: string }[] };
};

const partnerLists: Record<Exclude<Locale, "id">, MitraCopy["sections"]> = {
  en: [
    {
      title: "Government bodies",
      items: [
        { file: "binamarga.png", name: "Bina Marga" },
        { file: "jabar.png", name: "West Java Provincial Government" },
        { file: "purwakarta.png", name: "Purwakarta Regency Government" },
      ],
    },
    {
      title: "Businesses",
      items: [
        { file: "pwc.png", name: "PwC" },
        { file: "pln.png", name: "PLN" },
        { file: "pupuk.png", name: "Pupuk Indonesia" },
        { file: "samudera.png", name: "Samudera Indonesia" },
        { file: "taspen.jpg", name: "Taspen" },
        { file: "ptpn8.png", name: "PTPN VIII" },
        { file: "primacom.png", name: "Primacom" },
        { file: "propcon.png", name: "Propcon" },
        { file: "ppi.png", name: "Indonesia Trading Company" },
      ],
    },
    {
      title: "Universities",
      items: [{ name: "Universitas Indonesia" }, { name: "Universitas Syiah Kuala" }, { name: "Institut Teknologi Bandung" }],
    },
    { title: "NGOs", items: [{ file: "pulih.png", name: "Pulih" }] },
    {
      title: "International partners",
      items: [
        { file: "ngosource.png", name: "NGOsource" },
        { name: "The Asia Foundation" },
        { name: "Toni Ruttimann" },
      ],
    },
  ],
  es: [
    {
      title: "Instituciones públicas",
      items: [
        { file: "binamarga.png", name: "Bina Marga" },
        { file: "jabar.png", name: "Gobierno Provincial de Java Occidental" },
        { file: "purwakarta.png", name: "Gobierno del Distrito de Purwakarta" },
      ],
    },
    {
      title: "Empresas",
      items: [
        { file: "pwc.png", name: "PwC" },
        { file: "pln.png", name: "PLN" },
        { file: "pupuk.png", name: "Pupuk Indonesia" },
        { file: "samudera.png", name: "Samudera Indonesia" },
        { file: "taspen.jpg", name: "Taspen" },
        { file: "ptpn8.png", name: "PTPN VIII" },
        { file: "primacom.png", name: "Primacom" },
        { file: "propcon.png", name: "Propcon" },
        { file: "ppi.png", name: "Empresa Comercial de Indonesia" },
      ],
    },
    {
      title: "Universidades",
      items: [{ name: "Universitas Indonesia" }, { name: "Universitas Syiah Kuala" }, { name: "Institut Teknologi Bandung" }],
    },
    { title: "ONG", items: [{ file: "pulih.png", name: "Pulih" }] },
    {
      title: "Socios internacionales",
      items: [
        { file: "ngosource.png", name: "NGOsource" },
        { name: "The Asia Foundation" },
        { name: "Toni Ruttimann" },
      ],
    },
  ],
  zh: [
    {
      title: "政府机构",
      items: [
        { file: "binamarga.png", name: "Bina Marga" },
        { file: "jabar.png", name: "西爪哇省政府" },
        { file: "purwakarta.png", name: "普哇加达县政府" },
      ],
    },
    {
      title: "企业",
      items: [
        { file: "pwc.png", name: "PwC" },
        { file: "pln.png", name: "PLN" },
        { file: "pupuk.png", name: "Pupuk Indonesia" },
        { file: "samudera.png", name: "Samudera Indonesia" },
        { file: "taspen.jpg", name: "Taspen" },
        { file: "ptpn8.png", name: "PTPN VIII" },
        { file: "primacom.png", name: "Primacom" },
        { file: "propcon.png", name: "Propcon" },
        { file: "ppi.png", name: "印度尼西亚贸易公司" },
      ],
    },
    {
      title: "高校",
      items: [{ name: "Universitas Indonesia" }, { name: "Universitas Syiah Kuala" }, { name: "Institut Teknologi Bandung" }],
    },
    { title: "非政府组织", items: [{ file: "pulih.png", name: "Pulih" }] },
    {
      title: "国际合作伙伴",
      items: [
        { file: "ngosource.png", name: "NGOsource" },
        { name: "The Asia Foundation" },
        { name: "Toni Ruttimann" },
      ],
    },
  ],
};

const partnerFootId: [string, string] = ["Daftar dan logo mengikuti data yayasan.", "Nama tanpa logo adalah contoh tata letak."];

const mitraBase = (locale: Locale): MitraCopy => {
  if (locale === "id") {
    return {
      trail: [{ href: "/", label: "Beranda" }, { label: "Mitra" }],
      title: "Mitra — Yayasan Nurani Dunia",
      description: "Mitra Yayasan Nurani Dunia: lembaga pemerintah, dunia usaha, perguruan tinggi, lembaga NGO, dan mitra luar negeri.",
      head: { title: "Mitra", content: ["Lembaga pemerintah, dunia usaha, perguruan tinggi, lembaga NGO, dan mitra luar negeri yang tercatat bekerja bersama yayasan."] },
      partnerFoot: partnerFootId,
      partnerCount: "{n} mitra",
      sections: [
        {
          title: "Lembaga pemerintah",
          items: [
            { file: "binamarga.png", name: "Bina Marga" },
            { file: "jabar.png", name: "Pemerintah Provinsi Jawa Barat" },
            { file: "purwakarta.png", name: "Pemerintah Kabupaten Purwakarta" },
          ],
        },
        {
          title: "Dunia usaha",
          items: [
            { file: "pwc.png", name: "PwC" },
            { file: "pln.png", name: "PLN" },
            { file: "pupuk.png", name: "Pupuk Indonesia" },
            { file: "samudera.png", name: "Samudera Indonesia" },
            { file: "taspen.jpg", name: "Taspen" },
            { file: "ptpn8.png", name: "PTPN VIII" },
            { file: "primacom.png", name: "Primacom" },
            { file: "propcon.png", name: "Propcon" },
            { file: "ppi.png", name: "Perusahaan Perdagangan Indonesia" },
          ],
        },
        {
          title: "Perguruan tinggi",
          items: [{ name: "Universitas Indonesia" }, { name: "Universitas Syiah Kuala" }, { name: "Institut Teknologi Bandung" }],
        },
        { title: "Lembaga NGO", items: [{ file: "pulih.png", name: "Pulih" }] },
        {
          title: "Mitra luar negeri",
          items: [
            { file: "ngosource.png", name: "NGOsource" },
            { name: "The Asia Foundation" },
            { name: "Toni Ruttimann" },
          ],
        },
      ],
      cta: {
        title: "Menjadi mitra",
        body: "Yayasan bekerja bersama lembaga pemerintah, dunia usaha, perguruan tinggi, lembaga NGO, dan mitra luar negeri melalui keahlian (pendampingan teknis, riset, pelatihan), jaringan (menghubungkan program dengan pihak yang relevan), dan sumber daya (dukungan materi, logistik, atau fasilitas). Untuk memulai, sampaikan konteks dan bentuk dukungan yang mungkin; percakapan awal tidak harus berupa komitmen dana.",
        actions: [
          { href: "/tentang/kontak/", label: "Hubungi kantor" },
          { href: "mailto:admin@nuranidunia.or.id", label: "Kirim surel" },
        ],
      },
    };
  }
  const local = {
    en: {
      trail: [{ href: "/", label: "Home" }, { label: "Partners" }],
      title: "Partners — Yayasan Nurani Dunia",
      description: "Partners of Yayasan Nurani Dunia: government bodies, businesses, universities, NGOs, and international partners.",
      head: { title: "Partners", content: ["Government bodies, businesses, universities, NGOs, and international partners recorded as working with the foundation."] },
      partnerFoot: ["The list and logos follow the foundation's data.", "Names without a logo are layout samples."] as [string, string],
      partnerCount: "{n} partners",
      cta: {
        title: "Become a partner",
        body: "The foundation works with government bodies, businesses, universities, NGOs, and international partners through expertise (technical accompaniment, research, training), networks (connecting programmes with relevant parties), and resources (material, logistics, or facility support). To start, share your context and the support you might offer; an initial conversation does not have to be a funding commitment.",
        actions: [
          { href: "/tentang/kontak/", label: "Contact the office" },
          { href: "mailto:admin@nuranidunia.or.id", label: "Send an email" },
        ],
      },
    },
    es: {
      trail: [{ href: "/", label: "Inicio" }, { label: "Socios" }],
      title: "Socios — Yayasan Nurani Dunia",
      description: "Socios de Yayasan Nurani Dunia: instituciones públicas, empresas, universidades, ONG y socios internacionales.",
      head: { title: "Socios", content: ["Instituciones públicas, empresas, universidades, ONG y socios internacionales registrados trabajando junto a la fundación."] },
      partnerFoot: ["La lista y los logotipos siguen los datos de la fundación.", "Los nombres sin logotipo son ejemplos de diseño."] as [string, string],
      partnerCount: "{n} socios",
      cta: {
        title: "Hacerse socio",
        body: "La fundación trabaja con instituciones públicas, empresas, universidades, ONG y socios internacionales mediante conocimientos (acompañamiento técnico, investigación, formación), redes (conectar programas con las partes relevantes) y recursos (apoyo material, logístico o de instalaciones). Para empezar, comparte tu contexto y el apoyo que podrías ofrecer; una conversación inicial no tiene que ser un compromiso de financiamiento.",
        actions: [
          { href: "/tentang/kontak/", label: "Contactar con la oficina" },
          { href: "mailto:admin@nuranidunia.or.id", label: "Enviar un correo" },
        ],
      },
    },
    zh: {
      trail: [{ href: "/", label: "首页" }, { label: "合作伙伴" }],
      title: "合作伙伴 — Yayasan Nurani Dunia",
      description: "Yayasan Nurani Dunia 的合作伙伴：政府机构、企业、高校、非政府组织和国际伙伴。",
      head: { title: "合作伙伴", content: ["记录在案、与基金会共同合作的政府机构、企业、高校、非政府组织和国际伙伴。"] },
      partnerFoot: ["名单与标志依据基金会数据。", "没有标志的名称仅为版式示例。"] as [string, string],
      partnerCount: "{n} 个合作伙伴",
      cta: {
        title: "成为合作伙伴",
        body: "基金会与政府机构、企业、高校、非政府组织和国际伙伴合作，方式包括专业技能（技术陪伴、研究、培训）、网络（将项目与相关方连接）以及资源（物资、物流或场地支持）。开始合作时，请介绍你的背景和可能提供的支持；初次交流并不需要作出资金承诺。",
        actions: [
          { href: "/tentang/kontak/", label: "联系办公室" },
          { href: "mailto:admin@nuranidunia.or.id", label: "发送邮件" },
        ],
      },
    },
  }[locale];
  return { ...local, sections: partnerLists[locale] };
};

export const mitraCopy: Record<Locale, MitraCopy> = {
  id: mitraBase("id"),
  en: mitraBase("en"),
  es: mitraBase("es"),
  zh: mitraBase("zh"),
};

export type DukungCopy = PageCopy & {
  stepsTitle: string;
  steps: { title: string; body: string }[];
  supportTitle: string;
  supportIntro: string;
  cta: { title: string; body: string; actions: { href: string; label: string }[] };
};

export const dukungCopy: Record<Locale, DukungCopy> = {
  id: {
    trail: [{ href: "/", label: "Beranda" }, { label: "Dukung" }],
    title: "Dukung — Yayasan Nurani Dunia",
    description: "Dukung Yayasan Nurani Dunia: rekening resmi, langkah konfirmasi, dan cara lain membantu.",
    head: { title: "Dukung", content: ["Rekening resmi, QR transfer, langkah, dan konfirmasi — dalam satu halaman."] },
    stepsTitle: "Langkah transfer",
    steps: [
      { title: "Pilih rekening atau QR", body: "Periksa nama penerima sebelum transfer." },
      { title: "Transfer", body: "Dari bank atau aplikasi pembayaran Anda." },
      { title: "Simpan bukti", body: "Tanggal, nominal, dan nama pengirim." },
      { title: "Konfirmasi", body: 'Kirim bukti melalui <a href="https://wa.me/6287740382075?text=Konfirmasi%20donasi%20Nurani%20Dunia" target="_blank" rel="noopener">WhatsApp</a> agar tercatat.' },
    ],
    supportTitle: "Dukung lewat rekening resmi.",
    supportIntro: "Transfer ke salah satu rekening bank di bawah, dalam rupiah atau dolar AS. Simpan bukti transfer dan konfirmasi agar donasi tercatat.",
    cta: {
      title: "Cara lain membantu",
      body: "Yayasan juga bekerja bersama mitra dan relawan. Kemitraan dapat berupa keahlian, jaringan, atau sumber daya; relawan dapat menawarkan waktu dan keterampilan di program tertentu. Mulailah dari percakapan dengan kantor agar peran, waktu, dan batas kerja jelas.",
      actions: [
        { href: "/mitra/", label: "Menjadi mitra" },
        { href: "/tentang/kontak/", label: "Menjadi relawan" },
      ],
    },
  },
  en: {
    trail: [{ href: "/", label: "Home" }, { label: "Support" }],
    title: "Support — Yayasan Nurani Dunia",
    description: "Support Yayasan Nurani Dunia: official accounts, confirmation steps, and other ways to help.",
    head: { title: "Support", content: ["Official accounts, transfer QR, steps, and confirmation — all on one page."] },
    stepsTitle: "Transfer steps",
    steps: [
      { title: "Choose an account or QR", body: "Check the recipient's name before transferring." },
      { title: "Transfer", body: "From your bank or payment app." },
      { title: "Keep the receipt", body: "Date, amount, and sender's name." },
      { title: "Confirm", body: 'Send the receipt via <a href="https://wa.me/6287740382075?text=Konfirmasi%20donasi%20Nurani%20Dunia" target="_blank" rel="noopener">WhatsApp</a> so it is recorded.' },
    ],
    supportTitle: "Support through official accounts.",
    supportIntro: "Transfer to one of the bank accounts below, in Indonesian rupiah or US dollars. Keep the transfer receipt and confirm so the donation is recorded.",
    cta: {
      title: "Other ways to help",
      body: "The foundation also works with partners and volunteers. Partnership can mean expertise, networks, or resources; volunteers can offer time and skills in a particular programme. Start with a conversation with the office so roles, timing, and boundaries are clear.",
      actions: [
        { href: "/mitra/", label: "Become a partner" },
        { href: "/tentang/kontak/", label: "Volunteer" },
      ],
    },
  },
  es: {
    trail: [{ href: "/", label: "Inicio" }, { label: "Apoyar" }],
    title: "Apoyar — Yayasan Nurani Dunia",
    description: "Apoya a Yayasan Nurani Dunia: cuentas oficiales, pasos de confirmación y otras formas de ayudar.",
    head: { title: "Apoyar", content: ["Cuentas oficiales, QR de transferencia, pasos y confirmación, todo en una página."] },
    stepsTitle: "Pasos de transferencia",
    steps: [
      { title: "Elige una cuenta o QR", body: "Verifica el nombre del destinatario antes de transferir." },
      { title: "Transfiere", body: "Desde tu banco o aplicación de pago." },
      { title: "Guarda el comprobante", body: "Fecha, importe y nombre del remitente." },
      { title: "Confirma", body: 'Envía el comprobante por <a href="https://wa.me/6287740382075?text=Konfirmasi%20donasi%20Nurani%20Dunia" target="_blank" rel="noopener">WhatsApp</a> para que quede registrado.' },
    ],
    supportTitle: "Apoya mediante cuentas oficiales.",
    supportIntro: "Transfiere a una de las cuentas bancarias de abajo, en rupias indonesias o dólares estadounidenses. Guarda el comprobante y confirma para que la donación quede registrada.",
    cta: {
      title: "Otras formas de ayudar",
      body: "La fundación también trabaja con socios y voluntarios. La alianza puede aportar conocimientos, redes o recursos; los voluntarios pueden ofrecer tiempo y habilidades en un programa concreto. Empieza con una conversación con la oficina para que los roles, plazos y límites queden claros.",
      actions: [
        { href: "/mitra/", label: "Hacerse socio" },
        { href: "/tentang/kontak/", label: "Ser voluntario" },
      ],
    },
  },
  zh: {
    trail: [{ href: "/", label: "首页" }, { label: "支持" }],
    title: "支持 — Yayasan Nurani Dunia",
    description: "支持 Yayasan Nurani Dunia：官方账户、转账步骤确认及其他帮助方式。",
    head: { title: "支持", content: ["官方账户、转账二维码、步骤与确认——都在同一页面。"] },
    stepsTitle: "转账步骤",
    steps: [
      { title: "选择账户或二维码", body: "转账前请核对收款人姓名。" },
      { title: "转账", body: "通过你的银行或支付应用操作。" },
      { title: "保存凭证", body: "日期、金额和汇款人姓名。" },
      { title: "确认", body: '通过 <a href="https://wa.me/6287740382075?text=Konfirmasi%20donasi%20Nurani%20Dunia" target="_blank" rel="noopener">WhatsApp</a> 发送凭证以便记录。' },
    ],
    supportTitle: "通过官方账户支持我们。",
    supportIntro: "可向以下任一银行账户转入印尼盾或美元。请保存转账凭证并确认，以便记录捐赠。",
    cta: {
      title: "其他帮助方式",
      body: "基金会也与合作伙伴和志愿者共同工作。合作可以贡献专业技能、网络或资源；志愿者可以在特定项目中提供时间和技能。请先与办公室交流，以明确角色、时间和工作范围。",
      actions: [
        { href: "/mitra/", label: "成为合作伙伴" },
        { href: "/tentang/kontak/", label: "成为志愿者" },
      ],
    },
  },
};

export type KabarHubCopy = PageCopy & {
  highlightsSupport: {
    href: string;
    image: string;
    alt: string;
    kicker: string;
    title: string;
    linkLabel: string;
  };
  readStory: string;
  feedItems: { image: string; alt: string; kicker: string; title: string; date: string; dateLabel: string }[];
  pressItems: { date: string; dateLabel: string; title: string }[];
};

export const kabarHubCopy: Record<Locale, KabarHubCopy> = {
  id: {
    trail: [{ href: "/", label: "Beranda" }, { label: "Kabar" }],
    title: "Kabar — Yayasan Nurani Dunia",
    description: "Kabar dan catatan lapangan Yayasan Nurani Dunia.",
    head: {
      title: "Kabar Terbaru Yayasan",
      content: ["Apa yang sedang terjadi?", "Sorotan terbaru, catatan dari program, dan bahan yang bisa dikutip media."],
      meta: [
        { term: "Terbaru", detail: "27 Desember 2026" },
        { term: "Sumber", detail: "Berita terbaru & catatan yayasan" },
        { term: "Arsip", detail: "Menyusul" },
      ],
    },
    highlightsSupport: {
      href: "/dukung/",
      image: "/assets/img/team.jpg",
      alt: "Relawan dan truk logistik Yayasan Nurani Dunia.",
      kicker: "Dukung",
      title: "Dukung program yang sedang berjalan",
      linkLabel: "Lihat cara mendukung →",
    },
    readStory: "Baca cerita →",
    feedItems: [
      { image: "/assets/img/garden.jpg", alt: "Dua siswa memegang sayuran hijau di kantin sekolah.", kicker: "Pemberdayaan Masyarakat", title: "Kantin Sehat untuk Jakarta Cerdas dan Berkelanjutan", date: "2025-09-23", dateLabel: "23 September 2025" },
      { image: "/assets/img/microenterprise.jpg", alt: "Anak-anak membaca buku di taman bacaan komunitas.", kicker: "Membangun Komunitas", title: "Kiprah YND di Jakarta", date: "2025-09-23", dateLabel: "23 September 2025" },
    ],
    pressItems: [
      { date: "2025-09-24", dateLabel: "24 September 2025", title: "Catatan media: Posko Solidaritas Aceh dan pemulihan jangka panjang" },
      { date: "2025-09-24", dateLabel: "24 September 2025", title: "Pusat Pelatihan Meunasah Manyang membuka ruang belajar dan pelatihan kerja" },
      { date: "2025-09-24", dateLabel: "24 September 2025", title: "Pemberdayaan ekonomi penyintas bencana di Aceh" },
      { date: "2025-09-23", dateLabel: "23 September 2025", title: "Pernyataan tentang kantin sehat dan kualitas hidup warga Jakarta" },
      { date: "2025-09-23", dateLabel: "23 September 2025", title: "Kiprah Yayasan Nurani Dunia di Jakarta" },
      { date: "2025-09-22", dateLabel: "22 September 2025", title: "Pernyataan bersama menjelang musim bencana" },
    ],
  },
  en: {
    trail: [{ href: "/", label: "Home" }, { label: "News" }],
    title: "News — Yayasan Nurani Dunia",
    description: "News and field notes from Yayasan Nurani Dunia.",
    head: {
      title: "Latest Foundation News",
      content: ["What is happening right now?", "Recent highlights, notes from programmes, and material media can quote."],
      meta: [
        { term: "Latest", detail: "24 September 2025" },
        { term: "Source", detail: "Foundation notes" },
        { term: "Archive", detail: "Coming soon" },
      ],
    },
    highlightsSupport: {
      href: "/dukung/",
      image: "/assets/img/team.jpg",
      alt: "Volunteers and Yayasan Nurani Dunia logistics truck.",
      kicker: "Support",
      title: "Support programmes in progress",
      linkLabel: "See how to support →",
    },
    readStory: "Read story →",
    feedItems: [
      { image: "/assets/img/garden.jpg", alt: "Two students holding green vegetables in the school canteen.", kicker: "Community Empowerment", title: "Healthy Canteen for a Smart and Sustainable Jakarta", date: "2025-09-23", dateLabel: "23 September 2025" },
      { image: "/assets/img/microenterprise.jpg", alt: "Children reading books at a community reading garden.", kicker: "Community Building", title: "YND's Work in Jakarta", date: "2025-09-23", dateLabel: "23 September 2025" },
    ],
    pressItems: [
      { date: "2025-09-24", dateLabel: "24 September 2025", title: "Media note: Aceh Solidarity Post and long-term recovery" },
      { date: "2025-09-24", dateLabel: "24 September 2025", title: "Meunasah Manyang Training Centre opens spaces for learning and work training" },
      { date: "2025-09-24", dateLabel: "24 September 2025", title: "Economic empowerment for disaster survivors in Aceh" },
      { date: "2025-09-23", dateLabel: "23 September 2025", title: "Statement on healthy canteens and the quality of life of Jakarta residents" },
      { date: "2025-09-23", dateLabel: "23 September 2025", title: "Yayasan Nurani Dunia's Work in Jakarta" },
      { date: "2025-09-22", dateLabel: "22 September 2025", title: "Joint statement ahead of disaster season" },
    ],
  },
  es: {
    trail: [{ href: "/", label: "Inicio" }, { label: "Noticias" }],
    title: "Noticias — Yayasan Nurani Dunia",
    description: "Noticias y notas de campo de Yayasan Nurani Dunia.",
    head: {
      title: "Últimas noticias de la fundación",
      content: ["¿Qué está ocurriendo ahora?", "Destacados recientes, notas de los programas y material que los medios pueden citar."],
      meta: [
        { term: "Reciente", detail: "24 de septiembre de 2025" },
        { term: "Fuente", detail: "Notas de la fundación" },
        { term: "Archivo", detail: "Próximamente" },
      ],
    },
    highlightsSupport: {
      href: "/dukung/",
      image: "/assets/img/team.jpg",
      alt: "Voluntarios y camión logístico de Yayasan Nurani Dunia.",
      kicker: "Apoyar",
      title: "Apoya los programas en curso",
      linkLabel: "Ver cómo apoyar →",
    },
    readStory: "Leer historia →",
    feedItems: [
      { image: "/assets/img/garden.jpg", alt: "Dos estudiantes sosteniendo verduras en el comedor escolar.", kicker: "Empoderamiento Comunitario", title: "Cantina Saludable para una Yakarta Inteligente y Sostenible", date: "2025-09-23", dateLabel: "23 de septiembre de 2025" },
      { image: "/assets/img/microenterprise.jpg", alt: "Niños leyendo libros en un jardín de lectura comunitario.", kicker: "Construcción de Comunidad", title: "La labor de YND en Yakarta", date: "2025-09-23", dateLabel: "23 de septiembre de 2025" },
    ],
    pressItems: [
      { date: "2025-09-24", dateLabel: "24 de septiembre de 2025", title: "Nota de prensa: Puesto de Solidaridad por Aceh y recuperación a largo plazo" },
      { date: "2025-09-24", dateLabel: "24 de septiembre de 2025", title: "El Centro de Formación Meunasah Manyang abre espacios de aprendizaje y formación laboral" },
      { date: "2025-09-24", dateLabel: "24 de septiembre de 2025", title: "Empoderamiento económico de supervivientes de desastres en Aceh" },
      { date: "2025-09-23", dateLabel: "23 de septiembre de 2025", title: "Declaración sobre cantinas saludables y la calidad de vida de los vecinos de Yakarta" },
      { date: "2025-09-23", dateLabel: "23 de septiembre de 2025", title: "La labor de Yayasan Nurani Dunia en Yakarta" },
      { date: "2025-09-22", dateLabel: "22 de septiembre de 2025", title: "Declaración conjunta ante la temporada de desastres" },
    ],
  },
  zh: {
    trail: [{ href: "/", label: "首页" }, { label: "新闻" }],
    title: "新闻 — Yayasan Nurani Dunia",
    description: "Yayasan Nurani Dunia 的新闻与实地手记。",
    head: {
      title: "基金会最新动态",
      content: ["当前正在发生什么？", "近期焦点、项目手记，以及媒体可引用的材料。"],
      meta: [
        { term: "最新", detail: "2025年9月24日" },
        { term: "来源", detail: "基金会记录" },
        { term: "档案", detail: "即将上线" },
      ],
    },
    highlightsSupport: {
      href: "/dukung/",
      image: "/assets/img/team.jpg",
      alt: "志愿者与 Yayasan Nurani Dunia 物流卡车。",
      kicker: "支持",
      title: "支持正在开展的项目",
      linkLabel: "查看支持方式 →",
    },
    readStory: "阅读故事 →",
    feedItems: [
      { image: "/assets/img/garden.jpg", alt: "两名学生在学校食堂拿着绿色蔬菜。", kicker: "社区赋能", title: "健康食堂，助力智慧可持续的雅加达", date: "2025-09-23", dateLabel: "2025年9月23日" },
      { image: "/assets/img/microenterprise.jpg", alt: "孩子们在社区阅读角读书。", kicker: "社区建设", title: "YND 在雅加达的工作", date: "2025-09-23", dateLabel: "2025年9月23日" },
    ],
    pressItems: [
      { date: "2025-09-24", dateLabel: "2025年9月24日", title: "媒体手记：亚齐团结救助站与长期恢复" },
      { date: "2025-09-24", dateLabel: "2025年9月24日", title: "Meunasah Manyang 培训中心开放学习与职业培训空间" },
      { date: "2025-09-24", dateLabel: "2025年9月24日", title: "亚齐受灾群众的经济赋权" },
      { date: "2025-09-23", dateLabel: "2025年9月23日", title: "关于健康食堂与雅加达居民生活质量的声明" },
      { date: "2025-09-23", dateLabel: "2025年9月23日", title: "Yayasan Nurani Dunia 在雅加达的工作" },
      { date: "2025-09-22", dateLabel: "2025年9月22日", title: "灾害季前联合声明" },
    ],
  },
};

export function getLocalizedNotes(locale: Locale): KabarNote[] {
  if (locale === "id") return idNotes;
  const map = noteTranslations[locale];
  return idNotes.map((note) => {
    const t = map[note.slug];
    if (!t) return { ...note, dateLabel: formatDate(locale, note.date) };
    return {
      ...note,
      title: t.title,
      kicker: t.kicker,
      deck: t.deck,
      dateLabel: formatDate(locale, note.date),
      lead: t.lead,
      body: t.body as KabarNote["body"],
      anchors: t.anchors,
      highlight: t.highlight,
    };
  });
}

export type KabarNoteUi = {
  description: string;
  termPublished: string;
  termAuthor: string;
  author: string;
  termProgram: string;
  termPlace: string;
  placeName: string;
  ctaTitle: string;
  ctaBody: string;
  readRecord: string;
  viewCategory: string;
  viewPlaces: string;
  relatedTitle: string;
  relatedFoot: [string, string];
};

export const kabarNoteUi: Record<Locale, KabarNoteUi> = {
  id: {
    description: "Catatan lapangan Yayasan Nurani Dunia: {title}.",
    termPublished: "Terbit",
    termAuthor: "Penulis",
    author: "Yayasan Nurani Dunia",
    termProgram: "Program",
    termPlace: "Tempat",
    placeName: "Aceh",
    ctaTitle: "Pahami programnya",
    ctaBody: "Kenali program di balik catatan ini dan tempat yayasan bekerja.",
    readRecord: "Baca catatan program",
    viewCategory: "Lihat kategori {category} →",
    viewPlaces: "Lihat tempat kerja →",
    relatedTitle: "Cerita terkait",
    relatedFoot: ["Catatan lapangan dari arsip yayasan; angka hanya yang diterbitkan.", "Foto: Yayasan Nurani Dunia"],
  },
  en: {
    description: "Field note from Yayasan Nurani Dunia: {title}.",
    termPublished: "Published",
    termAuthor: "Author",
    author: "Yayasan Nurani Dunia",
    termProgram: "Programme",
    termPlace: "Place",
    placeName: "Aceh",
    ctaTitle: "Understand the programme",
    ctaBody: "Get to know the programme behind this note and where the foundation works.",
    readRecord: "Read the programme record",
    viewCategory: "View the {category} category →",
    viewPlaces: "View work regions →",
    relatedTitle: "Related stories",
    relatedFoot: ["Field notes from the foundation archive; only published figures are used.", "Photo: Yayasan Nurani Dunia"],
  },
  es: {
    description: "Nota de campo de Yayasan Nurani Dunia: {title}.",
    termPublished: "Publicado",
    termAuthor: "Autor",
    author: "Yayasan Nurani Dunia",
    termProgram: "Programa",
    termPlace: "Lugar",
    placeName: "Aceh",
    ctaTitle: "Conoce el programa",
    ctaBody: "Descubre el programa detrás de esta nota y los lugares donde trabaja la fundación.",
    readRecord: "Leer el registro del programa",
    viewCategory: "Ver la categoría {category} →",
    viewPlaces: "Ver zonas de trabajo →",
    relatedTitle: "Historias relacionadas",
    relatedFoot: ["Notas de campo del archivo de la fundación; solo se usan cifras publicadas.", "Foto: Yayasan Nurani Dunia"],
  },
  zh: {
    description: "Yayasan Nurani Dunia 实地手记：{title}。",
    termPublished: "发布",
    termAuthor: "作者",
    author: "Yayasan Nurani Dunia",
    termProgram: "项目",
    termPlace: "地点",
    placeName: "亚齐",
    ctaTitle: "了解相关项目",
    ctaBody: "了解这篇手记背后的项目以及基金会的工作地区。",
    readRecord: "阅读项目记录",
    viewCategory: "查看 {category} 类别 →",
    viewPlaces: "查看工作地区 →",
    relatedTitle: "相关故事",
    relatedFoot: ["基金会档案中的实地手记；数字仅采用已发布内容。", "摄影：Yayasan Nurani Dunia"],
  },
};

export type WilayahHubCopy = {
  trail: { href?: string; label: string }[];
  title: string;
  description: string;
  head: { title: string; content: string[]; meta: { term: string; detail: string }[] };
  mapTitle: string;
  mapSubTitle: string;
  proseTitle: string;
  proseSide: string;
  prose: string[];
  rail: {
    title: string;
    blocks: (
      | { kind: "facts"; items: { term: string; detail: string }[] }
      | { kind: "rule" }
      | { kind: "link"; href: string; label: string }
    )[];
  };
};

export const wilayahHubCopy: Record<Locale, WilayahHubCopy> = {
  id: {
    trail: [{ href: "/", label: "Beranda" }, { label: "Wilayah" }],
    title: "Wilayah kerja — Yayasan Nurani Dunia",
    description: "Wilayah kerja Yayasan Nurani Dunia: 33 tempat yang tercatat dalam program.",
    head: {
      title: "Wilayah kerja",
      content: ["33 tempat yang tercatat dalam program yayasan — dari Aceh sampai Nabire."],
      meta: [
        { term: "Tempat", detail: "33" },
        { term: "Peta", detail: "Skematis" },
        { term: "Sumber", detail: "Halaman Program yayasan" },
      ],
    },
    mapTitle: "Peta & daftar",
    mapSubTitle: "Peta dan daftar kota yang halaman detailnya sudah tersedia.",
    proseTitle: "Cara membaca daftar ini",
    proseSide: "Tempat yang tercatat, bukan klaim jangkauan menyeluruh.",
    prose: [
      "Daftar ini memuat tempat yang muncul dalam program-program yayasan. Satu tempat dapat berisi lebih dari satu program, dan tidak semua program berjalan di setiap tempat.",
      "Kota yang halaman detailnya sudah disiapkan tercantum di daftar ini; tempat lain dapat muncul di peta program. Peta bersifat skematis: titik menandai tempat, bukan batas administratif atau klaim bahwa seluruh wilayah telah terlayani.",
    ],
    rail: {
      title: "Jumlah",
      blocks: [
        {
          kind: "facts",
          items: [
            { term: "Tempat", detail: "33" },
            { term: "Kategori program", detail: "6" },
          ],
        },
        { kind: "rule" },
        { kind: "link", href: "/program/", label: "Lihat program →" },
      ],
    },
  },
  en: {
    trail: [{ href: "/", label: "Home" }, { label: "Regions" }],
    title: "Where we work — Yayasan Nurani Dunia",
    description: "Where Yayasan Nurani Dunia works: 33 places recorded in its programmes.",
    head: {
      title: "Where we work",
      content: ["33 places recorded in the foundation's programmes — from Aceh to Nabire."],
      meta: [
        { term: "Places", detail: "33" },
        { term: "Map", detail: "Schematic" },
        { term: "Source", detail: "Foundation Programmes page" },
      ],
    },
    mapTitle: "Map & list",
    mapSubTitle: "Map and list of cities with available detail pages.",
    proseTitle: "How to read this list",
    proseSide: "Recorded places, not a claim of comprehensive reach.",
    prose: [
      "This list contains places that appear in the foundation's programmes. One place may host more than one programme, and not every programme runs in every place.",
      "Cities with prepared detail pages appear in this list; other places may appear on programme maps. The map is schematic: dots mark places, not administrative boundaries or a claim that entire regions have been served.",
    ],
    rail: {
      title: "Counts",
      blocks: [
        {
          kind: "facts",
          items: [
            { term: "Places", detail: "33" },
            { term: "Programme categories", detail: "6" },
          ],
        },
        { kind: "rule" },
        { kind: "link", href: "/program/", label: "View programmes →" },
      ],
    },
  },
  es: {
    trail: [{ href: "/", label: "Inicio" }, { label: "Regiones" }],
    title: "Zonas de trabajo — Yayasan Nurani Dunia",
    description: "Zonas de trabajo de Yayasan Nurani Dunia: 33 lugares registrados en sus programas.",
    head: {
      title: "Zonas de trabajo",
      content: ["33 lugares registrados en los programas de la fundación, de Aceh a Nabire."],
      meta: [
        { term: "Lugares", detail: "33" },
        { term: "Mapa", detail: "Esquemático" },
        { term: "Fuente", detail: "Página de Programas de la fundación" },
      ],
    },
    mapTitle: "Mapa y lista",
    mapSubTitle: "Mapa y lista de ciudades con páginas de detalle disponibles.",
    proseTitle: "Cómo leer esta lista",
    proseSide: "Lugares registrados, no una afirmación de cobertura total.",
    prose: [
      "Esta lista contiene lugares que aparecen en los programas de la fundación. Un lugar puede albergar más de un programa, y no todos los programas se ejecutan en cada lugar.",
      "Las ciudades con páginas de detalle preparadas aparecen en esta lista; otros lugares pueden aparecer en los mapas de programas. El mapa es esquemático: los puntos marcan lugares, no límites administrativos ni una afirmación de que toda la región haya sido atendida.",
    ],
    rail: {
      title: "Recuento",
      blocks: [
        {
          kind: "facts",
          items: [
            { term: "Lugares", detail: "33" },
            { term: "Categorías de programas", detail: "6" },
          ],
        },
        { kind: "rule" },
        { kind: "link", href: "/program/", label: "Ver programas →" },
      ],
    },
  },
  zh: {
    trail: [{ href: "/", label: "首页" }, { label: "地区" }],
    title: "工作地区 — Yayasan Nurani Dunia",
    description: "Yayasan Nurani Dunia 的工作地区：项目记录的 33 个地点。",
    head: {
      title: "工作地区",
      content: ["项目记录的 33 个地点——从亚齐到纳比雷。"],
      meta: [
        { term: "地点", detail: "33" },
        { term: "地图", detail: "示意图" },
        { term: "来源", detail: "基金会项目页面" },
      ],
    },
    mapTitle: "地图与列表",
    mapSubTitle: "地图与已有详情页的城市列表。",
    proseTitle: "如何阅读这份列表",
    proseSide: "记录在案的地点，并非覆盖全部地区的声明。",
    prose: [
      "此列表包含基金会项目中出现的地点。一个地点可能包含多个项目，并非所有项目都在每个地点开展。",
      "已有详细页面的城市列在这里；其他地点可能出现在项目地图中。地图为示意图：圆点标示地点，并非行政边界，也不表示整个地区都已得到服务。",
    ],
    rail: {
      title: "数量",
      blocks: [
        {
          kind: "facts",
          items: [
            { term: "地点", detail: "33" },
            { term: "项目类别", detail: "6" },
          ],
        },
        { kind: "rule" },
        { kind: "link", href: "/program/", label: "查看项目 →" },
      ],
    },
  },
};

export type PlacePageUi = {
  description: string;
  mapTitle: string;
  mapSubTitle: string;
  programsTitle: string;
  storiesTitle: string;
  ctaTitle: string;
  ctaBody?: string;
  ctaActions: { href: string; label: string }[];
};

export const placePageUi: Record<Locale, PlacePageUi> = {
  id: {
    description: "Wilayah kerja Yayasan Nurani Dunia: {place}.",
    mapTitle: "Peta tempat",
    mapSubTitle: "Peta skematis; daftar lengkap di halaman Wilayah.",
    programsTitle: "Program",
    storiesTitle: "Cerita",
    ctaTitle: "Dukung kerja di sini",
    ctaActions: [
      { href: "/dukung/", label: "Rekening & QR transfer" },
      { href: "/wilayah/", label: "Kembali ke peta wilayah →" },
    ],
  },
  en: {
    description: "Where Yayasan Nurani Dunia works: {place}.",
    mapTitle: "Place map",
    mapSubTitle: "Schematic map; full list on the Regions page.",
    programsTitle: "Programmes",
    storiesTitle: "Stories",
    ctaTitle: "Support work here",
    ctaActions: [
      { href: "/dukung/", label: "Accounts & transfer QR" },
      { href: "/wilayah/", label: "Back to the regions map →" },
    ],
  },
  es: {
    description: "Zona de trabajo de Yayasan Nurani Dunia: {place}.",
    mapTitle: "Mapa del lugar",
    mapSubTitle: "Mapa esquemático; lista completa en la página de Regiones.",
    programsTitle: "Programas",
    storiesTitle: "Historias",
    ctaTitle: "Apoya el trabajo aquí",
    ctaActions: [
      { href: "/dukung/", label: "Cuentas y QR de transferencia" },
      { href: "/wilayah/", label: "Volver al mapa de regiones →" },
    ],
  },
  zh: {
    description: "Yayasan Nurani Dunia 的工作地区：{place}。",
    mapTitle: "地点地图",
    mapSubTitle: "示意图；完整列表见“地区”页面。",
    programsTitle: "项目",
    storiesTitle: "故事",
    ctaTitle: "支持这里的工作",
    ctaActions: [
      { href: "/dukung/", label: "账户与转账二维码" },
      { href: "/wilayah/", label: "返回地区地图 →" },
    ],
  },
};

export function getLocalizedPlacePages(locale: Locale): PlacePage[] {
  if (locale === "id") return idPlacePages;
  const map = placePageTranslations[locale];
  return idPlacePages.map((place) => {
    const t = map[place.slug];
    if (!t) return place;
    return { ...place, ...t };
  });
}

export function getLegal(locale: Locale, kind: "privacy" | "terms"): {
  copy: LegalTranslation | null;
  draftNotice: string;
  body: ArticleBlock[];
  rail: ArticleRail;
} {
  if (locale === "id") {
    return {
      copy: null,
      draftNotice: idLegal.draftNotice,
      body: kind === "privacy" ? idLegal.privacyBody : idLegal.termsBody,
      rail: idLegal.legalRail(kind === "privacy" ? "terms" : "privacy"),
    };
  }
  const t = legalTranslations[locale];
  return {
    copy: t,
    draftNotice: t.draftNotice,
    body: kind === "privacy" ? t.privacyBody : t.termsBody,
    rail: {
      kind: "summary",
      title: t.rail.title,
      facts: t.rail.facts,
      note: t.rail.note,
      links: [
        { href: "/tentang/kontak/", label: t.rail.links.contact },
        { href: "mailto:admin@nuranidunia.or.id", label: t.rail.links.email },
        kind === "privacy"
          ? { href: "/ketentuan-penggunaan/", label: t.rail.links.terms }
          : { href: "/kebijakan-privasi/", label: t.rail.links.privacy },
      ],
    },
  };
}

const regionNames: Record<Exclude<Locale, "id">, Record<string, string>> = {
  en: {
    "Sumatra & Kalimantan": "Sumatra & Kalimantan",
    Jawa: "Java",
    "Sulawesi & Nusa Tenggara": "Sulawesi & Nusa Tenggara",
    "Maluku & Papua": "Maluku & Papua",
    Nasional: "National",
  },
  es: {
    "Sumatra & Kalimantan": "Sumatra y Kalimantan",
    Jawa: "Java",
    "Sulawesi & Nusa Tenggara": "Sulawesi y Nusa Tenggara",
    "Maluku & Papua": "Maluku y Papúa",
    Nasional: "Nacional",
  },
  zh: {
    "Sumatra & Kalimantan": "苏门答腊与加里曼丹",
    Jawa: "爪哇",
    "Sulawesi & Nusa Tenggara": "苏拉威西与努沙登加拉",
    "Maluku & Papua": "马鲁古与巴布亚",
    Nasional: "全国",
  },
};

export function localizedRegionName(locale: Locale, name: string): string {
  if (locale === "id") return name;
  return regionNames[locale][name] ?? name;
}

export function getLocalizedArchive(locale: Locale): {
  rows: ArchiveRow[];
  vocabulary: ArchiveVocabulary;
} {
  const posts = getLocalizedPosts(locale);
  const postById = new Map(posts.map((post) => [post.id, post]));
  const categories = getLocalizedCategories(locale);
  const ui = getUi(locale);
  const partnerLabel = (key: string) => {
    if (locale === "id") return key;
    if (key === "Mitra lokal") return ui.archivePartnerLocal;
    if (key === "Koalisi masyarakat") return ui.archivePartnerCoalition;
    if (key === "Pengelola unit") return ui.archivePartnerUnit;
    return key;
  };
  const rows: ArchiveRow[] = idArchiveRows
    .filter((row) => locale === "id" || !row.programBergulir)
    .map((row) => {
      if (row.programBergulir) return row;
      const post = postById.get(row.post.id) ?? row.post;
      const cat = categories.find((c) => c.slug === row.categorySlug);
      return {
        ...row,
        post,
        href: `/program/${row.post.category}/${row.post.slug}/`,
        partner: partnerLabel(row.partner),
        region: localizedRegionName(locale, row.region),
        categoryName: cat?.name ?? row.categoryName,
      };
    });
  const vocabCategories = locale === "id" ? archiveCategories : categories;
  const levels = homeCopy[locale].levels.items;
  const regions = idPlaceRegions.map((region) => ({
    name: localizedRegionName(locale, region.name),
    places: region.places,
  }));
  const years = ["2026", "2025", "2024", "2023", ui.before2023];
  const partners = [...new Set(rows.map((row) => row.partner))];
  const places = [...new Set(rows.map((row) => row.post.place))].sort();
  return {
    rows,
    vocabulary: {
      levels,
      categories: vocabCategories,
      partners,
      years,
      regions,
      places,
      total: rows.length,
    },
  };
}

export const homeFiguresFor = (locale: Locale) => getHomeCopy(locale).figures.items;
export const homePublicationsFor = (locale: Locale) => getHomeCopy(locale).publications.items;
export const homeSupportCopy = (locale: Locale) => getHomeCopy(locale).support;

export function placeRegionLabel(locale: Locale, place: string): string {
  return localizedRegionName(locale, idPlaceRegion[place] ?? "Sumatra & Kalimantan");
}
