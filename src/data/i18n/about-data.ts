/** Localized copy for the /tentang/ section pages. */
import type { Locale } from "../../lib/i18n";
import type { CardItem, ContactGridContent, PageMeta } from "../../lib/types";

export type RailBlock =
  | { kind: "facts"; items: { term: string; detail: string }[] }
  | { kind: "links"; items: { href: string; label: string; spaced?: boolean }[] }
  | { kind: "rule" }
  | { kind: "note"; text: string }
  | { kind: "link"; href: string; label: string };

export type ProseRailCopy = { prose: string[]; rail?: { title: string; blocks: RailBlock[] } };
export type Crumb = { href?: string; label: string };

export type AboutPageCopy = {
  trail: Crumb[];
  title: string;
  description: string;
  lead: { src: string; alt: string; caption: string; credit?: string };
  head: { title: string; pills?: string[]; content: string[]; meta?: PageMeta[] };
  prose: ProseRailCopy;
  links: { title: string; subTitle: string; items: { href: string; title: string; description: string }[] };
  quote: { text: string; source: string };
  cards: { title: string; items: CardItem[] };
  cta: { title: string; body: string; actions: { href: string; label: string }[] };
};

export type VisiMisiCopy = {
  trail: Crumb[];
  title: string;
  description: string;
  lead: { src: string; alt: string; caption: string };
  head: { title: string; content: string[]; meta?: PageMeta[] };
  vision: { title: string; body: string; subTitle: string };
  missions: { title: string; items: CardItem[] };
  values: { title: string; items: CardItem[] };
  participation: {
    title: string;
    text: string;
    items: string[];
    aside: { title: string; text: string; link: { href: string; label: string } };
  };
  cta: { title: string; body: string; actions: { href: string; label: string }[] };
};

export type SejarahCopy = {
  trail: Crumb[];
  title: string;
  description: string;
  lead: { src: string; alt: string; caption: string; credit: string };
  head: { title: string; content: string[]; meta?: PageMeta[] };
  prose: { prose: string[] };
  timeline: { title: string; foot: [string, string]; items: CardItem[] };
  cta: { title: string; body: string; actions: { href: string; label: string }[] };
};

export type TataKelolaCopy = {
  trail: Crumb[];
  title: string;
  description: string;
  head: { title: string; content: string[]; meta?: PageMeta[] };
  prose: ProseRailCopy;
  roles: { title: string; items: CardItem[] };
  cta: { title: string; body: string; actions: { href: string; label: string }[] };
};

export type KontakCopy = {
  trail: Crumb[];
  title: string;
  description: string;
  head: { title: string; content: string[]; meta?: PageMeta[] };
  details: ContactGridContent["details"];
  form: ContactGridContent["form"];
};

const img = {
  team: "/assets/img/team.jpg",
  peace: "/assets/img/peace-banner.jpg",
  archive: "/assets/img/archive-1999.jpg",
  aceh: "/assets/img/hero-aceh.jpg",
};

const idAbout: AboutPageCopy = {
  trail: [{ href: "/", label: "Beranda" }, { label: "Tentang" }],
  title: "Tentang — Yayasan Nurani Dunia",
  description: "Tentang Yayasan Nurani Dunia: lembaga sosial nirlaba dan nonpartisan, Jakarta sejak 1999.",
  lead: {
    src: img.team,
    alt: "Warga dan tim Yayasan Nurani Dunia berfoto bersama di depan truk bantuan.",
    caption: "Warga dan tim Yayasan Nurani Dunia.",
  },
  head: {
    title: "Tentang Nurani Dunia",
    content: [
      "Lembaga sosial nirlaba dan nonpartisan yang didirikan untuk menumbuhkan modal sosial: komunitas yang tangguh, responsif, dan mandiri.",
    ],
    meta: [
      { term: "Berdiri", detail: "1999" },
      { term: "Pendiri", detail: "Imam Budidarmawan Prasodjo" },
      { term: "Kantor", detail: "Jakarta Pusat" },
      { term: "Status", detail: "Nirlaba · nonpartisan" },
    ],
  },
  prose: {
    prose: [
      "Yayasan Nurani Dunia (YND) bekerja bersama masyarakat yang terdampak bencana alam, konflik sosial, dan ketidakadilan sosial-ekonomi. Setiap program dirancang agar warga dapat bangkit dan menata kembali hidupnya secara berkelanjutan.",
      "Kerja YND bertumpu pada pembangunan yang partisipatif dan terpadu — pendidikan, ekonomi, sosial, budaya, kesehatan, dan lingkungan — dengan menjunjung tinggi prinsip transparansi, kejujuran, keadilan, tanggung jawab, dan inklusivitas.",
      "Bagi YND, pendidikan dan pemberdayaan adalah kunci. Sekolah dibangun kembali, kebutuhan dasar dipenuhi melalui dapur gotong royong dan hunian layak, dan program mata pencaharian dirancang agar penyintas dapat hidup bermartabat — bahkan lebih baik dari sebelumnya.",
    ],
    rail: {
      title: "Prinsip",
      blocks: [
        {
          kind: "facts",
          items: [
            { term: "Partisipasi", detail: "Warga merencanakan, membangun, lalu mengelolanya sendiri." },
            { term: "Inklusif", detail: "Tanpa membedakan suku, ras, atau agama." },
            { term: "Akuntabel", detail: "Laporan dan publikasi terbuka untuk diperiksa." },
          ],
        },
      ],
    },
  },
  links: {
    title: "Yang bisa diperiksa",
    subTitle: "Empat halaman untuk mengenal yayasan, arah kerja, dan cara menghubunginya.",
    items: [
      { href: "/tentang/visi-misi/", title: "Visi & misi", description: "Arah perubahan, enam misi, lima nilai, dan prinsip partisipasi yang menjaga cara kerja yayasan." },
      { href: "/tentang/sejarah/", title: "Sejarah", description: "Dari <em>Indonesia Menangis</em> pada 1999 sampai Sekolah Perdamaian, Aceh, dan jembatan gantung." },
      { href: "/tentang/tata-kelola/", title: "Tata kelola", description: "Pembina, pengawas, pengurus, dan pelaksana — serta prinsip akuntabilitas." },
      { href: "/tentang/kontak/", title: "Kontak", description: "Kantor pusat, telepon, surel, dan rekening resmi yayasan." },
    ],
  },
  quote: {
    text: "Kami tidak hanya menghadirkan pemulihan, tetapi juga membuka <em>kesempatan baru</em> menuju masa depan yang lebih tangguh, adil, dan penuh harapan.",
    source: "Tentang Kami, Yayasan Nurani Dunia",
  },
  cards: {
    title: "Lima prinsip",
    items: [
      { title: "Transparansi", body: "Dokumen dan laporan dapat diperiksa publik." },
      { title: "Kejujuran", body: "Yang belum selesai dikatakan belum selesai." },
      { title: "Keadilan", body: "Bantuan tanpa membedakan latar belakang." },
      { title: "Tanggung jawab", body: "Setiap program punya pemilik dan catatan." },
      { title: "Inklusivitas", body: "Warga menjadi pelaku, bukan penonton." },
    ],
  },
  cta: {
    title: "Ada pertanyaan?",
    body: "Kantor pusat berada di Jl. Proklamasi No. 37, Pegangsaan Menteng, Jakarta Pusat 10320. Untuk kemitraan, program, media, atau donasi, mulai dari halaman kontak.",
    actions: [
      { href: "/tentang/kontak/", label: "Hubungi kami" },
      { href: "mailto:admin@nuranidunia.or.id", label: "Kirim surel" },
    ],
  },
};

const enAbout: AboutPageCopy = {
  trail: [{ href: "/", label: "Home" }, { label: "About" }],
  title: "About — Yayasan Nurani Dunia",
  description: "About Yayasan Nurani Dunia: a non-profit, non-partisan social foundation, Jakarta since 1999.",
  lead: {
    src: img.team,
    alt: "Residents and the Yayasan Nurani Dunia team posing together in front of an aid truck.",
    caption: "Residents and the Yayasan Nurani Dunia team.",
  },
  head: {
    title: "About Nurani Dunia",
    content: [
      "A non-profit, non-partisan social foundation founded to grow social capital: resilient, responsive, and self-reliant communities.",
    ],
    meta: [
      { term: "Founded", detail: "1999" },
      { term: "Founder", detail: "Imam Budidarmawan Prasodjo" },
      { term: "Office", detail: "Central Jakarta" },
      { term: "Status", detail: "Non-profit · non-partisan" },
    ],
  },
  prose: {
    prose: [
      "Yayasan Nurani Dunia (YND) works alongside communities affected by natural disasters, social conflict, and socio-economic injustice. Every programme is designed so residents can recover and rebuild their lives sustainably.",
      "YND's work rests on participatory and integrated development — education, economy, social affairs, culture, health, and environment — upholding the principles of transparency, honesty, justice, responsibility, and inclusivity.",
      "For YND, education and empowerment are key. Schools are rebuilt, basic needs are met through communal kitchens and decent housing, and livelihood programmes are designed so survivors can live with dignity — even better than before.",
    ],
    rail: {
      title: "Principles",
      blocks: [
        {
          kind: "facts",
          items: [
            { term: "Participation", detail: "Residents plan, build, and then manage it themselves." },
            { term: "Inclusive", detail: "Without distinguishing ethnicity, race, or religion." },
            { term: "Accountable", detail: "Reports and publications are open to scrutiny." },
          ],
        },
      ],
    },
  },
  links: {
    title: "What you can check",
    subTitle: "Four pages to get to know the foundation, its direction, and how to reach it.",
    items: [
      { href: "/tentang/visi-misi/", title: "Vision & mission", description: "Direction of change, six missions, five values, and the principle of participation that guides the foundation's work." },
      { href: "/tentang/sejarah/", title: "History", description: "From <em>Indonesia Menangis</em> in 1999 to Peace Schools, Aceh, and suspension bridges." },
      { href: "/tentang/tata-kelola/", title: "Governance", description: "Trustees, supervisors, management, and executors — plus the principle of accountability." },
      { href: "/tentang/kontak/", title: "Contact", description: "Head office, telephone, email, and official foundation accounts." },
    ],
  },
  quote: {
    text: "We bring not only recovery, but also <em>new opportunities</em> toward a more resilient, just, and hopeful future.",
    source: "About Us, Yayasan Nurani Dunia",
  },
  cards: {
    title: "Five principles",
    items: [
      { title: "Transparency", body: "Documents and reports can be examined by the public." },
      { title: "Honesty", body: "What is not finished is said to be unfinished." },
      { title: "Justice", body: "Aid without discriminating on background." },
      { title: "Responsibility", body: "Every programme has an owner and a record." },
      { title: "Inclusivity", body: "Residents are actors, not spectators." },
    ],
  },
  cta: {
    title: "Questions?",
    body: "The head office is at Jl. Proklamasi No. 37, Pegangsaan Menteng, Central Jakarta 10320. For partnerships, programmes, media, or donations, start from the contact page.",
    actions: [
      { href: "/tentang/kontak/", label: "Contact us" },
      { href: "mailto:admin@nuranidunia.or.id", label: "Send an email" },
    ],
  },
};

