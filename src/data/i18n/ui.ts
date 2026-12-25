/**
 * Shared interface copy for interior pages, section chrome, and components.
 * Page-specific content lives in the per-domain i18n data modules.
 */
import type { Locale } from "../../lib/i18n";

export type UiCopy = {
  breadcrumbAria: string;
  closingTag: string;
  seeAll: string;
  photoCredit: string;
  articleAria: string;
  galleryAria: string;
  inThisNote: string;
  allNewsBack: string;
  publishedPrefix: string;
  programCount: string;
  seeAllCategory: string;
  emptyCategory: string;
  emptyProgramList: string;
  programPill: string;
  termCategory: string;
  termPlace: string;
  termPublished: string;
  termSampleCell: string;
  termEvidence: string;
  doneHeading: string;
  noNarrative: string;
  summaryTitle: string;
  summaryNote: string;
  allCategoryPrograms: string;
  reportsLink: string;
  sideWrittenBy: string;
  sideAuthor: string;
  sideShare: string;
  sideCopyLink: string;
  sideLinkCopied: string;
  sideShareFacebook: string;
  sideShareLinkedIn: string;
  sideShareX: string;
  sideDonate: string;
  sideSupportProgram: string;
  newsHighlights: string;
  newsMore: string;
  newsPress: string;
  viewAllNews: string;
  newsFeedFoot: [string, string];
  pressIntro: string;
  pressMediaContact: string;
  readStory: string;
  newsPaginationAria: string;
  newsPaginationSample: string;
  prevPage: string;
  nextPage: string;
  pubDownloadDefault: string;
  pubArchiveDefault: string;
  partnerLogoAlt: string;
  bankRupiah: string;
  bankUsd: string;
  bankHolder: string;
  supportQrAlt: string;
  supportQrCaptionAvailable: string;
  supportQrCaptionMissing: string;
  mapDefaultTitle: string;
  mapDefaultDescription: string;
  mapDescriptionFocus: string;
  mapDescriptionNone: string;
  mapRecordedLocation: string;
  mapPlaceTerm: string;
  mapScope: string;
  mapNational: string;
  mapProgramRecordedAt: string;
  mapNote: string;
  mapOtherRegions: string;
  mapRecordedPlaces: string;
  mapPlaceCount: string;
  archiveFilterTitle: string;
  archiveFilterSide: string;
  archiveResultsTitle: string;
  archiveResultsSide: string;
  archiveLevel: string;
  archiveTheme: string;
  archivePartner: string;
  archiveYear: string;
  archiveRegion: string;
  allLevels: string;
  allThemes: string;
  allPartners: string;
  allYears: string;
  allRegions: string;
  regionGroup: string;
  recordedPlacesGroup: string;
  filterNoteHtml: string;
  archiveShowing: string;
  archiveAllPrefix: string;
  archiveClear: string;
  archiveFoot: string;
  archiveEmptyDefault: string;
  archiveEmptyLevel: string;
  archiveEmptyHint: string;
  archivePaginationAria: string;
  archivePerPage: string;
  before2023: string;
  archivePartnerLocal: string;
  archivePartnerCoalition: string;
  archivePartnerUnit: string;
  archiveL1Note: string;
  contactMessages: {
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    consentLabel: string;
    nameRequired: string;
    emailRequired: string;
    emailInvalid: string;
    messageRequired: string;
    consentRequired: string;
    checkCount: string;
    openingMail: string;
    subject: string;
    defaultTopic: string;
  };
};

