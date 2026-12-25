/** Copy for the programme engagement model and matrix on /program/. */
import type { Locale } from "../../lib/i18n";

export type ProgramModelCopy = {
  title: string;
  side: string;
  layerKicker1: string;
  layerTitle1: string;
  layerNote1: string;
  types: { kicker: string; title: string; paragraphs: [string, string] }[];
  layerKicker2: string;
  layerTitle2: string;
  layerNote2: string;
  scaleLow: string;
  scaleHigh: string;
  stops: { code: string; title: string; meta: string; body: string }[];
  footHtml: string;
};

export type ProgramMatrixCopy = {
  title: string;
  side: string;
  caption: string;
  regionAria: string;
  tableAria: string;
  cornerAxes: [string, string];
  columns: { code: string; title: string; sub: string }[];
  rows: { code: string; title: string; sub: string; cells: string[] }[];
  hint: string;
  noteHtml: string;
};

export const programModelCopy: Record<Locale, ProgramModelCopy> = {
  id: {
    title: "Cara kami terlibat",
    side: "Tiga tipe keterlibatan, lalu tiga sifat: dari respons reaktif sampai solusi terpadu multi-disiplin.",
    layerKicker1: "Lapisan 1",
    layerTitle1: "Tiga tipe keterlibatan",
    layerNote1: "bagaimana yayasan terlibat",
    types: [
      {
        kicker: "Tipe 1 · tidak langsung",
        title: "Advokasi",
        paragraphs: [
          "Persoalan warga dibawa ke ruang publik dan ke meja kebijakan — lewat riset, kampanye, dan dialog dengan pihak yang berwenang.",
          "Yang berubah adalah keputusan atau aturan, bukan layanan yang dibagikan langsung. Hasilnya diperiksa dari penerapan kebijakan, bukan dari jumlah peserta.",
        ],
      },
      {
        kicker: "Tipe 2 · langsung · menjaga sistem",
        title: "Penyediaan layanan sosial & kesehatan",
        paragraphs: [
          "Layanan dijalankan langsung bersama warga: pendidikan, kesehatan, air bersih, dan pendampingan harian.",
          "Sistem yang sudah ada dijaga dan diperkuat — sekolah, fasilitas kesehatan, kelompok warga — bukan digantikan.",
        ],
      },
      {
        kicker: "Tipe 3 · langsung · mengubah sistem",
        title: "Kewirausahaan sosial",
        paragraphs: [
          "Usaha dijalankan bersama warga agar manfaatnya membiayai dirinya sendiri: produk dan jasa dari sentra warga, dengan keuntungan yang kembali ke program.",
          "Yang diubah adalah cara sistem bekerja — rantai nilai, harga, dan kepemilikan — sehingga manfaatnya berlanjut setelah pendampingan berhenti.",
        ],
      },
    ],
    layerKicker2: "Lapisan 2",
    layerTitle2: "Tiga sifat keterlibatan",
    layerNote2: "seberapa dalam keterlibatannya",
    scaleLow: "Paling rendah · respons reaktif",
    scaleHigh: "Paling tinggi · solusi terpadu multi-disiplin",
    stops: [
      {
        code: "A",
        title: "Penanganan kasus mendesak",
        meta: "respons reaktif · dipicu peristiwa",
        body: "Keterlibatan dimulai setelah peristiwa terjadi: bencana, konflik, atau kebutuhan yang tidak bisa ditunda. Lingkupnya satu kasus atau satu lokasi, dengan horizon hari hingga bulan — titik masuk yang sah, bukan versi yang lebih lemah.",
      },
      {
        code: "B",
        title: "Penanganan tematik terencana",
        meta: "tema & fokus · jangka menengah",
        body: "Keterlibatan direncanakan sebelum berjalan: tema dipilih, sasaran ditetapkan, dan program berjalan dalam periode tertentu. Sifatnya masih satu bidang, belum mengubah aturan atau pembiayaan.",
      },
      {
        code: "C",
        title: "Penanganan sistemik-integratif",
        meta: "solusi terpadu multi-disiplin · jangka panjang",
        body: "Beberapa disiplin bekerja bersama — layanan, advokasi, dan usaha — untuk mengubah aturan, kapasitas, dan pembiayaan sekaligus. Perubahannya dijaga lintas pihak dan berlanjut setelah program berakhir.",
      },
    ],
    footHtml:
      "Kode sel = nomor tipe + huruf sifat · contoh <strong>2B · Dream School · Aceh</strong> — layanan pendidikan terencana bersama warga. Kategori dan wilayah adalah metadata, bukan pengelompokan.",
  },
  en: {
    title: "How we engage",
    side: "Three types of engagement, then three natures: from reactive response to integrated multidisciplinary solutions.",
    layerKicker1: "Layer 1",
    layerTitle1: "Three types of engagement",
    layerNote1: "how the foundation engages",
    types: [
      {
        kicker: "Type 1 · indirect",
        title: "Advocacy",
        paragraphs: [
          "Community concerns are brought into public space and onto the policy table — through research, campaigns, and dialogue with authorities.",
          "What changes is a decision or rule, not a service delivered directly. Results are assessed by policy implementation, not by the number of participants.",
        ],
      },
      {
        kicker: "Type 2 · direct · maintaining systems",
        title: "Social & health service delivery",
        paragraphs: [
          "Services are delivered directly with communities: education, health, clean water, and daily accompaniment.",
          "Existing systems are maintained and strengthened — schools, health facilities, community groups — rather than replaced.",
        ],
      },
      {
        kicker: "Type 3 · direct · changing systems",
        title: "Social entrepreneurship",
        paragraphs: [
          "Enterprises are run with communities so their benefits finance themselves: products and services from community centres, with profits returning to the programme.",
          "What changes is how the system works — value chains, prices, and ownership — so benefits continue after accompaniment ends.",
        ],
      },
    ],
    layerKicker2: "Layer 2",
    layerTitle2: "Three natures of engagement",
    layerNote2: "how deep the engagement goes",
    scaleLow: "Lowest · reactive response",
    scaleHigh: "Highest · integrated multidisciplinary solutions",
    stops: [
      {
        code: "A",
        title: "Urgent case response",
        meta: "reactive response · event-triggered",
        body: "Engagement begins after an event occurs: a disaster, conflict, or need that cannot wait. Its scope is one case or one location, with a horizon of days to months — a legitimate entry point, not a weaker version.",
      },
      {
        code: "B",
        title: "Planned thematic work",
        meta: "theme & focus · medium term",
        body: "Engagement is planned before it starts: a theme is chosen, targets are set, and the programme runs for a defined period. It remains within one field and does not yet change rules or financing.",
      },
      {
        code: "C",
        title: "Integrated systemic work",
        meta: "integrated multidisciplinary solutions · long term",
        body: "Several disciplines work together — services, advocacy, and enterprise — to change rules, capacity, and financing at once. Changes are maintained across parties and continue after the programme ends.",
      },
    ],
    footHtml:
      "Cell code = type number + nature letter · example <strong>2B · Dream School · Aceh</strong> — planned education services with communities. Category and region are metadata, not groupings.",
  },
  es: {
    title: "Cómo nos implicamos",
    side: "Tres tipos de implicación y luego tres naturalezas: de la respuesta reactiva a las soluciones integradas multidisciplinarias.",
    layerKicker1: "Capa 1",
    layerTitle1: "Tres tipos de implicación",
    layerNote1: "cómo se implica la fundación",
    types: [
      {
        kicker: "Tipo 1 · indirecto",
        title: "Incidencia",
        paragraphs: [
          "Las preocupaciones de la comunidad se llevan al espacio público y a la mesa de políticas, mediante investigación, campañas y diálogo con las autoridades.",
          "Lo que cambia es una decisión o una norma, no un servicio entregado directamente. Los resultados se evalúan por la aplicación de la política, no por el número de participantes.",
        ],
      },
      {
        kicker: "Tipo 2 · directo · mantiene sistemas",
        title: "Prestación de servicios sociales y de salud",
        paragraphs: [
          "Los servicios se prestan directamente con las comunidades: educación, salud, agua limpia y acompañamiento diario.",
          "Los sistemas existentes se mantienen y fortalecen —escuelas, centros de salud, grupos comunitarios— en lugar de sustituirse.",
        ],
      },
      {
        kicker: "Tipo 3 · directo · transforma sistemas",
        title: "Emprendimiento social",
        paragraphs: [
          "Los emprendimientos se gestionan con las comunidades para que sus beneficios se autofinancien: productos y servicios de centros comunitarios, con ganancias que regresan al programa.",
          "Lo que cambia es el funcionamiento del sistema —cadenas de valor, precios y propiedad— para que los beneficios continúen tras el acompañamiento.",
        ],
      },
    ],
    layerKicker2: "Capa 2",
    layerTitle2: "Tres naturalezas de la implicación",
    layerNote2: "hasta dónde llega la implicación",
    scaleLow: "Más baja · respuesta reactiva",
    scaleHigh: "Más alta · soluciones integradas multidisciplinarias",
    stops: [
      {
        code: "A",
        title: "Atención de casos urgentes",
        meta: "respuesta reactiva · activada por un suceso",
        body: "La implicación comienza después de un suceso: un desastre, un conflicto o una necesidad que no puede esperar. Su alcance es un caso o una localidad, con un horizonte de días a meses: un punto de entrada legítimo, no una versión más débil.",
      },
      {
        code: "B",
        title: "Trabajo temático planificado",
        meta: "tema y enfoque · medio plazo",
        body: "La implicación se planifica antes de comenzar: se elige un tema, se fijan objetivos y el programa se ejecuta durante un período definido. Sigue en un solo ámbito y aún no cambia normas ni financiamiento.",
      },
      {
        code: "C",
        title: "Trabajo sistémico integrador",
        meta: "soluciones integradas multidisciplinarias · largo plazo",
        body: "Varias disciplinas trabajan juntas —servicios, incidencia y emprendimiento— para cambiar normas, capacidades y financiamiento a la vez. Los cambios se sostienen entre las partes y continúan tras terminar el programa.",
      },
    ],
    footHtml:
      "Código de celda = número de tipo + letra de naturaleza · ejemplo <strong>2B · Dream School · Aceh</strong> — servicios educativos planificados con las comunidades. La categoría y la región son metadatos, no agrupaciones.",
  },
  zh: {
    title: "我们的参与方式",
    side: "三种参与类型，再分三种性质：从被动响应到多学科综合解决方案。",
    layerKicker1: "第一层",
    layerTitle1: "三种参与类型",
    layerNote1: "基金会如何参与",
    types: [
      {
        kicker: "类型 1 · 间接",
        title: "倡导",
        paragraphs: [
          "通过研究、倡导活动以及与主管部门的对话，将社区关切带入公共领域和政策议程。",
          "改变的是决策或规则，而不是直接提供的服务。成效依据政策落实情况评估，而非参与人数。",
        ],
      },
      {
        kicker: "类型 2 · 直接 · 维护系统",
        title: "提供社会与健康服务",
        paragraphs: [
          "与社区直接共同提供服务：教育、健康、清洁饮水和日常陪伴。",
          "维护并强化现有系统——学校、医疗设施、社区团体——而不是取代它们。",
        ],
      },
      {
        kicker: "类型 3 · 直接 · 变革系统",
        title: "社会创业",
        paragraphs: [
          "与社区共同经营创业项目，使其收益能够自我维持：来自社区中心的商品和服务，利润回流至项目。",
          "改变的是系统的运作方式——价值链、价格和所有权——使收益在陪伴结束后仍能持续。",
        ],
      },
    ],
    layerKicker2: "第二层",
    layerTitle2: "三种参与性质",
    layerNote2: "参与的程度有多深",
    scaleLow: "最低 · 被动响应",
    scaleHigh: "最高 · 多学科综合解决方案",
    stops: [
      {
        code: "A",
        title: "紧急个案处理",
        meta: "被动响应 · 由事件触发",
        body: "参与始于事件发生之后：灾害、冲突或无法等待的需求。范围限于一个案例或一个地点，时间跨度为数天至数月——这是正当的切入点，而非较弱的版本。",
      },
      {
        code: "B",
        title: "有计划的主题工作",
        meta: "主题与重点 · 中期",
        body: "参与在开始前经过规划：选定主题、设定目标，项目在特定时期内开展。仍局限于单一领域，尚未改变规则或资金安排。",
      },
      {
        code: "C",
        title: "系统性综合工作",
        meta: "多学科综合解决方案 · 长期",
        body: "多个领域协同工作——服务、倡导和创业——同时改变规则、能力和资金安排。变革由各方共同维护，并在项目结束后延续。",
      },
    ],
    footHtml:
      "单元代码 = 类型编号 + 性质字母 · 示例 <strong>2B · Dream School · 亚齐</strong>——与社区共同规划的教育服务。类别和地区是元数据，并非分组。",
  },
};