const esAbout: AboutPageCopy = {
  trail: [{ href: "/", label: "Inicio" }, { label: "Acerca de" }],
  title: "Acerca de — Yayasan Nurani Dunia",
  description: "Acerca de Yayasan Nurani Dunia: fundación social sin ánimo de lucro y apartidista, Yakarta desde 1999.",
  lead: {
    src: img.team,
    alt: "Vecinos y el equipo de Yayasan Nurani Dunia posando juntos frente a un camión de ayuda.",
    caption: "Vecinos y el equipo de Yayasan Nurani Dunia.",
  },
  head: {
    title: "Acerca de Nurani Dunia",
    content: [
      "Fundación social sin ánimo de lucro y apartidista creada para cultivar capital social: comunidades resilientes, receptivas y autónomas.",
    ],
    meta: [
      { term: "Fundación", detail: "1999" },
      { term: "Fundador", detail: "Imam Budidarmawan Prasodjo" },
      { term: "Oficina", detail: "Yakarta Central" },
      { term: "Estatus", detail: "Sin ánimo de lucro · apartidista" },
    ],
  },
  prose: {
    prose: [
      "Yayasan Nurani Dunia (YND) trabaja junto a comunidades afectadas por desastres naturales, conflictos sociales y desigualdad socioeconómica. Cada programa se diseña para que los vecinos puedan recuperarse y reorganizar sus vidas de forma sostenible.",
      "El trabajo de YND se basa en un desarrollo participativo e integrado —educación, economía, asuntos sociales, cultura, salud y medio ambiente— y defiende los principios de transparencia, honestidad, justicia, responsabilidad e inclusión.",
      "Para YND, la educación y el empoderamiento son la clave. Se reconstruyen escuelas, se atienden las necesidades básicas mediante cocinas comunitarias y vivienda digna, y se diseñan programas de sustento para que los supervivientes vivan con dignidad, incluso mejor que antes.",
    ],
    rail: {
      title: "Principios",
      blocks: [
        {
          kind: "facts",
          items: [
            { term: "Participación", detail: "Los vecinos planifican, construyen y luego gestionan por sí mismos." },
            { term: "Inclusivo", detail: "Sin distinción de etnia, raza o religión." },
            { term: "Rendición de cuentas", detail: "Los informes y publicaciones están abiertos a revisión." },
          ],
        },
      ],
    },
  },
  links: {
    title: "Qué puedes consultar",
    subTitle: "Cuatro páginas para conocer la fundación, su rumbo y cómo contactarla.",
    items: [
      { href: "/tentang/visi-misi/", title: "Visión y misión", description: "Dirección del cambio, seis misiones, cinco valores y el principio de participación que guía el trabajo de la fundación." },
      { href: "/tentang/sejarah/", title: "Historia", description: "Desde <em>Indonesia Menangis</em> en 1999 hasta las Escuelas de la Paz, Aceh y los puentes colgantes." },
      { href: "/tentang/tata-kelola/", title: "Gobernanza", description: "Patronos, supervisores, directivos y ejecutores, además del principio de rendición de cuentas." },
      { href: "/tentang/kontak/", title: "Contacto", description: "Oficina central, teléfono, correo electrónico y cuentas oficiales de la fundación." },
    ],
  },
  quote: {
    text: "No solo traemos recuperación, sino también <em>nuevas oportunidades</em> hacia un futuro más resiliente, justo y esperanzador.",
    source: "Sobre nosotros, Yayasan Nurani Dunia",
  },
  cards: {
    title: "Cinco principios",
    items: [
      { title: "Transparencia", body: "Los documentos e informes pueden ser examinados por el público." },
      { title: "Honestidad", body: "Lo que no está terminado se dice que no está terminado." },
      { title: "Justicia", body: "Ayuda sin distinguir orígenes." },
      { title: "Responsabilidad", body: "Cada programa tiene un responsable y un registro." },
      { title: "Inclusión", body: "Los vecinos son protagonistas, no espectadores." },
    ],
  },
  cta: {
    title: "¿Tienes preguntas?",
    body: "La oficina central está en Jl. Proklamasi No. 37, Pegangsaan Menteng, Yakarta Central 10320. Para alianzas, programas, medios o donaciones, empieza por la página de contacto.",
    actions: [
      { href: "/tentang/kontak/", label: "Contáctanos" },
      { href: "mailto:admin@nuranidunia.or.id", label: "Enviar un correo" },
    ],
  },
};

const zhAbout: AboutPageCopy = {
  trail: [{ href: "/", label: "首页" }, { label: "关于" }],
  title: "关于 — Yayasan Nurani Dunia",
  description: "关于 Yayasan Nurani Dunia：非营利、无党派的社会基金会，自 1999 年扎根雅加达。",
  lead: {
    src: img.team,
    alt: "居民与 Yayasan Nurani Dunia 团队在援助卡车前合影。",
    caption: "居民与 Yayasan Nurani Dunia 团队。",
  },
  head: {
    title: "关于 Nurani Dunia",
    content: [
      "一个非营利、无党派的社会基金会，致力于培育社会资本：建设有韧性、响应及时且自主的社区。",
    ],
    meta: [
      { term: "成立", detail: "1999" },
      { term: "创始人", detail: "Imam Budidarmawan Prasodjo" },
      { term: "办公室", detail: "雅加达中部" },
      { term: "性质", detail: "非营利 · 无党派" },
    ],
  },
  prose: {
    prose: [
      "Yayasan Nurani Dunia（YND）与受自然灾害、社会冲突和社会经济不公影响的社区并肩工作。每个项目都旨在帮助居民重新振作，并可持续地重建生活。",
      "YND 的工作立足于参与式和综合发展——涵盖教育、经济、社会、文化、健康与环境——并秉持透明、诚实、公正、责任和包容的原则。",
      "对 YND 而言，教育与赋能是关键。重建学校，通过社区厨房和适居住房满足基本需求，并设计生计项目，让受灾群众有尊严地生活——甚至比灾前更好。",
    ],
    rail: {
      title: "原则",
      blocks: [
        {
          kind: "facts",
          items: [
            { term: "参与", detail: "居民共同规划、建设，然后自行管理。" },
            { term: "包容", detail: "不分民族、种族或宗教。" },
            { term: "负责", detail: "报告与出版物公开接受查阅。" },
          ],
        },
      ],
    },
  },
  links: {
    title: "可查阅内容",
    subTitle: "四个页面，带你了解基金会、工作方向以及联系方式。",
    items: [
      { href: "/tentang/visi-misi/", title: "愿景与使命", description: "变革方向、六项使命、五大价值观，以及维系基金会工作方式的参与原则。" },
      { href: "/tentang/sejarah/", title: "历史", description: "从 1999 年的 <em>Indonesia Menangis</em> 到和平学校、亚齐和吊桥。" },
      { href: "/tentang/tata-kelola/", title: "治理", description: "理事会、监事会、管理层和执行团队——以及问责原则。" },
      { href: "/tentang/kontak/", title: "联系方式", description: "总部办公室、电话、电子邮箱和基金会官方账户。" },
    ],
  },
  quote: {
    text: "我们不仅带来恢复，也开启通往更有韧性、更公正、更有希望的未来的<em>新机会</em>。",
    source: "关于我们，Yayasan Nurani Dunia",
  },
  cards: {
    title: "五项原则",
    items: [
      { title: "透明", body: "文件与报告可供公众查阅。" },
      { title: "诚实", body: "尚未完成的事，就如实说明尚未完成。" },
      { title: "公正", body: "援助不因背景而区别对待。" },
      { title: "责任", body: "每个项目都有负责人和记录。" },
      { title: "包容", body: "居民是行动者，而非旁观者。" },
    ],
  },
  cta: {
    title: "有疑问？",
    body: "总部位于 Jl. Proklamasi No. 37, Pegangsaan Menteng, Jakarta Pusat 10320。无论是合作、项目、媒体还是捐赠，都可以从联系方式页面开始。",
    actions: [
      { href: "/tentang/kontak/", label: "联系我们" },
      { href: "mailto:admin@nuranidunia.or.id", label: "发送邮件" },
    ],
  },
};

export const aboutPageCopy: Record<Locale, AboutPageCopy> = {
  id: idAbout,
  en: enAbout,
  es: esAbout,
  zh: zhAbout,
};