const id: UiCopy = {
  breadcrumbAria: "Jejak halaman",
  closingTag: "Langkah berikutnya",
  seeAll: "Lihat Semua",
  photoCredit: "Foto: Yayasan Nurani Dunia",
  articleAria: "Isi artikel",
  galleryAria: "Dokumentasi foto",
  inThisNote: "Dalam catatan ini",
  allNewsBack: "← Semua kabar",
  publishedPrefix: "Terbit",
  programCount: "{n} program",
  seeAllCategory: "Lihat semua {n} program →",
  emptyCategory: "Belum ada program yang dipublikasikan di kategori ini. Kategori tetap terlihat tanpa daftar program.",
  emptyProgramList: "Belum ada program yang dipublikasikan di kategori ini. Kategori tetap terlihat, tetapi daftar program belum diterbitkan.",
  programPill: "Program",
  termCategory: "Kategori",
  termPlace: "Tempat",
  termPublished: "Terbit",
  termSampleCell: "Contoh sel",
  termEvidence: "Bukti",
  doneHeading: "Yang dikerjakan",
  noNarrative: "Teks naratif post ini belum tersedia. Arsip publikasi berisi dokumentasi foto; halaman ini tidak menambah klaim baru.",
  summaryTitle: "Ringkas",
  summaryNote: "Satu post WordPress = satu program. Penempatan sel adalah contoh, bukan klasifikasi resmi yayasan. Paragraf panjang, galeri foto, dan kutipan adalah contoh tata letak. Sub program adalah contoh struktur, bukan daftar resmi.",
  allCategoryPrograms: "← Semua program kategori ini",
  reportsLink: "Laporan & publikasi",
  sideWrittenBy: "Ditulis oleh",
  sideAuthor: "Penulis",
  sideShare: "Bagikan",
  sideCopyLink: "Salin tautan",
  sideLinkCopied: "Tautan disalin.",
  sideShareFacebook: "Bagikan ke Facebook",
  sideShareLinkedIn: "Bagikan ke LinkedIn",
  sideShareX: "Bagikan ke X",
  sideDonate: "Donasi",
  sideSupportProgram: "Dukung Program",
  newsHighlights: "Sorotan",
  newsMore: "Kabar lainnya",
  newsPress: "Rilis pers",
  viewAllNews: "Lihat Semua Kabar",
  newsFeedFoot: ["Judul, tanggal, dan isi mengikuti catatan yayasan.", "Foto: Yayasan Nurani Dunia"],
  pressIntro: "Contoh isi untuk menguji tata letak; bukan pernyataan resmi.",
  pressMediaContact: "Hubungi kantor untuk permintaan media →",
  readStory: "Baca cerita →",
  newsPaginationAria: "Halaman kabar",
  newsPaginationSample: "Contoh pagination · halaman 1 dari 3",
  prevPage: "← Sebelumnya",
  nextPage: "Berikutnya →",
  pubDownloadDefault: "Unduh dokumen",
  pubArchiveDefault: "Arsip",
  partnerLogoAlt: "Logo {name}",
  bankRupiah: "Rupiah",
  bankUsd: "Dolar AS",
  bankHolder: "Atas nama",
  supportQrAlt: "Ilustrasi QR — bukan kode pembayaran",
  supportQrCaptionAvailable: "Contoh tata letak QR, bukan kode pembayaran. Gunakan rekening bank di samping.",
  supportQrCaptionMissing: "QRIS resmi belum tersedia. Gunakan rekening bank di samping.",
  mapDefaultTitle: "Peta wilayah kerja Yayasan Nurani Dunia",
  mapDefaultDescription: "Peta Indonesia dengan titik-titik tempat yang tercatat dalam program yayasan, dari Banda Aceh sampai Nabire.",
  mapDescriptionFocus: "Peta skematis Indonesia menandai {places}. Bukan batas administratif.",
  mapDescriptionNone: "Peta skematis Indonesia tanpa titik lokasi. Bukan batas administratif.",
  mapRecordedLocation: "Lokasi tercatat",
  mapPlaceTerm: "Tempat",
  mapScope: "Jangkauan",
  mapNational: "Nasional",
  mapProgramRecordedAt: "Program ini tercatat di {place}.",
  mapNote: "Satu tempat dapat memuat lebih dari satu program; peta tidak mengklaim jangkauan menyeluruh.",
  mapOtherRegions: "Wilayah Kerja Lainnya",
  mapRecordedPlaces: "Tempat tercatat",
  mapPlaceCount: "{count} tempat",
  archiveFilterTitle: "Filter arsip",
  archiveFilterSide: "Filter dapat digabungkan; URL memakai query parameter.",
  archiveResultsTitle: "Hasil",
  archiveResultsSide: "Level adalah pengelompokan utama; tema sub-layer di tiap baris.",
  archiveLevel: "Level",
  archiveTheme: "Tema",
  archivePartner: "Mitra",
  archiveYear: "Tahun",
  archiveRegion: "Wilayah",
  allLevels: "Semua level",
  allThemes: "Semua tema",
  allPartners: "Semua mitra",
  allYears: "Semua tahun",
  allRegions: "Semua wilayah",
  regionGroup: "Kelompok wilayah",
  recordedPlacesGroup: "Tempat tercatat",
  filterNoteHtml: "Filter memakai query parameter (<code>?level=L3&amp;tema=pendidikan-dream-school</code>), dapat digabungkan, dan tidak membuat URL halaman baru.",
  archiveShowing: "Menampilkan {shown} dari {total} program · {summary}",
  archiveAllPrefix: "semua",
  archiveClear: "Hapus filter",
  archiveFoot: "Level dan mitra pada baris adalah contoh tata letak, bukan klasifikasi resmi yayasan; tema, tahun, dan wilayah mengikuti post terbit.",
  archiveEmptyDefault: "Tidak ada program untuk kombinasi filter ini.",
  archiveEmptyLevel: "Belum ada program pada {level} untuk kombinasi filter ini. Level tetap tersedia di filter; filter aktif tidak diubah otomatis.",
  archiveEmptyHint: "Lihat program pilihan →",
  archivePaginationAria: "Halaman arsip",
  archivePerPage: "20 program per halaman · urut terbaru.",
  before2023: "Sebelum 2023",
  archivePartnerLocal: "Mitra lokal",
  archivePartnerCoalition: "Koalisi masyarakat",
  archivePartnerUnit: "Pengelola unit",
  archiveL1Note: "Dijalankan mitra · Didukung Nurani Dunia",
  contactMessages: {
    nameLabel: "Nama",
    emailLabel: "Surel",
    messageLabel: "Pesan",
    consentLabel: "Persetujuan",
    nameRequired: "Tulis nama untuk sapaan.",
    emailRequired: "Tulis alamat surel.",
    emailInvalid: "Alamat surel belum tampak benar.",
    messageRequired: "Tulis pesan yang ingin dikirim.",
    consentRequired: "Centang persetujuan sebelum mengirim.",
    checkCount: "Periksa {n} isian",
    openingMail: "Membuka aplikasi surel…",
    subject: "[{topic}] Pesan dari {name}",
    defaultTopic: "Pertanyaan umum",
  },
};

