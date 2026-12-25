/** Page-level head copy for the two legal draft pages. */
import type { Locale } from "../../lib/i18n";

export type LegalPageCopy = {
  privacy: {
    title: string;
    description: string;
    trail: { href?: string; label: string }[];
    headTitle: string;
    deck: string;
    meta: { term: string; detail: string }[];
  };
  terms: {
    title: string;
    description: string;
    trail: { href?: string; label: string }[];
    headTitle: string;
    deck: string;
    meta: { term: string; detail: string }[];
  };
};

export const legalPageCopy: Record<Locale, LegalPageCopy> = {
  id: {
    privacy: {
      title: "Kebijakan Privasi — Yayasan Nurani Dunia",
      description: "Draf kebijakan privasi situs Yayasan Nurani Dunia untuk peninjauan sebelum publikasi.",
      trail: [{ href: "/", label: "Beranda" }, { label: "Kebijakan Privasi" }],
      headTitle: "Kebijakan Privasi",
      deck: "Memahami informasi yang Anda bagikan saat menggunakan situs dan menghubungi yayasan.",
      meta: [
        { term: "Status", detail: "Draf untuk peninjauan" },
        { term: "Tanggal berlaku", detail: "Belum ditetapkan" },
      ],
    },
    terms: {
      title: "Ketentuan Penggunaan — Yayasan Nurani Dunia",
      description: "Draf ketentuan penggunaan situs dan materi Yayasan Nurani Dunia untuk peninjauan sebelum publikasi.",
      trail: [{ href: "/", label: "Beranda" }, { label: "Ketentuan Penggunaan" }],
      headTitle: "Ketentuan Penggunaan",
      deck: "Panduan menggunakan informasi, materi, dan kanal komunikasi di situs Yayasan Nurani Dunia.",
      meta: [
        { term: "Status", detail: "Draf untuk peninjauan" },
        { term: "Tanggal berlaku", detail: "Belum ditetapkan" },
      ],
    },
  },
  en: {
    privacy: {
      title: "Privacy Policy — Yayasan Nurani Dunia",
      description: "Draft privacy policy for the Yayasan Nurani Dunia site, for review before publication.",
      trail: [{ href: "/", label: "Home" }, { label: "Privacy Policy" }],
      headTitle: "Privacy Policy",
      deck: "Understanding the information you share when using the site and contacting the foundation.",
      meta: [
        { term: "Status", detail: "Draft for review" },
        { term: "Effective date", detail: "Not yet set" },
      ],
    },
    terms: {
      title: "Terms of Use — Yayasan Nurani Dunia",
      description: "Draft terms of use for the Yayasan Nurani Dunia site and material, for review before publication.",
      trail: [{ href: "/", label: "Home" }, { label: "Terms of Use" }],
      headTitle: "Terms of Use",
      deck: "Guidance for using information, material, and communication channels on the Yayasan Nurani Dunia site.",
      meta: [
        { term: "Status", detail: "Draft for review" },
        { term: "Effective date", detail: "Not yet set" },
      ],
    },
  },
  es: {
    privacy: {
      title: "Política de privacidad — Yayasan Nurani Dunia",
      description: "Borrador de la política de privacidad del sitio de Yayasan Nurani Dunia para revisión antes de su publicación.",
      trail: [{ href: "/", label: "Inicio" }, { label: "Política de privacidad" }],
      headTitle: "Política de privacidad",
      deck: "Entender la información que compartes al usar el sitio y contactar con la fundación.",
      meta: [
        { term: "Estatus", detail: "Borrador para revisión" },
        { term: "Fecha de entrada en vigor", detail: "Aún no establecida" },
      ],
    },
    terms: {
      title: "Términos de uso — Yayasan Nurani Dunia",
      description: "Borrador de los términos de uso del sitio y los materiales de Yayasan Nurani Dunia para revisión antes de su publicación.",
      trail: [{ href: "/", label: "Inicio" }, { label: "Términos de uso" }],
      headTitle: "Términos de uso",
      deck: "Guía para usar la información, los materiales y los canales de comunicación del sitio de Yayasan Nurani Dunia.",
      meta: [
        { term: "Estatus", detail: "Borrador para revisión" },
        { term: "Fecha de entrada en vigor", detail: "Aún no establecida" },
      ],
    },
  },
  zh: {
    privacy: {
      title: "隐私政策 — Yayasan Nurani Dunia",
      description: "Yayasan Nurani Dunia 网站隐私政策草案，供发布前审阅。",
      trail: [{ href: "/", label: "首页" }, { label: "隐私政策" }],
      headTitle: "隐私政策",
      deck: "了解你在使用网站和联系基金会时提供的信息。",
      meta: [
        { term: "状态", detail: "供审阅的草稿" },
        { term: "生效日期", detail: "尚未确定" },
      ],
    },
    terms: {
      title: "使用条款 — Yayasan Nurani Dunia",
      description: "Yayasan Nurani Dunia 网站及资料使用条款草案，供发布前审阅。",
      trail: [{ href: "/", label: "首页" }, { label: "使用条款" }],
      headTitle: "使用条款",
      deck: "使用 Yayasan Nurani Dunia 网站信息、资料和沟通渠道的指南。",
      meta: [
        { term: "状态", detail: "供审阅的草稿" },
        { term: "生效日期", detail: "尚未确定" },
      ],
    },
  },
};