export const visiMisiCopy: Record<Locale, VisiMisiCopy> = {
  id: {
    trail: [
      { href: "/", label: "Beranda" },
      { href: "/tentang/", label: "Tentang" },
      { label: "Visi & misi" },
    ],
    title: "Visi & misi — Yayasan Nurani Dunia",
    description: "Visi, enam misi, lima nilai, dan prinsip partisipasi Yayasan Nurani Dunia.",
    lead: {
      src: img.peace,
      alt: "Warga memegang spanduk “Kita Semua Bersaudara”.",
      caption: "Kampanye damai bersama warga.",
    },
    head: {
      title: "Visi & misi",
      content: ["Arah perubahan, enam misi, lima nilai, dan prinsip yang menjaga cara kerja yayasan."],
      meta: [
        { term: "Sumber", detail: "Tentang Kami" },
        { term: "Diperbarui", detail: "2025" },
      ],
    },
    vision: {
      title: "Visi",
      body: "Menjadi lembaga nirlaba yang mendorong lahirnya masyarakat Indonesia yang <em>damai, inklusif, mandiri, dan berdaya</em> — dengan menempatkan solidaritas sosial, pendidikan dan pemberdayaan sebagai kekuatan utama pembangunan bangsa.",
      subTitle: "Visi ini menuntun pilihan program: bukan hanya memulihkan apa yang rusak, tetapi membuka kesempatan baru bagi warga untuk menentukan arah hidupnya.",
    },
    missions: {
      title: "Enam misi",
      items: [
        { title: "Menyediakan bantuan cepat, tepat, dan efektif untuk korban bencana alam maupun konflik sosial." },
        { title: "Membangun kembali sekolah, rumah, fasilitas kesehatan, dan ekonomi melalui pendekatan partisipatif bersama masyarakat." },
        { title: "Mendorong rekonsiliasi lintas agama, budaya, dan kelompok sosial sebagai upaya perdamaian berkelanjutan." },
        { title: "Menumbuhkan kesadaran publik melalui media, kampanye sosial, seni, dan pendidikan." },
        { title: "Mengembangkan program pemberdayaan berbasis kearifan lokal yang berorientasi pada keberlanjutan." },
        { title: "Membentuk yayasan-yayasan lokal sebagai mitra lapangan agar program terus hidup di tengah masyarakat." },
      ],
    },
    values: {
      title: "Lima nilai",
      items: [
        { title: "Transparansi", body: "Dokumen dapat diperiksa publik." },
        { title: "Kejujuran", body: "Laporan menyebut yang belum selesai." },
        { title: "Keadilan", body: "Bantuan tanpa membedakan latar belakang." },
        { title: "Tanggung jawab", body: "Setiap program punya pemilik." },
        { title: "Inklusivitas", body: "Warga menjadi pelaku utama." },
      ],
    },
    participation: {
      title: "Partisipasi masyarakat",
      text: "Dalam setiap kegiatan atau program, YND mengutamakan keterlibatan masyarakat dan semangat gotong royong yang inklusif serta integratif. Warga tidak hanya menerima manfaat; mereka ikut merencanakan, membangun, dan mengelola.",
      items: [
        "Mendorong terbentuknya lembaga sosial masyarakat lokal, dari dalam maupun luar daerah, selama visi dan prinsip kerjanya sejalan dengan YND.",
        "Membuka ruang bagi individu, pemerintah, sektor swasta, dan lembaga sosial yang memiliki tujuan sejalan untuk mendukung kerja yayasan.",
      ],
      aside: {
        title: "Dukungan kerja",
        text: "YND bekerja bersama lembaga pemerintah, dunia usaha, perguruan tinggi, lembaga NGO, dan mitra luar negeri yang memiliki tujuan sejalan dengan yayasan.",
        link: { href: "/mitra/", label: "Lihat mitra" },
      },
    },
    cta: {
      title: "Langkah berikutnya",
      body: "Mulai dari program yang paling dekat dengan tempat Anda, atau periksa rekam jejak yayasan lebih dulu.",
      actions: [
        { href: "/program/", label: "Lihat enam program" },
        { href: "/assets/docs/laporan-pertanggungjawaban-2026.pdf", label: "Baca laporan" },
      ],
    },
  },
  en: {
    trail: [
      { href: "/", label: "Home" },
      { href: "/tentang/", label: "About" },
      { label: "Vision & mission" },
    ],
    title: "Vision & mission — Yayasan Nurani Dunia",
    description: "Vision, six missions, five values, and principles of participation of Yayasan Nurani Dunia.",
    lead: {
      src: img.peace,
      alt: "Residents holding a “We Are All Siblings” banner.",
      caption: "Peace campaign with residents.",
    },
    head: {
      title: "Vision & mission",
      content: ["Direction of change, six missions, five values, and the principles that guide how the foundation works."],
      meta: [
        { term: "Source", detail: "About Us" },
        { term: "Updated", detail: "2025" },
      ],
    },
    vision: {
      title: "Vision",
      body: "To be a non-profit institution that helps bring about an Indonesian society that is <em>peaceful, inclusive, self-reliant, and empowered</em> — placing social solidarity, education, and empowerment as the main forces of national development.",
      subTitle: "This vision guides programme choices: not only restoring what is broken, but opening new opportunities for residents to shape the direction of their lives.",
    },
    missions: {
      title: "Six missions",
      items: [
        { title: "Provide fast, accurate, and effective aid for victims of natural disasters and social conflict." },
        { title: "Rebuild schools, homes, health facilities, and livelihoods through a participatory approach with communities." },
        { title: "Encourage reconciliation across religions, cultures, and social groups as a path to lasting peace." },
        { title: "Grow public awareness through media, social campaigns, art, and education." },
        { title: "Develop empowerment programmes grounded in local wisdom and oriented toward sustainability." },
        { title: "Establish local foundations as field partners so programmes keep living within communities." },
      ],
    },
    values: {
      title: "Five values",
      items: [
        { title: "Transparency", body: "Documents can be examined by the public." },
        { title: "Honesty", body: "Reports name what is not finished." },
        { title: "Justice", body: "Aid without discriminating on background." },
        { title: "Responsibility", body: "Every programme has an owner." },
        { title: "Inclusivity", body: "Residents are the main actors." },
      ],
    },
    participation: {
      title: "Community participation",
      text: "In every activity or programme, YND prioritises community involvement and an inclusive, integrative spirit of mutual cooperation. Residents do not merely receive benefits; they help plan, build, and manage.",
      items: [
        "Encourage the formation of local community social institutions, from within or outside the area, as long as their vision and working principles align with YND.",
        "Open space for individuals, government, the private sector, and social institutions with shared goals to support the foundation's work.",
      ],
      aside: {
        title: "Supporting the work",
        text: "YND works with government institutions, businesses, universities, NGOs, and international partners whose goals align with the foundation.",
        link: { href: "/mitra/", label: "View partners" },
      },
    },
    cta: {
      title: "Next step",
      body: "Start with the programme closest to where you are, or examine the foundation's track record first.",
      actions: [
        { href: "/program/", label: "View the six programmes" },
        { href: "/assets/docs/laporan-pertanggungjawaban-2026.pdf", label: "Read the report" },
      ],
    },
  },
  es: {
    trail: [
      { href: "/", label: "Inicio" },
      { href: "/tentang/", label: "Acerca de" },
      { label: "Visión y misión" },
    ],
    title: "Visión y misión — Yayasan Nurani Dunia",
    description: "Visión, seis misiones, cinco valores y principios de participación de Yayasan Nurani Dunia.",
    lead: {
      src: img.peace,
      alt: "Vecinos sosteniendo una pancarta «Todos somos hermanos».",
      caption: "Campaña por la paz con los vecinos.",
    },
    head: {
      title: "Visión y misión",
      content: ["Dirección del cambio, seis misiones, cinco valores y los principios que guían el trabajo de la fundación."],
      meta: [
        { term: "Fuente", detail: "Sobre nosotros" },
        { term: "Actualizado", detail: "2025" },
      ],
    },
    vision: {
      title: "Visión",
      body: "Ser una institución sin ánimo de lucro que impulse el nacimiento de una sociedad indonesia <em>pacífica, inclusiva, autónoma y empoderada</em>, colocando la solidaridad social, la educación y el empoderamiento como fuerzas principales del desarrollo nacional.",
      subTitle: "Esta visión guía la elección de programas: no solo restaurar lo dañado, sino abrir nuevas oportunidades para que los vecinos decidan el rumbo de sus vidas.",
    },
    missions: {
      title: "Seis misiones",
      items: [
        { title: "Proporcionar ayuda rápida, precisa y eficaz a las víctimas de desastres naturales y conflictos sociales." },
        { title: "Reconstruir escuelas, viviendas, centros de salud y la economía mediante un enfoque participativo con las comunidades." },
        { title: "Impulsar la reconciliación entre religiones, culturas y grupos sociales como camino hacia una paz sostenible." },
        { title: "Cultivar la conciencia pública a través de medios, campañas sociales, arte y educación." },
        { title: "Desarrollar programas de empoderamiento basados en saberes locales y orientados a la sostenibilidad." },
        { title: "Formar fundaciones locales como socios de campo para que los programas sigan vivos en las comunidades." },
      ],
    },
    values: {
      title: "Cinco valores",
      items: [
        { title: "Transparencia", body: "Los documentos pueden ser examinados por el público." },
        { title: "Honestidad", body: "Los informes nombran lo que no está terminado." },
        { title: "Justicia", body: "Ayuda sin distinguir orígenes." },
        { title: "Responsabilidad", body: "Cada programa tiene un responsable." },
        { title: "Inclusión", body: "Los vecinos son los protagonistas." },
      ],
    },
    participation: {
      title: "Participación comunitaria",
      text: "En cada actividad o programa, YND prioriza la implicación comunitaria y el espíritu inclusivo e integrador de la ayuda mutua. Los vecinos no solo reciben beneficios: participan en planificar, construir y gestionar.",
      items: [
        "Impulsar la formación de instituciones sociales comunitarias locales, de dentro o fuera de la zona, siempre que su visión y principios de trabajo coincidan con los de YND.",
        "Abrir espacio a personas, gobiernos, sector privado e instituciones sociales con objetivos afines para apoyar el trabajo de la fundación.",
      ],
      aside: {
        title: "Apoyo al trabajo",
        text: "YND trabaja con instituciones públicas, empresas, universidades, ONG y socios internacionales cuyos objetivos coinciden con los de la fundación.",
        link: { href: "/mitra/", label: "Ver socios" },
      },
    },
    cta: {
      title: "Siguiente paso",
      body: "Empieza por el programa más cercano a tu ubicación, o revisa primero la trayectoria de la fundación.",
      actions: [
        { href: "/program/", label: "Ver los seis programas" },
        { href: "/assets/docs/laporan-pertanggungjawaban-2026.pdf", label: "Leer el informe" },
      ],
    },
  },
  zh: {
    trail: [
      { href: "/", label: "首页" },
      { href: "/tentang/", label: "关于" },
      { label: "愿景与使命" },
    ],
    title: "愿景与使命 — Yayasan Nurani Dunia",
    description: "Yayasan Nurani Dunia 的愿景、六项使命、五大价值观和参与原则。",
    lead: {
      src: img.peace,
      alt: "居民手持“我们都是兄弟姐妹”横幅。",
      caption: "与居民共同开展的和平行动。",
    },
    head: {
      title: "愿景与使命",
      content: ["变革方向、六项使命、五大价值观，以及维系基金会工作方式的原则。"],
      meta: [
        { term: "来源", detail: "关于我们" },
        { term: "更新", detail: "2025" },
      ],
    },
    vision: {
      title: "愿景",
      body: "成为推动印度尼西亚社会走向<em>和平、包容、自主且充满力量</em>的非营利机构——将社会团结、教育与赋能作为国家发展的主要力量。",
      subTitle: "这一愿景指引项目选择：不仅修复受损之处，更为居民开启决定自己人生方向的新机会。",
    },
    missions: {
      title: "六项使命",
      items: [
        { title: "为自然灾害和社会冲突的受害者提供快速、准确、有效的援助。" },
        { title: "与社区共同以参与式方法重建学校、住房、医疗设施和经济。" },
        { title: "推动跨宗教、跨文化和跨群体的和解，以实现持久和平。" },
        { title: "通过媒体、社会倡导、艺术和教育提升公众意识。" },
        { title: "发展立足本地智慧、面向可持续性的赋能项目。" },
        { title: "培育本地基金会作为实地合作伙伴，让项目在社区中持续生根。" },
      ],
    },
    values: {
      title: "五大价值观",
      items: [
        { title: "透明", body: "文件可供公众查阅。" },
        { title: "诚实", body: "报告如实说明尚未完成的事项。" },
        { title: "公正", body: "援助不因背景而区别对待。" },
        { title: "责任", body: "每个项目都有负责人。" },
        { title: "包容", body: "居民是主要行动者。" },
      ],
    },
    participation: {
      title: "社区参与",
      text: "在每项活动或项目中，YND 都优先重视社区参与，以及包容、整合的互助精神。居民不只是受益者，他们还共同规划、建设和管 理。",
      items: [
        "鼓励建立本地社区社会机构，不论来自地区内外，只要其愿景和工作原则与 YND 一致。",
        "为个人、政府、私营部门和社会机构提供空间，共同支持与基金会目标一致的工作。",
      ],
      aside: {
        title: "支持工作",
        text: "YND 与目标一致的政府机构、企业、高校、非政府组织和国际伙伴共同合作。",
        link: { href: "/mitra/", label: "查看合作伙伴" },
      },
    },
    cta: {
      title: "下一步",
      body: "从离你最近的项目开始，或者先查阅基金会的履历。",
      actions: [
        { href: "/program/", label: "查看六大项目" },
        { href: "/assets/docs/laporan-pertanggungjawaban-2026.pdf", label: "阅读报告" },
      ],
    },
  },
};