const en: UiCopy = {
  breadcrumbAria: "Breadcrumb",
  closingTag: "Next step",
  seeAll: "View All",
  photoCredit: "Photo: Yayasan Nurani Dunia",
  articleAria: "Article content",
  galleryAria: "Photo documentation",
  inThisNote: "In this note",
  allNewsBack: "← All news",
  publishedPrefix: "Published",
  programCount: "{n} programmes",
  seeAllCategory: "View all {n} programmes →",
  emptyCategory: "No programmes have been published in this category yet. The category stays visible without a programme list.",
  emptyProgramList: "No programmes have been published in this category yet. The category stays visible, but the programme list has not been published.",
  programPill: "Programme",
  termCategory: "Category",
  termPlace: "Place",
  termPublished: "Published",
  termSampleCell: "Sample cell",
  termEvidence: "Evidence",
  doneHeading: "What was done",
  noNarrative: "The narrative text for this post is not available yet. The publication archive contains photo documentation; this page adds no new claims.",
  summaryTitle: "Summary",
  summaryNote: "One WordPress post = one programme. Cell placement is an example, not an official foundation classification. Long paragraphs, photo galleries, and quotes are layout examples. Sub-programmes are an example structure, not an official list.",
  allCategoryPrograms: "← All programmes in this category",
  reportsLink: "Reports & publications",
  sideWrittenBy: "Written by",
  sideAuthor: "Author",
  sideShare: "Share",
  sideCopyLink: "Copy link",
  sideLinkCopied: "Link copied.",
  sideShareFacebook: "Share on Facebook",
  sideShareLinkedIn: "Share on LinkedIn",
  sideShareX: "Share on X",
  sideDonate: "Donate",
  sideSupportProgram: "Support Programme",
  newsHighlights: "Highlights",
  newsMore: "More news",
  newsPress: "Press releases",
  viewAllNews: "View All News",
  newsFeedFoot: ["Titles, dates, and content follow the foundation's records.", "Photo: Yayasan Nurani Dunia"],
  pressIntro: "Sample content to test the layout; not an official statement.",
  pressMediaContact: "Contact the office for media requests →",
  readStory: "Read story →",
  newsPaginationAria: "News pages",
  newsPaginationSample: "Sample pagination · page 1 of 3",
  prevPage: "← Previous",
  nextPage: "Next →",
  pubDownloadDefault: "Download document",
  pubArchiveDefault: "Archive",
  partnerLogoAlt: "Logo {name}",
  bankRupiah: "Indonesian rupiah",
  bankUsd: "US dollar",
  bankHolder: "Account holder",
  supportQrAlt: "QR illustration — not a payment code",
  supportQrCaptionAvailable: "Sample QR layout, not a payment code. Use the bank account alongside.",
  supportQrCaptionMissing: "Official QRIS is not available yet. Use the bank account alongside.",
  mapDefaultTitle: "Yayasan Nurani Dunia programme area map",
  mapDefaultDescription: "Map of Indonesia with dots for places recorded in the foundation's programmes, from Banda Aceh to Nabire.",
  mapDescriptionFocus: "Schematic map of Indonesia marking {places}. Not administrative boundaries.",
  mapDescriptionNone: "Schematic map of Indonesia with no location markers. Not administrative boundaries.",
  mapRecordedLocation: "Recorded location",
  mapPlaceTerm: "Place",
  mapScope: "Scope",
  mapNational: "National",
  mapProgramRecordedAt: "This programme is recorded in {place}.",
  mapNote: "One place can host more than one programme; the map does not claim nationwide coverage.",
  mapOtherRegions: "Other Work Regions",
  mapRecordedPlaces: "Recorded places",
  mapPlaceCount: "{count} places",
  archiveFilterTitle: "Archive filters",
  archiveFilterSide: "Filters can be combined; the URL uses query parameters.",
  archiveResultsTitle: "Results",
  archiveResultsSide: "Level is the main grouping; theme is a sub-layer in each row.",
  archiveLevel: "Level",
  archiveTheme: "Theme",
  archivePartner: "Partner",
  archiveYear: "Year",
  archiveRegion: "Region",
  allLevels: "All levels",
  allThemes: "All themes",
  allPartners: "All partners",
  allYears: "All years",
  allRegions: "All regions",
  regionGroup: "Region groups",
  recordedPlacesGroup: "Recorded places",
  filterNoteHtml: "Filters use query parameters (<code>?level=L3&amp;tema=pendidikan-dream-school</code>), can be combined, and do not create new page URLs.",
  archiveShowing: "Showing {shown} of {total} programmes · {summary}",
  archiveAllPrefix: "all",
  archiveClear: "Clear filters",
  archiveFoot: "Level and partner in each row are sample layout placements, not official foundation classifications; theme, year, and region follow the published post.",
  archiveEmptyDefault: "No programmes match this filter combination.",
  archiveEmptyLevel: "No programmes are in {level} for this filter combination yet. The level stays available in the filters; active filters are not changed automatically.",
  archiveEmptyHint: "View selected programmes →",
  archivePaginationAria: "Archive pages",
  archivePerPage: "20 programmes per page · newest first.",
  before2023: "Before 2023",
  archivePartnerLocal: "Local partner",
  archivePartnerCoalition: "Community coalition",
  archivePartnerUnit: "Unit manager",
  archiveL1Note: "Run by partners · Supported by Nurani Dunia",
  contactMessages: {
    nameLabel: "Name",
    emailLabel: "Email",
    messageLabel: "Message",
    consentLabel: "Consent",
    nameRequired: "Enter a name so we know how to address you.",
    emailRequired: "Enter your email address.",
    emailInvalid: "The email address does not look right yet.",
    messageRequired: "Write the message you want to send.",
    consentRequired: "Tick the consent box before sending.",
    checkCount: "Check {n} fields",
    openingMail: "Opening your email app…",
    subject: "[{topic}] Message from {name}",
    defaultTopic: "General enquiry",
  },
};