export const programMatrixCopy: Record<Locale, ProgramMatrixCopy> = {
  id: {
    title: "Matriks keterlibatan",
    side: "Tipe sebagai kolom, sifat sebagai baris. Lensa baca untuk program; kategori tetap pengelompokan utama.",
    caption:
      "Matriks 3 × 3: tipe keterlibatan sebagai kolom, sifat sebagai baris. Alat klasifikasi yang dipakai di seluruh situs; contoh penempatan, bukan klasifikasi resmi.",
    regionAria: "Matriks keterlibatan",
    tableAria: "Matriks keterlibatan 3 × 3",
    cornerAxes: ["Sifat ↓", "Tipe →"],
    columns: [
      { code: "1", title: "Advokasi", sub: "Tidak langsung" },
      { code: "2", title: "Penyediaan layanan sosial & kesehatan", sub: "Langsung · menjaga sistem" },
      { code: "3", title: "Kewirausahaan sosial", sub: "Langsung · mengubah sistem" },
    ],
    rows: [
      {
        code: "A",
        title: "Penanganan kasus mendesak",
        sub: "Respons cepat reaktif",
        cells: [
          "Isu mendesak dibawa ke ruang publik.",
          "Layanan darurat di lokasi kejadian.",
          "Usaha darurat untuk memulihkan penghidupan.",
        ],
      },
      {
        code: "B",
        title: "Penanganan tematik terencana",
        sub: "Tema & fokus intervensi",
        cells: [
          "Advokasi terencana pada tema tertentu.",
          "Layanan tematik yang direncanakan bersama warga.",
          "Usaha tematik dari sentra warga.",
        ],
      },
      {
        code: "C",
        title: "Penanganan sistemik-integratif",
        sub: "Solusi sistem terpadu",
        cells: [
          "Perubahan aturan atau kebijakan.",
          "Layanan yang memperkuat sistem yang ada.",
          "Usaha yang mengubah rantai nilai atau pasar.",
        ],
      },
    ],
    hint: "Geser horizontal untuk melihat ketiga tipe.",
    noteHtml:
      "Contoh membaca: <strong>2B · Pendidikan & Dream School · Aceh</strong> — layanan pendidikan terencana bersama warga. Kategori dan wilayah adalah metadata, bukan pengelompokan.",
  },
  en: {
    title: "Engagement matrix",
    side: "Types as columns, natures as rows. A reading lens for programmes; categories remain the main grouping.",
    caption:
      "3 × 3 matrix: engagement types as columns, natures as rows. A classification tool used across the site; sample placements, not an official classification.",
    regionAria: "Engagement matrix",
    tableAria: "3 × 3 engagement matrix",
    cornerAxes: ["Nature ↓", "Type →"],
    columns: [
      { code: "1", title: "Advocacy", sub: "Indirect" },
      { code: "2", title: "Social & health service delivery", sub: "Direct · maintaining systems" },
      { code: "3", title: "Social entrepreneurship", sub: "Direct · changing systems" },
    ],
    rows: [
      {
        code: "A",
        title: "Urgent case response",
        sub: "Reactive rapid response",
        cells: [
          "Urgent issues brought into public space.",
          "Emergency services at the scene.",
          "Emergency enterprise to restore livelihoods.",
        ],
      },
      {
        code: "B",
        title: "Planned thematic work",
        sub: "Theme & intervention focus",
        cells: [
          "Planned advocacy on a specific theme.",
          "Thematic services planned with communities.",
          "Thematic enterprise from community centres.",
        ],
      },
      {
        code: "C",
        title: "Integrated systemic work",
        sub: "Integrated system solutions",
        cells: [
          "Changes to rules or policy.",
          "Services that strengthen existing systems.",
          "Enterprise that changes value chains or markets.",
        ],
      },
    ],
    hint: "Scroll horizontally to see all three types.",
    noteHtml:
      "Reading example: <strong>2B · Education & Dream School · Aceh</strong> — planned education services with communities. Category and region are metadata, not groupings.",
  },
  es: {
    title: "Matriz de implicación",
    side: "Tipos como columnas, naturalezas como filas. Una lente de lectura para los programas; las categorías siguen siendo la agrupación principal.",
    caption:
      "Matriz 3 × 3: tipos de implicación como columnas, naturalezas como filas. Herramienta de clasificación usada en todo el sitio; ubicaciones de ejemplo, no una clasificación oficial.",
    regionAria: "Matriz de implicación",
    tableAria: "Matriz de implicación 3 × 3",
    cornerAxes: ["Naturaleza ↓", "Tipo →"],
    columns: [
      { code: "1", title: "Incidencia", sub: "Indirecto" },
      { code: "2", title: "Prestación de servicios sociales y de salud", sub: "Directo · mantiene sistemas" },
      { code: "3", title: "Emprendimiento social", sub: "Directo · transforma sistemas" },
    ],
    rows: [
      {
        code: "A",
        title: "Atención de casos urgentes",
        sub: "Respuesta rápida reactiva",
        cells: [
          "Problemas urgentes llevados al espacio público.",
          "Servicios de emergencia en el lugar del suceso.",
          "Emprendimiento de emergencia para recuperar medios de vida.",
        ],
      },
      {
        code: "B",
        title: "Trabajo temático planificado",
        sub: "Tema y enfoque de intervención",
        cells: [
          "Incidencia planificada en un tema concreto.",
          "Servicios temáticos planificados con las comunidades.",
          "Emprendimiento temático desde centros comunitarios.",
        ],
      },
      {
        code: "C",
        title: "Trabajo sistémico integrador",
        sub: "Soluciones sistémicas integradas",
        cells: [
          "Cambios en normas o políticas.",
          "Servicios que fortalecen los sistemas existentes.",
          "Emprendimiento que transforma cadenas de valor o mercados.",
        ],
      },
    ],
    hint: "Desplázate horizontalmente para ver los tres tipos.",
    noteHtml:
      "Ejemplo de lectura: <strong>2B · Educación y Dream School · Aceh</strong> — servicios educativos planificados con las comunidades. La categoría y la región son metadatos, no agrupaciones.",
  },
  zh: {
    title: "参与矩阵",
    side: "类型为列，性质为行。用于阅读项目的视角；类别仍是主要分组。",
    caption:
      "3 × 3 矩阵：参与类型为列，性质为行。全站使用的分类工具；归类仅为示例，并非官方分类。",
    regionAria: "参与矩阵",
    tableAria: "3 × 3 参与矩阵",
    cornerAxes: ["性质 ↓", "类型 →"],
    columns: [
      { code: "1", title: "倡导", sub: "间接" },
      { code: "2", title: "提供社会与健康服务", sub: "直接 · 维护系统" },
      { code: "3", title: "社会创业", sub: "直接 · 变革系统" },
    ],
    rows: [
      {
        code: "A",
        title: "紧急个案处理",
        sub: "被动快速响应",
        cells: [
          "将紧急议题带入公共领域。",
          "在事发地点提供紧急服务。",
          "通过紧急创业恢复生计。",
        ],
      },
      {
        code: "B",
        title: "有计划的主题工作",
        sub: "主题与干预重点",
        cells: [
          "针对特定主题的计划性倡导。",
          "与社区共同规划的主题服务。",
          "来自社区中心的主题创业。",
        ],
      },
      {
        code: "C",
        title: "系统性综合工作",
        sub: "综合系统解决方案",
        cells: [
          "改变规则或政策。",
          "强化现有系统的服务。",
          "改变价值链或市场的创业。",
        ],
      },
    ],
    hint: "横向滑动以查看全部三种类型。",
    noteHtml:
      "阅读示例：<strong>2B · 教育与梦想学校 · 亚齐</strong>——与社区共同规划的教育服务。类别和地区是元数据，并非分组。",
  },
};