export const sejarahCopy: Record<Locale, SejarahCopy> = {
  id: {
    trail: [
      { href: "/", label: "Beranda" },
      { href: "/tentang/", label: "Tentang" },
      { label: "Sejarah" },
    ],
    title: "Sejarah — Yayasan Nurani Dunia",
    description: "Sejarah Yayasan Nurani Dunia sejak 1999: Indonesia Menangis, Sekolah Perdamaian, Aceh, dan jembatan gantung.",
    lead: {
      src: img.archive,
      alt: "Kliping berita “Yayasan Nurani Dunia Bagi Beras Untuk Warga Resettlement”.",
      caption: "Arsip pemberitaan awal: bantuan beras untuk warga resettlement.",
      credit: "Dokumentasi Yayasan Nurani Dunia",
    },
    head: {
      title: "Sejarah",
      content: ["Dari <em>Indonesia Menangis</em> pada 1999 sampai kerja yang menetap di banyak tempat — sekolah, rumah, air bersih, dan jembatan."],
      meta: [
        { term: "Berdiri", detail: "1999" },
        { term: "Pendiri", detail: "Imam Budidarmawan Prasodjo" },
        { term: "Sumber", detail: "Catatan pendiri &amp; arsip yayasan" },
      ],
    },
    prose: {
      prose: [
        "Yayasan Nurani Dunia lahir pada 1999, di tengah gelombang kekerasan antarkelompok setelah runtuhnya Orde Baru. Ratusan ribu orang kehilangan rumah; kamp-kamp pengungsian tumbuh di Maluku, Sulawesi, dan Kalimantan.",
        "YND didirikan bersama akademisi, wartawan, dan aktivis. Mahasiswa dari berbagai kampus bergabung sebagai relawan; dukungan datang dari perusahaan, lembaga swadaya masyarakat, pemerintah, dan TNI. Semangatnya satu: <strong>Kita Semua Bersaudara</strong>.",
        "Dari respon darurat, kerja berkembang menjadi pembangunan yang dikelola warga. Sekolah, rumah, fasilitas kesehatan, air bersih, dan usaha kecil menjadi cara yayasan menetap di tempat yang pernah dilanda bencana atau konflik.",
      ],
    },
    timeline: {
      title: "Linimasa",
      foot: [
        "Disusun dari catatan pendiri, Tentang Kami, dan halaman program yayasan.",
        "Arsip asli disimpan oleh yayasan.",
      ],
      items: [
        { subTitle: "1997", title: "Pulang ke Indonesia", body: "Imam Budidarmawan Prasodjo menyelesaikan doktor di Brown University dan kembali mengajar di Fakultas Ilmu Sosial dan Ilmu Politik Universitas Indonesia." },
        { subTitle: "1998", title: "Reformasi Damai", body: "Di tengah gelombang reformasi, ia terlibat gerakan mahasiswa dan mengusulkan konsep <em>Reformasi Damai</em> agar protes berlangsung tanpa kekerasan." },
        { subTitle: "1999", title: "Yayasan berdiri", body: "Bersama akademisi, wartawan, dan aktivis, YND didirikan dengan semangat <em>Kita Semua Bersaudara</em>. Kampanye <em>Indonesia Menangis</em> — film, poster, dan iklan layanan masyarakat — membawa persoalan pengungsi ke ruang publik." },
        { subTitle: "2002", title: "Sekolah Perdamaian", body: "Di Maluku Utara, warga Muslim dan Kristen membangun satu sekolah secara gotong royong dalam enam bulan. Model yang sama berlanjut di Desa Matako, Poso — desa terpencil yang tetap utuh di tengah konflik.", file: "/assets/img/peace-banner.jpg", alt: "Warga memegang spanduk “Kita Semua Bersaudara”." },
        { subTitle: "2004", title: "Aceh", body: "Gempa dan tsunami memicu respon cepat. Posko solidaritas mengumpulkan logistik; bantuan darurat berlanjut menjadi rehabilitasi dan rekonstruksi partisipatif.", file: "/assets/img/hero-aceh.jpg", alt: "Upacara bendera di depan bangunan yang rusak di Aceh." },
        { subTitle: "2005–2006", title: "Nias dan Yogyakarta", body: "Gempa Nias dan Yogyakarta menambah rangkaian respon darurat. Rumah dan sekolah dibangun kembali bersama warga." },
        { subTitle: "2009–2010", title: "Padang, Mentawai, Merapi", body: "Bencana datang berganti-ganti lokasi. Pendekatan tetap: bantuan darurat, lalu pemulihan yang dikelola warga." },
        { subTitle: "2011", title: "Jembatan gantung", body: "YND mendampingi Toni Ruttimann, relawan asal Swiss, membangun jembatan bagi desa yang terputus aksesnya. Hingga 9 September 2025 tercatat 134 jembatan gantung." },
        { subTitle: "2018", title: "Palu dan Lombok", body: "Gempa, likuefaksi, dan gelombang pengungsian di Sulawesi Tengah dan Lombok." },
        { subTitle: "2022–2023", title: "Cianjur dan Maluku", body: "Respon bencana di Cianjur dan Maluku, dengan pola pendampingan yang sama." },
        { subTitle: "2025", title: "Rekam jejak hari ini", body: "Yayasan mencatat 24 sekolah, 4 pusat kesehatan, 11 perpustakaan komunitas, 10 perpustakaan kampus, 3 pusat pelatihan, 87 rumah permanen, dan 134 jembatan gantung.", file: "/assets/img/team.jpg", alt: "Tim dan warga berfoto di depan truk bantuan." },
      ],
    },
    cta: {
      title: "Dari sejarah ke kerja hari ini",
      body: "Sejarah yayasan tidak berhenti pada arsip. Setiap tempat di linimasa ini terhubung ke program yang masih berjalan dan dokumen yang dapat diperiksa.",
      actions: [
        { href: "/program/", label: "Lihat rekam program" },
        { href: "/laporan/", label: "Periksa laporan" },
      ],
    },
  },
  en: {
    trail: [
      { href: "/", label: "Home" },
      { href: "/tentang/", label: "About" },
      { label: "History" },
    ],
    title: "History — Yayasan Nurani Dunia",
    description: "History of Yayasan Nurani Dunia since 1999: Indonesia Menangis, Peace Schools, Aceh, and suspension bridges.",
    lead: {
      src: img.archive,
      alt: "News clipping “Yayasan Nurani Dunia Distributes Rice for Resettlement Residents”.",
      caption: "Early press archive: rice aid for resettlement residents.",
      credit: "Yayasan Nurani Dunia documentation",
    },
    head: {
      title: "History",
      content: ["From <em>Indonesia Menangis</em> in 1999 to work that has taken root in many places — schools, homes, clean water, and bridges."],
      meta: [
        { term: "Founded", detail: "1999" },
        { term: "Founder", detail: "Imam Budidarmawan Prasodjo" },
        { term: "Source", detail: "Founder's notes &amp; foundation archive" },
      ],
    },
    prose: {
      prose: [
        "Yayasan Nurani Dunia was born in 1999, amid a wave of intergroup violence after the fall of the New Order. Hundreds of thousands lost their homes; refugee camps grew in Maluku, Sulawesi, and Kalimantan.",
        "YND was founded with academics, journalists, and activists. Students from many campuses joined as volunteers; support came from companies, non-governmental organisations, government, and the military. The spirit was one: <strong>We Are All Siblings</strong>.",
        "From emergency response, the work grew into community-managed development. Schools, homes, health facilities, clean water, and small enterprises became the foundation's way of staying in places once hit by disaster or conflict.",
      ],
    },
    timeline: {
      title: "Timeline",
      foot: [
        "Compiled from the founder's notes, About Us, and the foundation's programme pages.",
        "The original archive is kept by the foundation.",
      ],
      items: [
        { subTitle: "1997", title: "Return to Indonesia", body: "Imam Budidarmawan Prasodjo completed his doctorate at Brown University and returned to teach at the Faculty of Social and Political Sciences, University of Indonesia." },
        { subTitle: "1998", title: "Peaceful Reform", body: "During the reform wave, he joined the student movement and proposed the concept of <em>Peaceful Reform</em> so protests could take place without violence." },
        { subTitle: "1999", title: "The foundation is established", body: "With academics, journalists, and activists, YND was founded in the spirit of <em>We Are All Siblings</em>. The <em>Indonesia Menangis</em> campaign — films, posters, and public service announcements — brought the plight of refugees into the public sphere." },
        { subTitle: "2002", title: "Peace School", body: "In North Maluku, Muslim and Christian residents built a school together through mutual cooperation in six months. The same model continued in Matako Village, Poso — a remote village that remained intact amid conflict.", file: "/assets/img/peace-banner.jpg", alt: "Residents holding a “We Are All Siblings” banner." },
        { subTitle: "2004", title: "Aceh", body: "The earthquake and tsunami triggered a rapid response. A solidarity post gathered logistics; emergency aid continued into participatory rehabilitation and reconstruction.", file: "/assets/img/hero-aceh.jpg", alt: "Flag ceremony in front of a damaged building in Aceh." },
        { subTitle: "2005–2006", title: "Nias and Yogyakarta", body: "The Nias and Yogyakarta earthquakes added to the chain of emergency responses. Homes and schools were rebuilt together with residents." },
        { subTitle: "2009–2010", title: "Padang, Mentawai, Merapi", body: "Disasters struck in different places one after another. The approach stayed the same: emergency aid, then community-managed recovery." },
        { subTitle: "2011", title: "Suspension bridges", body: "YND accompanied Toni Ruttimann, a Swiss volunteer, building bridges for villages cut off from access. By 9 September 2025, 134 suspension bridges had been recorded." },
        { subTitle: "2018", title: "Palu and Lombok", body: "Earthquakes, liquefaction, and waves of displacement in Central Sulawesi and Lombok." },
        { subTitle: "2022–2023", title: "Cianjur and Maluku", body: "Disaster response in Cianjur and Maluku, with the same pattern of accompaniment." },
        { subTitle: "2025", title: "Track record today", body: "The foundation records 24 schools, 4 health centres, 11 community libraries, 10 campus libraries, 3 training centres, 87 permanent homes, and 134 suspension bridges.", file: "/assets/img/team.jpg", alt: "Team and residents posing in front of an aid truck." },
      ],
    },
    cta: {
      title: "From history to today's work",
      body: "The foundation's history does not stop at the archive. Every place on this timeline connects to programmes still running and documents you can check.",
      actions: [
        { href: "/program/", label: "View programme records" },
        { href: "/laporan/", label: "Check the report" },
      ],
    },
  },
  es: {
    trail: [
      { href: "/", label: "Inicio" },
      { href: "/tentang/", label: "Acerca de" },
      { label: "Historia" },
    ],
    title: "Historia — Yayasan Nurani Dunia",
    description: "Historia de Yayasan Nurani Dunia desde 1999: Indonesia Menangis, Escuelas de la Paz, Aceh y puentes colgantes.",
    lead: {
      src: img.archive,
      alt: "Recorte de prensa «Yayasan Nurani Dunia reparte arroz para vecinos de reasentamiento».",
      caption: "Archivo de prensa temprana: ayuda de arroz para vecinos de reasentamiento.",
      credit: "Documentación de Yayasan Nurani Dunia",
    },
    head: {
      title: "Historia",
      content: ["Desde <em>Indonesia Menangis</em> en 1999 hasta un trabajo que se asentó en muchos lugares: escuelas, viviendas, agua limpia y puentes."],
      meta: [
        { term: "Fundación", detail: "1999" },
        { term: "Fundador", detail: "Imam Budidarmawan Prasodjo" },
        { term: "Fuente", detail: "Notas del fundador y archivo de la fundación" },
      ],
    },
    prose: {
      prose: [
        "Yayasan Nurani Dunia nació en 1999, en medio de una ola de violencia entre grupos tras la caída del Nuevo Orden. Cientos de miles de personas perdieron sus hogares; los campamentos de refugiados crecieron en Maluku, Sulawesi y Kalimantan.",
        "YND se fundó junto a académicos, periodistas y activistas. Estudiantes de varias universidades se unieron como voluntarios; el apoyo llegó de empresas, organizaciones no gubernamentales, el gobierno y las fuerzas armadas. El espíritu era uno: <strong>Todos somos hermanos</strong>.",
        "De la respuesta de emergencia, el trabajo evolucionó hacia un desarrollo gestionado por la comunidad. Escuelas, viviendas, centros de salud, agua limpia y pequeños emprendimientos se convirtieron en la manera de la fundación de quedarse en lugares golpeados por desastres o conflictos.",
      ],
    },
    timeline: {
      title: "Cronología",
      foot: [
        "Elaborada a partir de las notas del fundador, Sobre nosotros y las páginas de programas de la fundación.",
        "El archivo original lo conserva la fundación.",
      ],
      items: [
        { subTitle: "1997", title: "Regreso a Indonesia", body: "Imam Budidarmawan Prasodjo completó su doctorado en la Universidad de Brown y volvió a enseñar en la Facultad de Ciencias Sociales y Políticas de la Universidad de Indonesia." },
        { subTitle: "1998", title: "Reforma Pacífica", body: "En medio de la ola reformista, participó en el movimiento estudiantil y propuso el concepto de <em>Reforma Pacífica</em> para que las protestas transcurrieran sin violencia." },
        { subTitle: "1999", title: "Se funda la fundación", body: "Con académicos, periodistas y activistas, YND se fundó con el espíritu de <em>Todos somos hermanos</em>. La campaña <em>Indonesia Menangis</em> —cine, carteles y anuncios de servicio público— llevó el problema de los refugiados al espacio público." },
        { subTitle: "2002", title: "Escuela de la Paz", body: "En Maluku del Norte, vecinos musulmanes y cristianos construyeron juntos una escuela mediante ayuda mutua en seis meses. El mismo modelo continuó en el pueblo de Matako, Poso, una aldea remota que permaneció intacta en medio del conflicto.", file: "/assets/img/peace-banner.jpg", alt: "Vecinos sosteniendo una pancarta «Todos somos hermanos»." },
        { subTitle: "2004", title: "Aceh", body: "El terremoto y el tsunami desencadenaron una respuesta rápida. Un puesto de solidaridad reunió logística; la ayuda de emergencia continuó con rehabilitación y reconstrucción participativas.", file: "/assets/img/hero-aceh.jpg", alt: "Ceremonia de bandera frente a un edificio dañado en Aceh." },
        { subTitle: "2005–2006", title: "Nias y Yogyakarta", body: "Los terremotos de Nias y Yogyakarta se sumaron a la cadena de respuestas de emergencia. Viviendas y escuelas se reconstruyeron junto a los vecinos." },
        { subTitle: "2009–2010", title: "Padang, Mentawai, Merapi", body: "Los desastres llegaron a lugares distintos uno tras otro. El enfoque se mantuvo: ayuda de emergencia y luego recuperación gestionada por la comunidad." },
        { subTitle: "2011", title: "Puentes colgantes", body: "YND acompañó a Toni Ruttimann, voluntario suizo, en la construcción de puentes para pueblos que habían perdido el acceso. Hasta el 9 de septiembre de 2025 se registraron 134 puentes colgantes." },
        { subTitle: "2018", title: "Palu y Lombok", body: "Terremotos, licuefacción y oleadas de desplazamiento en Sulawesi Central y Lombok." },
        { subTitle: "2022–2023", title: "Cianjur y Maluku", body: "Respuesta a desastres en Cianjur y Maluku, con el mismo patrón de acompañamiento." },
        { subTitle: "2025", title: "Trayectoria hoy", body: "La fundación registra 24 escuelas, 4 centros de salud, 11 bibliotecas comunitarias, 10 bibliotecas universitarias, 3 centros de formación, 87 viviendas permanentes y 134 puentes colgantes.", file: "/assets/img/team.jpg", alt: "Equipo y vecinos posando frente a un camión de ayuda." },
      ],
    },
    cta: {
      title: "De la historia al trabajo de hoy",
      body: "La historia de la fundación no se detiene en el archivo. Cada lugar de esta cronología se conecta con programas en marcha y documentos que puedes consultar.",
      actions: [
        { href: "/program/", label: "Ver registros de programas" },
        { href: "/laporan/", label: "Consultar el informe" },
      ],
    },
  },
  zh: {
    trail: [
      { href: "/", label: "首页" },
      { href: "/tentang/", label: "关于" },
      { label: "历史" },
    ],
    title: "历史 — Yayasan Nurani Dunia",
    description: "Yayasan Nurani Dunia 自 1999 年以来的历史：Indonesia Menangis、和平学校、亚齐和吊桥。",
    lead: {
      src: img.archive,
      alt: "新闻剪报《Yayasan Nurani Dunia 为安置区居民发放大米》。",
      caption: "早期报道档案：为安置区居民提供大米援助。",
      credit: "Yayasan Nurani Dunia 资料",
    },
    head: {
      title: "历史",
      content: ["从 1999 年的 <em>Indonesia Menangis</em>，到在多地扎根的工作——学校、住房、清洁饮水和桥梁。"],
      meta: [
        { term: "成立", detail: "1999" },
        { term: "创始人", detail: "Imam Budidarmawan Prasodjo" },
        { term: "来源", detail: "创始人记录与基金会档案" },
      ],
    },
    prose: {
      prose: [
        "Yayasan Nurani Dunia 诞生于 1999 年，正值新秩序政权倒台后群体暴力浪潮之中。数十万人失去家园；马鲁古、苏拉威西和加里曼丹出现了大量难民营。",
        "YND 由学者、记者和活动人士共同创立。各地高校学生作为志愿者加入；企业、非政府组织、政府和军方也提供了支持。信念只有一个：<strong>我们都是兄弟姐妹</strong>。",
        "从紧急响应出发，工作逐渐发展为由居民管理的建设。学校、住房、医疗设施、清洁饮水和小型创业，成为基金会在受灾或冲突地区扎根的方式。",
      ],
    },
    timeline: {
      title: "时间线",
      foot: [
        "根据创始人记录、关于我们以及基金会项目页面整理。",
        "原始档案由基金会保存。",
      ],
      items: [
        { subTitle: "1997", title: "回到印度尼西亚", body: "Imam Budidarmawan Prasodjo 在布朗大学完成博士学位，回到印度尼西亚大学社会与政治科学学院任教。" },
        { subTitle: "1998", title: "和平改革", body: "在改革浪潮中，他参与学生运动，并提出<em>和平改革</em>理念，让抗议以非暴力方式进行。" },
        { subTitle: "1999", title: "基金会成立", body: "YND 与学者、记者和活动人士共同创立，秉持<em>我们都是兄弟姐妹</em>的精神。<em>Indonesia Menangis</em> 运动——电影、海报和公益广告——将难民问题带入公众视野。" },
        { subTitle: "2002", title: "和平学校", body: "在北马鲁古，穆斯林和基督徒居民用六个月时间互助共建了一所学校。同样的模式延续到波索的马塔科村——一个在冲突中保持完整的偏远村庄。", file: "/assets/img/peace-banner.jpg", alt: "居民手持“我们都是兄弟姐妹”横幅。" },
        { subTitle: "2004", title: "亚齐", body: "地震和海啸引发快速响应。团结救助站募集物资；紧急援助随后延续为参与式恢复与重建。", file: "/assets/img/hero-aceh.jpg", alt: "亚齐一栋受损建筑前的升旗仪式。" },
        { subTitle: "2005–2006", title: "尼亚斯与日惹", body: "尼亚斯和日惹地震加入到紧急响应序列中。住房和学校与居民共同重建。" },
        { subTitle: "2009–2010", title: "巴东、明打威、默拉皮", body: "灾害在不同地点接连发生。方式始终如一：紧急援助，随后是由居民管理的恢复工作。" },
        { subTitle: "2011", title: "吊桥", body: "YND 陪伴瑞士志愿者 Toni Ruttimann 为交通中断的村庄修建桥梁。截至 2025 年 9 月 9 日，共记录了 134 座吊桥。" },
        { subTitle: "2018", title: "帕卢与龙目", body: "中苏拉威西和龙目岛发生地震、土壤液化及大规模流离失所。" },
        { subTitle: "2022–2023", title: "展玉与马鲁古", body: "在展玉和马鲁古开展灾害响应，延续同样的陪伴模式。" },
        { subTitle: "2025", title: "今日足迹", body: "基金会记录了 24 所学校、4 个健康中心、11 个社区图书馆、10 个高校图书馆、3 个培训中心、87 套永久住房和 134 座吊桥。", file: "/assets/img/team.jpg", alt: "团队与居民在援助卡车前合影。" },
      ],
    },
    cta: {
      title: "从历史到今日工作",
      body: "基金会的历史不止于档案。这条时间线上的每个地点，都连接着仍在运行的项目和可供查阅的文件。",
      actions: [
        { href: "/program/", label: "查看项目记录" },
        { href: "/laporan/", label: "查阅报告" },
      ],
    },
  },
};