const es: UiCopy = {
  breadcrumbAria: "Ruta de navegación",
  closingTag: "Siguiente paso",
  seeAll: "Ver todo",
  photoCredit: "Foto: Yayasan Nurani Dunia",
  articleAria: "Contenido del artículo",
  galleryAria: "Documentación fotográfica",
  inThisNote: "En esta nota",
  allNewsBack: "← Todas las noticias",
  publishedPrefix: "Publicado",
  programCount: "{n} programas",
  seeAllCategory: "Ver los {n} programas →",
  emptyCategory: "Aún no se ha publicado ningún programa en esta categoría. La categoría sigue visible sin lista de programas.",
  emptyProgramList: "Aún no se ha publicado ningún programa en esta categoría. La categoría sigue visible, pero la lista de programas aún no se ha publicado.",
  programPill: "Programa",
  termCategory: "Categoría",
  termPlace: "Lugar",
  termPublished: "Publicado",
  termSampleCell: "Celda de ejemplo",
  termEvidence: "Evidencia",
  doneHeading: "Lo realizado",
  noNarrative: "El texto narrativo de esta entrada aún no está disponible. El archivo de publicaciones contiene documentación fotográfica; esta página no añade nuevas afirmaciones.",
  summaryTitle: "Resumen",
  summaryNote: "Una entrada de WordPress = un programa. La ubicación en la celda es un ejemplo, no una clasificación oficial de la fundación. Los párrafos largos, las galerías fotográficas y las citas son ejemplos de diseño. Los subprogramas son una estructura de ejemplo, no una lista oficial.",
  allCategoryPrograms: "← Todos los programas de esta categoría",
  reportsLink: "Informes y publicaciones",
  sideWrittenBy: "Escrito por",
  sideAuthor: "Autor",
  sideShare: "Compartir",
  sideCopyLink: "Copiar enlace",
  sideLinkCopied: "Enlace copiado.",
  sideShareFacebook: "Compartir en Facebook",
  sideShareLinkedIn: "Compartir en LinkedIn",
  sideShareX: "Compartir en X",
  sideDonate: "Donación",
  sideSupportProgram: "Apoyar el programa",
  newsHighlights: "Destacados",
  newsMore: "Más noticias",
  newsPress: "Comunicados de prensa",
  viewAllNews: "Ver todas las noticias",
  newsFeedFoot: ["Los títulos, las fechas y el contenido siguen los registros de la fundación.", "Foto: Yayasan Nurani Dunia"],
  pressIntro: "Contenido de ejemplo para probar el diseño; no es una declaración oficial.",
  pressMediaContact: "Contacta con la oficina para solicitudes de prensa →",
  readStory: "Leer historia →",
  newsPaginationAria: "Páginas de noticias",
  newsPaginationSample: "Paginación de ejemplo · página 1 de 3",
  prevPage: "← Anterior",
  nextPage: "Siguiente →",
  pubDownloadDefault: "Descargar documento",
  pubArchiveDefault: "Archivo",
  partnerLogoAlt: "Logotipo de {name}",
  bankRupiah: "Rupia indonesia",
  bankUsd: "Dólar estadounidense",
  bankHolder: "Titular",
  supportQrAlt: "Ilustración de QR: no es un código de pago",
  supportQrCaptionAvailable: "Diseño de QR de ejemplo, no un código de pago. Utilice la cuenta bancaria adjunta.",
  supportQrCaptionMissing: "El QRIS oficial aún no está disponible. Utilice la cuenta bancaria adjunta.",
  mapDefaultTitle: "Mapa de la zona de trabajo de Yayasan Nurani Dunia",
  mapDefaultDescription: "Mapa de Indonesia con puntos para los lugares registrados en los programas de la fundación, de Banda Aceh a Nabire.",
  mapDescriptionFocus: "Mapa esquemático de Indonesia que marca {places}. No representa límites administrativos.",
  mapDescriptionNone: "Mapa esquemático de Indonesia sin puntos de ubicación. No representa límites administrativos.",
  mapRecordedLocation: "Ubicación registrada",
  mapPlaceTerm: "Lugar",
  mapScope: "Alcance",
  mapNational: "Nacional",
  mapProgramRecordedAt: "Este programa está registrado en {place}.",
  mapNote: "Un lugar puede acoger más de un programa; el mapa no afirma una cobertura total.",
  mapOtherRegions: "Otras zonas de trabajo",
  mapRecordedPlaces: "Lugares registrados",
  mapPlaceCount: "{count} lugares",
  archiveFilterTitle: "Filtros del archivo",
  archiveFilterSide: "Los filtros se pueden combinar; la URL usa parámetros de consulta.",
  archiveResultsTitle: "Resultados",
  archiveResultsSide: "El nivel es la agrupación principal; el tema es una subcapa en cada fila.",
  archiveLevel: "Nivel",
  archiveTheme: "Tema",
  archivePartner: "Socio",
  archiveYear: "Año",
  archiveRegion: "Región",
  allLevels: "Todos los niveles",
  allThemes: "Todos los temas",
  allPartners: "Todos los socios",
  allYears: "Todos los años",
  allRegions: "Todas las regiones",
  regionGroup: "Grupos regionales",
  recordedPlacesGroup: "Lugares registrados",
  filterNoteHtml: "Los filtros usan parámetros de consulta (<code>?level=L3&amp;tema=pendidikan-dream-school</code>), se pueden combinar y no crean nuevas URL de página.",
  archiveShowing: "Mostrando {shown} de {total} programas · {summary}",
  archiveAllPrefix: "todos",
  archiveClear: "Borrar filtros",
  archiveFoot: "El nivel y el socio de cada fila son ejemplos de diseño, no clasificaciones oficiales de la fundación; el tema, el año y la región siguen la entrada publicada.",
  archiveEmptyDefault: "Ningún programa coincide con esta combinación de filtros.",
  archiveEmptyLevel: "Aún no hay programas en {level} para esta combinación de filtros. El nivel sigue disponible en los filtros; los filtros activos no cambian automáticamente.",
  archiveEmptyHint: "Ver programas seleccionados →",
  archivePaginationAria: "Páginas del archivo",
  archivePerPage: "20 programas por página · más recientes primero.",
  before2023: "Antes de 2023",
  archivePartnerLocal: "Socio local",
  archivePartnerCoalition: "Coalición comunitaria",
  archivePartnerUnit: "Gestor de la unidad",
  archiveL1Note: "Ejecutado por socios · Con el apoyo de Nurani Dunia",
  contactMessages: {
    nameLabel: "Nombre",
    emailLabel: "Correo electrónico",
    messageLabel: "Mensaje",
    consentLabel: "Consentimiento",
    nameRequired: "Escribe un nombre para el saludo.",
    emailRequired: "Escribe tu dirección de correo electrónico.",
    emailInvalid: "La dirección de correo aún no parece correcta.",
    messageRequired: "Escribe el mensaje que quieres enviar.",
    consentRequired: "Marca el consentimiento antes de enviar.",
    checkCount: "Revisa {n} campos",
    openingMail: "Abriendo tu aplicación de correo…",
    subject: "[{topic}] Mensaje de {name}",
    defaultTopic: "Consulta general",
  },
};