export const tataKelolaCopy: Record<Locale, TataKelolaCopy> = {
  id: {
    trail: [
      { href: "/", label: "Beranda" },
      { href: "/tentang/", label: "Tentang" },
      { label: "Tata kelola" },
    ],
    title: "Tata kelola — Yayasan Nurani Dunia",
    description: "Struktur organisasi dan prinsip tata kelola Yayasan Nurani Dunia.",
    head: {
      title: "Tata kelola",
      content: ["Empat organ, satu prinsip: yayasan yang nirlaba, independen, jujur, dan akuntabel."],
      meta: [
        { term: "Bentuk", detail: "Yayasan" },
        { term: "Organ", detail: "Pembina · Pengawas · Pengurus · Pelaksana" },
        { term: "Dokumen", detail: "Anggaran Dasar" },
        { term: "Laporan", detail: '<a href="/assets/docs/laporan-pertanggungjawaban-2026.pdf" target="_blank" rel="noopener">Laporan Pertanggungjawaban 2026 ↗</a>' },
      ],
    },
    prose: {
      prose: [
        "Struktur organisasi Yayasan Nurani Dunia terdiri dari Pembina, Pengawas, Pengurus, dan Pelaksana. Pengurus menjalankan pengelolaan yayasan; pelaksana membantu kegiatan harian.",
        "Rincian kewenangan diatur dalam Anggaran Dasar yayasan. Halaman ini merangkum peran masing-masing organ tanpa menggantikan dokumen resmi.",
      ],
      rail: {
        title: "Prinsip",
        blocks: [
          {
            kind: "facts",
            items: [
              { term: "Nirlaba", detail: "Tidak membagikan keuntungan kepada pendiri atau pengurus." },
              { term: "Independen", detail: "Tidak terikat partai politik." },
              { term: "Akuntabel", detail: "Laporan dan publikasi terbuka untuk diperiksa." },
            ],
          },
          { kind: "rule" },
          { kind: "link", href: "/tentang/visi-misi/", label: "Baca visi & misi" },
        ],
      },
    },
    roles: {
      title: "Empat organ",
      items: [
        { title: "Pembina", subTitle: "Trustees", body: "Individu pendiri dan/atau orang yang memiliki visi dan misi sama dengan yayasan. Pembina menetapkan arah dan mengawasi penyelenggaraan yayasan." },
        { title: "Pengawas", subTitle: "Supervisors", body: "Mengawasi dan memberi nasihat kepada Pengurus dalam menjalankan kegiatan yayasan. Pengawas diangkat oleh Pembina." },
        { title: "Pengurus", subTitle: "Management", body: "Menjalankan pengelolaan yayasan; sekurangnya terdiri dari ketua, sekretaris, dan bendahara. Pengurus menyusun rencana kerja, laporan, dan kerja sama dengan berbagai pihak." },
        { title: "Pelaksana", subTitle: "Executors", body: "Membantu Pengurus menjalankan kegiatan harian. Pelaksana diangkat, diberhentikan, dan bertanggung jawab kepada Pengurus." },
      ],
    },
    cta: {
      title: "Dokumen",
      body: "<strong>Laporan Pertanggungjawaban</strong><br>PDF · 0,7 MB · diterbitkan Januari 2026. Untuk publikasi lain — buku, video, dan laporan program — buka halaman Laporan &amp; publikasi.",
      actions: [
        { href: "/assets/docs/laporan-pertanggungjawaban-2026.pdf", label: "Unduh laporan" },
        { href: "/laporan/", label: "Halaman laporan" },
      ],
    },
  },
  en: {
    trail: [
      { href: "/", label: "Home" },
      { href: "/tentang/", label: "About" },
      { label: "Governance" },
    ],
    title: "Governance — Yayasan Nurani Dunia",
    description: "Organisational structure and governance principles of Yayasan Nurani Dunia.",
    head: {
      title: "Governance",
      content: ["Four bodies, one principle: a foundation that is non-profit, independent, honest, and accountable."],
      meta: [
        { term: "Legal form", detail: "Foundation" },
        { term: "Bodies", detail: "Trustees · Supervisors · Management · Executors" },
        { term: "Document", detail: "Articles of Association" },
        { term: "Report", detail: '<a href="/assets/docs/laporan-pertanggungjawaban-2026.pdf" target="_blank" rel="noopener">Accountability Report 2026 ↗</a>' },
      ],
    },
    prose: {
      prose: [
        "The organisational structure of Yayasan Nurani Dunia consists of Trustees, Supervisors, Management, and Executors. Management runs the foundation; executors assist with daily activities.",
        "Details of authority are set out in the foundation's Articles of Association. This page summarises each body's role without replacing the official document.",
      ],
      rail: {
        title: "Principles",
        blocks: [
          {
            kind: "facts",
            items: [
              { term: "Non-profit", detail: "Does not distribute profits to founders or management." },
              { term: "Independent", detail: "Not tied to any political party." },
              { term: "Accountable", detail: "Reports and publications are open to scrutiny." },
            ],
          },
          { kind: "rule" },
          { kind: "link", href: "/tentang/visi-misi/", label: "Read the vision & mission" },
        ],
      },
    },
    roles: {
      title: "Four bodies",
      items: [
        { title: "Trustees", subTitle: "Pembina", body: "Founding individuals and/or people who share the foundation's vision and mission. Trustees set direction and oversee the foundation's operation." },
        { title: "Supervisors", subTitle: "Pengawas", body: "Oversee and advise Management in running the foundation's activities. Supervisors are appointed by the Trustees." },
        { title: "Management", subTitle: "Pengurus", body: "Runs the foundation's management; at minimum a chair, secretary, and treasurer. Management prepares work plans, reports, and cooperation with various parties." },
        { title: "Executors", subTitle: "Pelaksana", body: "Assist Management in daily activities. Executors are appointed, dismissed, and accountable to Management." },
      ],
    },
    cta: {
      title: "Documents",
      body: "<strong>Accountability Report</strong><br>PDF · 0.7 MB · published January 2026. For other publications — books, videos, and programme reports — open the Reports &amp; publications page.",
      actions: [
        { href: "/assets/docs/laporan-pertanggungjawaban-2026.pdf", label: "Download the report" },
        { href: "/laporan/", label: "Reports page" },
      ],
    },
  },
  es: {
    trail: [
      { href: "/", label: "Inicio" },
      { href: "/tentang/", label: "Acerca de" },
      { label: "Gobernanza" },
    ],
    title: "Gobernanza — Yayasan Nurani Dunia",
    description: "Estructura organizativa y principios de gobernanza de Yayasan Nurani Dunia.",
    head: {
      title: "Gobernanza",
      content: ["Cuatro órganos, un principio: una fundación sin ánimo de lucro, independiente, honesta y responsable."],
      meta: [
        { term: "Forma", detail: "Fundación" },
        { term: "Órganos", detail: "Patronos · Supervisores · Directivos · Ejecutores" },
        { term: "Documento", detail: "Estatutos" },
        { term: "Informe", detail: '<a href="/assets/docs/laporan-pertanggungjawaban-2026.pdf" target="_blank" rel="noopener">Informe de rendición de cuentas 2026 ↗</a>' },
      ],
    },
    prose: {
      prose: [
        "La estructura organizativa de Yayasan Nurani Dunia está formada por Patronos, Supervisores, Directivos y Ejecutores. Los directivos gestionan la fundación; los ejecutores ayudan en las actividades diarias.",
        "Los detalles de las competencias se establecen en los Estatutos de la fundación. Esta página resume el papel de cada órgano sin sustituir el documento oficial.",
      ],
      rail: {
        title: "Principios",
        blocks: [
          {
            kind: "facts",
            items: [
              { term: "Sin ánimo de lucro", detail: "No distribuye beneficios a fundadores ni directivos." },
              { term: "Independiente", detail: "No está vinculada a ningún partido político." },
              { term: "Rendición de cuentas", detail: "Los informes y publicaciones están abiertos a revisión." },
            ],
          },
          { kind: "rule" },
          { kind: "link", href: "/tentang/visi-misi/", label: "Leer visión y misión" },
        ],
      },
    },
    roles: {
      title: "Cuatro órganos",
      items: [
        { title: "Patronos", subTitle: "Pembina", body: "Personas fundadoras y/o personas que comparten la visión y misión de la fundación. Los patronos fijan la dirección y supervisan el funcionamiento de la fundación." },
        { title: "Supervisores", subTitle: "Pengawas", body: "Supervisan y asesoran a los directivos en la ejecución de las actividades. Los supervisores son nombrados por los patronos." },
        { title: "Directivos", subTitle: "Pengurus", body: "Gestionan la fundación; como mínimo un presidente, un secretario y un tesorero. Los directivos elaboran planes de trabajo, informes y cooperación con diversas partes." },
        { title: "Ejecutores", subTitle: "Pelaksana", body: "Ayudan a los directivos en las actividades diarias. Los ejecutores son nombrados, cesados y responden ante los directivos." },
      ],
    },
    cta: {
      title: "Documentos",
      body: "<strong>Informe de rendición de cuentas</strong><br>PDF · 0,7 MB · publicado en enero de 2026. Para otras publicaciones —libros, videos e informes de programas— abre la página de Informes y publicaciones.",
      actions: [
        { href: "/assets/docs/laporan-pertanggungjawaban-2026.pdf", label: "Descargar el informe" },
        { href: "/laporan/", label: "Página de informes" },
      ],
    },
  },
  zh: {
    trail: [
      { href: "/", label: "首页" },
      { href: "/tentang/", label: "关于" },
      { label: "治理" },
    ],
    title: "治理 — Yayasan Nurani Dunia",
    description: "Yayasan Nurani Dunia 的组织架构与治理原则。",
    head: {
      title: "治理",
      content: ["四个机构，一个原则：非营利、独立、诚实、负责的基金会。"],
      meta: [
        { term: "形式", detail: "基金会" },
        { term: "机构", detail: "理事会 · 监事会 · 管理层 · 执行团队" },
        { term: "文件", detail: "章程" },
        { term: "报告", detail: '<a href="/assets/docs/laporan-pertanggungjawaban-2026.pdf" target="_blank" rel="noopener">2026 年问责报告 ↗</a>' },
      ],
    },
    prose: {
      prose: [
        "Yayasan Nurani Dunia 的组织架构由理事会、监事会、管理层和执行团队组成。管理层负责基金会的运营；执行团队协助日常工作。",
        "具体职权规定在基金会章程中。本页面概述各机构的职责，并不取代正式文件。",
      ],
      rail: {
        title: "原则",
        blocks: [
          {
            kind: "facts",
            items: [
              { term: "非营利", detail: "不向创始人或管理层分配利润。" },
              { term: "独立", detail: "不隶属于任何政党。" },
              { term: "负责", detail: "报告与出版物公开接受查阅。" },
            ],
          },
          { kind: "rule" },
          { kind: "link", href: "/tentang/visi-misi/", label: "阅读愿景与使命" },
        ],
      },
    },
    roles: {
      title: "四个机构",
      items: [
        { title: "理事会", subTitle: "Pembina", body: "创始个人及/或认同基金会愿景与使命的人士。理事会确定方向并监督基金会的运作。" },
        { title: "监事会", subTitle: "Pengawas", body: "监督并就管理层执行基金会活动提供建议。监事会由理事会任命。" },
        { title: "管理层", subTitle: "Pengurus", body: "负责基金会的管理；至少包括主席、秘书和财务。管理层制定工作计划、报告并与各方开展合作。" },
        { title: "执行团队", subTitle: "Pelaksana", body: "协助管理层开展日常活动。执行团队由管理层任命、解聘，并向管理层负责。" },
      ],
    },
    cta: {
      title: "文件",
      body: "<strong>问责报告</strong><br>PDF · 0.7 MB · 2026 年 1 月发布。其他出版物——图书、视频和项目报告——请打开“报告与出版物”页面。",
      actions: [
        { href: "/assets/docs/laporan-pertanggungjawaban-2026.pdf", label: "下载报告" },
        { href: "/laporan/", label: "报告页面" },
      ],
    },
  },
};