const zh: UiCopy = {
  breadcrumbAria: "面包屑导航",
  closingTag: "下一步",
  seeAll: "查看全部",
  photoCredit: "摄影：Yayasan Nurani Dunia",
  articleAria: "文章内容",
  galleryAria: "照片记录",
  inThisNote: "本文目录",
  allNewsBack: "← 全部新闻",
  publishedPrefix: "发布于",
  programCount: "{n} 个项目",
  seeAllCategory: "查看全部 {n} 个项目 →",
  emptyCategory: "该类别尚未发布任何项目。类别仍然可见，但没有项目列表。",
  emptyProgramList: "该类别尚未发布任何项目。类别仍然可见，但项目列表尚未发布。",
  programPill: "项目",
  termCategory: "类别",
  termPlace: "地点",
  termPublished: "发布日期",
  termSampleCell: "示例单元",
  termEvidence: "依据",
  doneHeading: "开展的工作",
  noNarrative: "该文章暂无叙述文本。发布档案包含照片记录；本页面不添加新的说法。",
  summaryTitle: "摘要",
  summaryNote: "一篇 WordPress 文章 = 一个项目。单元归类仅为示例，并非基金会的官方分类。长段落、照片画廊和引语均为版式示例。子项目为结构示例，并非官方列表。",
  allCategoryPrograms: "← 该类别全部项目",
  reportsLink: "报告与出版物",
  sideWrittenBy: "作者",
  sideAuthor: "作者",
  sideShare: "分享",
  sideCopyLink: "复制链接",
  sideLinkCopied: "已复制链接。",
  sideShareFacebook: "分享到 Facebook",
  sideShareLinkedIn: "分享到 LinkedIn",
  sideShareX: "分享到 X",
  sideDonate: "捐赠",
  sideSupportProgram: "支持项目",
  newsHighlights: "焦点",
  newsMore: "更多新闻",
  newsPress: "新闻稿",
  viewAllNews: "查看全部新闻",
  newsFeedFoot: ["标题、日期和内容均依据基金会记录。", "摄影：Yayasan Nurani Dunia"],
  pressIntro: "用于测试版式的示例内容；并非官方声明。",
  pressMediaContact: "媒体垂询请联系办公室 →",
  readStory: "阅读故事 →",
  newsPaginationAria: "新闻分页",
  newsPaginationSample: "分页示例 · 第 1 页，共 3 页",
  prevPage: "← 上一页",
  nextPage: "下一页 →",
  pubDownloadDefault: "下载文档",
  pubArchiveDefault: "档案",
  partnerLogoAlt: "{name} 标志",
  bankRupiah: "印尼盾",
  bankUsd: "美元",
  bankHolder: "户名",
  supportQrAlt: "二维码示意图——并非付款码",
  supportQrCaptionAvailable: "二维码版式示例，并非付款码。请使用旁边的银行账户。",
  supportQrCaptionMissing: "官方 QRIS 尚未提供。请使用旁边的银行账户。",
  mapDefaultTitle: "Yayasan Nurani Dunia 项目区域地图",
  mapDefaultDescription: "印度尼西亚地图，圆点标示基金会项目中记录的地点，从班达亚齐到纳比雷。",
  mapDescriptionFocus: "印度尼西亚示意图，标示 {places}。并非行政边界。",
  mapDescriptionNone: "印度尼西亚示意图，无地点标记。并非行政边界。",
  mapRecordedLocation: "记录地点",
  mapPlaceTerm: "地点",
  mapScope: "范围",
  mapNational: "全国",
  mapProgramRecordedAt: "该项目记录于 {place}。",
  mapNote: "一个地点可能包含多个项目；地图并不声称覆盖全部地区。",
  mapOtherRegions: "其他工作地区",
  mapRecordedPlaces: "记录地点",
  mapPlaceCount: "{count} 个地点",
  archiveFilterTitle: "档案筛选",
  archiveFilterSide: "筛选条件可组合使用；网址采用查询参数。",
  archiveResultsTitle: "结果",
  archiveResultsSide: "层级是主要分组；主题是每行的子层。",
  archiveLevel: "层级",
  archiveTheme: "主题",
  archivePartner: "合作伙伴",
  archiveYear: "年份",
  archiveRegion: "地区",
  allLevels: "所有层级",
  allThemes: "所有主题",
  allPartners: "所有合作伙伴",
  allYears: "所有年份",
  allRegions: "所有地区",
  regionGroup: "区域组",
  recordedPlacesGroup: "记录地点",
  filterNoteHtml: "筛选使用查询参数（<code>?level=L3&amp;tema=pendidikan-dream-school</code>），可以组合，不会生成新的页面网址。",
  archiveShowing: "显示 {shown} / {total} 个项目 · {summary}",
  archiveAllPrefix: "全部",
  archiveClear: "清除筛选",
  archiveFoot: "每行的层级和合作伙伴为版式示例，并非基金会官方分类；主题、年份和地区依据已发布文章。",
  archiveEmptyDefault: "没有符合此筛选组合的项目。",
  archiveEmptyLevel: "{level} 暂无符合此筛选组合的项目。该层级仍保留在筛选中；当前生效的筛选不会自动更改。",
  archiveEmptyHint: "查看精选项目 →",
  archivePaginationAria: "档案分页",
  archivePerPage: "每页 20 个项目 · 按最新排序。",
  before2023: "2023 年之前",
  archivePartnerLocal: "本地合作伙伴",
  archivePartnerCoalition: "社区联盟",
  archivePartnerUnit: "单位管理者",
  archiveL1Note: "由合作伙伴实施 · Nurani Dunia 支持",
  contactMessages: {
    nameLabel: "姓名",
    emailLabel: "电子邮箱",
    messageLabel: "留言",
    consentLabel: "同意",
    nameRequired: "请填写称呼用的姓名。",
    emailRequired: "请填写电子邮箱地址。",
    emailInvalid: "电子邮箱地址似乎不正确。",
    messageRequired: "请填写要发送的留言。",
    consentRequired: "发送前请勾选同意。",
    checkCount: "请检查 {n} 项",
    openingMail: "正在打开邮件应用……",
    subject: "[{topic}] 来自 {name} 的留言",
    defaultTopic: "一般咨询",
  },
};

export const uiCopy: Record<Locale, UiCopy> = { id, en, es, zh };

export function getUi(locale: Locale = "id"): UiCopy {
  return uiCopy[locale] ?? uiCopy.id;
}

/** Replace `{name}` placeholders in a UI/copy template. */
export function fillUi(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