export const kontakCopy: Record<Locale, KontakCopy> = {
  id: {
    trail: [
      { href: "/", label: "Beranda" },
      { href: "/tentang/", label: "Tentang" },
      { label: "Kontak" },
    ],
    title: "Kontak — Yayasan Nurani Dunia",
    description: "Kontak Yayasan Nurani Dunia: kantor, telepon, surel, dan rekening resmi.",
    head: {
      title: "Kontak",
      content: ["Kantor pusat, surel, dan nomor resmi yayasan. Untuk donasi, gunakan rekening resmi dan konfirmasi melalui WhatsApp."],
      meta: [
        { term: "Kantor", detail: "Jakarta Pusat" },
        { term: "Sejak", detail: "1999" },
        { term: "Rekening", detail: "Bank Mandiri · BMRIIDJA" },
      ],
    },
    details: {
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
    },
    form: {
      title: "Kirim pesan",
      intro: "Formulir ini membuka aplikasi surel Anda dengan pesan yang sudah terisi. Tidak ada data yang dikirim ke server dari halaman ini.",
      recipient: "admin@nuranidunia.or.id",
      labels: { name: "Nama", email: "Surel", topic: "Topik", message: "Pesan" },
      topics: ["Pertanyaan umum", "Program", "Kemitraan", "Media", "Donasi"],
      messageHint: "Sertakan konteks yang membantu: program, tempat, atau tenggat.",
      consentLabel: "Saya memahami bahwa pesan ini akan dibuka di aplikasi surel saya; halaman ini tidak menyimpan data.",
      submitLabel: "Kirim pesan",
      note: 'Untuk donasi, konfirmasi melalui <a href="https://wa.me/6287740382075?text=Konfirmasi%20donasi%20Nurani%20Dunia" target="_blank" rel="noopener">WhatsApp</a>. Alamat surel tujuan adalah alamat resmi yayasan.',
    },
  },
  en: {
    trail: [
      { href: "/", label: "Home" },
      { href: "/tentang/", label: "About" },
      { label: "Contact" },
    ],
    title: "Contact — Yayasan Nurani Dunia",
    description: "Contact Yayasan Nurani Dunia: office, phone, email, and official accounts.",
    head: {
      title: "Contact",
      content: ["Head office, email, and official foundation numbers. For donations, use the official accounts and confirm via WhatsApp."],
      meta: [
        { term: "Office", detail: "Central Jakarta" },
        { term: "Since", detail: "1999" },
        { term: "Account", detail: "Bank Mandiri · BMRIIDJA" },
      ],
    },
    details: {
      title: "Contact details",
      items: [
        {
          term: "Head office",
          detail: 'Jl. Proklamasi No. 37, Pegangsaan Menteng, Jakarta Pusat 10320<br><a href="https://www.google.com/maps/search/?api=1&query=Jl.+Proklamasi+No.+37,+Menteng,+Jakarta+Pusat" target="_blank" rel="noopener">Open in maps ↗</a>',
        },
        {
          term: "Phone",
          detail: '<a href="tel:+62213910579">021-3910579</a><span class="small">Office number listed on the foundation site.</span>',
        },
        {
          term: "WhatsApp",
          detail: '<a href="https://wa.me/6287740382075?text=Konfirmasi%20donasi%20Nurani%20Dunia" target="_blank" rel="noopener">+62 877 4038 2075</a><span class="small">Donation confirmation and short questions.</span>',
        },
        {
          term: "Email",
          detail: '<a href="mailto:admin@nuranidunia.or.id">admin@nuranidunia.or.id</a>',
        },
        {
          term: "Social media",
          detail: '<a href="https://www.youtube.com/@nuranidunia4731" target="_blank" rel="noopener">YouTube ↗</a><br><a href="https://www.facebook.com/yayasan.nuranidunia" target="_blank" rel="noopener">Facebook ↗</a><span class="small">Official foundation channels.</span>',
        },
        {
          term: "Official accounts",
          detail: 'Indonesian rupiah <strong style="font-family:var(--mono);font-weight:400;color:var(--blue)">000-00-0000-0001</strong><br>US dollar <strong style="font-family:var(--mono);font-weight:400;color:var(--blue)">000-00-0000-0002</strong><br><a href="/dukung/">See transfer &amp; confirmation steps</a>',
        },
      ],
      note: "Never send PINs, passwords, or OTP codes through any channel. The foundation does not ask for that information.",
    },
    form: {
      title: "Send a message",
      intro: "This form opens your email app with a pre-filled message. No data is sent to a server from this page.",
      recipient: "admin@nuranidunia.or.id",
      labels: { name: "Name", email: "Email", topic: "Topic", message: "Message" },
      topics: ["General enquiry", "Programme", "Partnership", "Media", "Donation"],
      messageHint: "Include helpful context: programme, place, or deadline.",
      consentLabel: "I understand that this message will open in my email app; this page does not store data.",
      submitLabel: "Send message",
      note: 'For donations, confirm via <a href="https://wa.me/6287740382075?text=Konfirmasi%20donasi%20Nurani%20Dunia" target="_blank" rel="noopener">WhatsApp</a>. The destination email address is the foundation\'s official address.',
    },
  },
  es: {
    trail: [
      { href: "/", label: "Inicio" },
      { href: "/tentang/", label: "Acerca de" },
      { label: "Contacto" },
    ],
    title: "Contacto — Yayasan Nurani Dunia",
    description: "Contacto de Yayasan Nurani Dunia: oficina, teléfono, correo electrónico y cuentas oficiales.",
    head: {
      title: "Contacto",
      content: ["Oficina central, correo electrónico y números oficiales de la fundación. Para donaciones, utiliza las cuentas oficiales y confirma por WhatsApp."],
      meta: [
        { term: "Oficina", detail: "Yakarta Central" },
        { term: "Desde", detail: "1999" },
        { term: "Cuenta", detail: "Bank Mandiri · BMRIIDJA" },
      ],
    },
    details: {
      title: "Datos de contacto",
      items: [
        {
          term: "Oficina central",
          detail: 'Jl. Proklamasi No. 37, Pegangsaan Menteng, Jakarta Pusat 10320<br><a href="https://www.google.com/maps/search/?api=1&query=Jl.+Proklamasi+No.+37,+Menteng,+Jakarta+Pusat" target="_blank" rel="noopener">Abrir en el mapa ↗</a>',
        },
        {
          term: "Teléfono",
          detail: '<a href="tel:+62213910579">021-3910579</a><span class="small">Número de oficina indicado en el sitio de la fundación.</span>',
        },
        {
          term: "WhatsApp",
          detail: '<a href="https://wa.me/6287740382075?text=Konfirmasi%20donasi%20Nurani%20Dunia" target="_blank" rel="noopener">+62 877 4038 2075</a><span class="small">Confirmación de donaciones y consultas breves.</span>',
        },
        {
          term: "Correo electrónico",
          detail: '<a href="mailto:admin@nuranidunia.or.id">admin@nuranidunia.or.id</a>',
        },
        {
          term: "Redes sociales",
          detail: '<a href="https://www.youtube.com/@nuranidunia4731" target="_blank" rel="noopener">YouTube ↗</a><br><a href="https://www.facebook.com/yayasan.nuranidunia" target="_blank" rel="noopener">Facebook ↗</a><span class="small">Canales oficiales de la fundación.</span>',
        },
        {
          term: "Cuentas oficiales",
          detail: 'Rupia indonesia <strong style="font-family:var(--mono);font-weight:400;color:var(--blue)">000-00-0000-0001</strong><br>Dólar estadounidense <strong style="font-family:var(--mono);font-weight:400;color:var(--blue)">000-00-0000-0002</strong><br><a href="/dukung/">Ver pasos de transferencia y confirmación</a>',
        },
      ],
      note: "No envíes PIN, contraseñas ni códigos OTP por ningún canal. La fundación no solicita esos datos.",
    },
    form: {
      title: "Enviar un mensaje",
      intro: "Este formulario abre tu aplicación de correo con un mensaje ya redactado. No se envían datos a un servidor desde esta página.",
      recipient: "admin@nuranidunia.or.id",
      labels: { name: "Nombre", email: "Correo electrónico", topic: "Tema", message: "Mensaje" },
      topics: ["Consulta general", "Programa", "Alianza", "Medios", "Donación"],
      messageHint: "Incluye contexto útil: programa, lugar o plazo.",
      consentLabel: "Entiendo que este mensaje se abrirá en mi aplicación de correo; esta página no almacena datos.",
      submitLabel: "Enviar mensaje",
      note: 'Para donaciones, confirma por <a href="https://wa.me/6287740382075?text=Konfirmasi%20donasi%20Nurani%20Dunia" target="_blank" rel="noopener">WhatsApp</a>. La dirección de destino es la dirección oficial de la fundación.',
    },
  },
  zh: {
    trail: [
      { href: "/", label: "首页" },
      { href: "/tentang/", label: "关于" },
      { label: "联系方式" },
    ],
    title: "联系方式 — Yayasan Nurani Dunia",
    description: "Yayasan Nurani Dunia 的联系方式：办公室、电话、电子邮箱和官方账户。",
    head: {
      title: "联系方式",
      content: ["总部办公室、电子邮箱和基金会官方号码。捐款请使用官方账户，并通过 WhatsApp 确认。"],
      meta: [
        { term: "办公室", detail: "雅加达中部" },
        { term: "始于", detail: "1999" },
        { term: "账户", detail: "Bank Mandiri · BMRIIDJA" },
      ],
    },
    details: {
      title: "联系详情",
      items: [
        {
          term: "总部办公室",
          detail: 'Jl. Proklamasi No. 37, Pegangsaan Menteng, Jakarta Pusat 10320<br><a href="https://www.google.com/maps/search/?api=1&query=Jl.+Proklamasi+No.+37,+Menteng,+Jakarta+Pusat" target="_blank" rel="noopener">在地图中打开 ↗</a>',
        },
        {
          term: "电话",
          detail: '<a href="tel:+62213910579">021-3910579</a><span class="small">基金会网站上列出的办公室电话。</span>',
        },
        {
          term: "WhatsApp",
          detail: '<a href="https://wa.me/6287740382075?text=Konfirmasi%20donasi%20Nurani%20Dunia" target="_blank" rel="noopener">+62 877 4038 2075</a><span class="small">捐款确认与简短咨询。</span>',
        },
        {
          term: "电子邮箱",
          detail: '<a href="mailto:admin@nuranidunia.or.id">admin@nuranidunia.or.id</a>',
        },
        {
          term: "社交媒体",
          detail: '<a href="https://www.youtube.com/@nuranidunia4731" target="_blank" rel="noopener">YouTube ↗</a><br><a href="https://www.facebook.com/yayasan.nuranidunia" target="_blank" rel="noopener">Facebook ↗</a><span class="small">基金会官方渠道。</span>',
        },
        {
          term: "官方账户",
          detail: '印尼盾 <strong style="font-family:var(--mono);font-weight:400;color:var(--blue)">000-00-0000-0001</strong><br>美元 <strong style="font-family:var(--mono);font-weight:400;color:var(--blue)">000-00-0000-0002</strong><br><a href="/dukung/">查看转账与确认步骤</a>',
        },
      ],
      note: "请勿通过任何渠道发送 PIN、密码或 OTP 验证码。基金会不会索要这些信息。",
    },
    form: {
      title: "发送留言",
      intro: "此表单会打开你的邮件应用并预填留言。本页面不会向服务器发送任何数据。",
      recipient: "admin@nuranidunia.or.id",
      labels: { name: "姓名", email: "电子邮箱", topic: "主题", message: "留言" },
      topics: ["一般咨询", "项目", "合作", "媒体", "捐赠"],
      messageHint: "请提供有帮助的背景信息：项目、地点或截止日期。",
      consentLabel: "我了解此留言将在我自己的邮件应用中打开；本页面不存储数据。",
      submitLabel: "发送留言",
      note: '捐款请通过 <a href="https://wa.me/6287740382075?text=Konfirmasi%20donasi%20Nurani%20Dunia" target="_blank" rel="noopener">WhatsApp</a> 确认。收件邮箱为基金会的官方地址。',
    },
  },
};
