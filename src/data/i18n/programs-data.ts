/** Localized programme taxonomy, category pages, sample copy, and page chrome. */
import type { Locale } from "../../lib/i18n";
import { formatDate } from "../../lib/i18n";
import type { CardItem } from "../../lib/types";
import { categoryPages as idCategoryPages, type CategoryPage } from "../category-pages";
import {
  articleQuote as idArticleQuote,
  articleSamples as idArticleSamples,
  categories as idCategories,
  posts as idPosts,
  postsIn as basePostsIn,
  subPrograms as idSubPrograms,
  type ArticleSample,
  type Category,
  type Post,
} from "../programs";
import { postTranslations } from "./programs-posts";

export { formatDate };

export function getLocalizedPosts(locale: Locale): Post[] {
  if (locale === "id") return idPosts;
  const translations = postTranslations[locale];
  return idPosts.map((post) => {
    const t = translations[post.id];
    if (!t) return post;
    return {
      ...post,
      title: t.title,
      excerpt: t.excerpt,
      paragraphs: t.paragraphs,
      alt: t.alt,
      date: formatDate(locale, post.iso),
    };
  });
}

export function getLocalizedPostsIn(locale: Locale, slug: string): Post[] {
  const slugs = new Set(basePostsIn(slug).map((post) => post.slug));
  return getLocalizedPosts(locale).filter((post) => slugs.has(post.slug));
}

export function getLocalizedOtherPrograms(locale: Locale, post: Post, limit = 2): Post[] {
  return getLocalizedPostsIn(locale, post.category)
    .filter((candidate) => candidate.slug !== post.slug)
    .slice(0, limit);
}

export function getLocalizedCategories(locale: Locale): Category[] {
  const translations: Record<Exclude<Locale, "id">, Record<string, { name: string; description: string }>> = {
    en: {
      "penanganan-bencana-alam": { name: "Disaster Relief", description: "Emergency aid, then participatory rehabilitation and reconstruction." },
      "penanganan-konflik-sosial": { name: "Social Conflict Reconciliation", description: "Schools, community centres, and interfaith programmes in Poso and Maluku." },
      "pendidikan-dream-school": { name: "Education & Dream School", description: "Schools rebuilt, with libraries, laboratories, and sports fields." },
      "pemberdayaan-masyarakat": { name: "Community Empowerment", description: "A Thousand Boats of Humanity, livestock, and organic farming." },
      "kesehatan-akses-air-bersih": { name: "Health & Clean Water Access", description: "Clean water and community-based health services." },
      "membangun-komunitas": { name: "Community Building", description: "Farming, livestock, literacy, arts and culture, and community spaces." },
    },
    es: {
      "penanganan-bencana-alam": { name: "Gestión de Desastres Naturales", description: "Ayuda de emergencia y luego rehabilitación y reconstrucción participativas." },
      "penanganan-konflik-sosial": { name: "Reconciliación de Conflictos Sociales", description: "Escuelas, centros comunitarios y programas interreligiosos en Poso y Maluku." },
      "pendidikan-dream-school": { name: "Educación y Dream School", description: "Escuelas reconstruidas, con bibliotecas, laboratorios y campos deportivos." },
      "pemberdayaan-masyarakat": { name: "Empoderamiento Comunitario", description: "Mil Barcas de Humanidad, ganadería y agricultura orgánica." },
      "kesehatan-akses-air-bersih": { name: "Salud y Acceso a Agua Limpia", description: "Agua limpia y servicios de salud de base comunitaria." },
      "membangun-komunitas": { name: "Construcción de Comunidad", description: "Agricultura, ganadería, alfabetización, artes y cultura, y espacios comunitarios." },
    },
    zh: {
      "penanganan-bencana-alam": { name: "自然灾害救助", description: "紧急援助，随后开展参与式恢复与重建。" },
      "penanganan-konflik-sosial": { name: "社会冲突和解", description: "在波索和马鲁古建设学校、社区中心并开展跨宗教项目。" },
      "pendidikan-dream-school": { name: "教育与梦想学校", description: "重建学校，配备图书馆、实验室和运动场。" },
      "pemberdayaan-masyarakat": { name: "社区赋能", description: "“千人渡船”计划、畜牧与有机农业。" },
      "kesehatan-akses-air-bersih": { name: "健康与清洁饮水", description: "清洁饮水与社区健康服务。" },
      "membangun-komunitas": { name: "社区建设", description: "农业、畜牧、阅读、文化艺术与居民空间。" },
    },
  };
  if (locale === "id") return idCategories;
  const map = translations[locale];
  return idCategories.map((category) => {
    const t = map[category.slug];
    return t ? { ...category, name: t.name, description: t.description } : category;
  });
}

const categoryPagesTranslations: Record<Exclude<Locale, "id">, Record<string, CategoryPage>> = {
  en: {
    "penanganan-bencana-alam": {
      lead: { src: "/assets/img/aid-boxes.jpg", alt: "Logistics aid for disaster survivors.", caption: "Logistics aid for survivors." },
      intro: [
        "Indonesia sits where three tectonic plates meet, with 127 active volcanoes. Earthquakes, tsunamis, eruptions, and social disasters follow one another — from Aceh and Nias to Palu, Lombok, Cianjur, and Maluku.",
        "YND works in three phases: preparedness before disaster, rapid response during disaster, then community-managed rehabilitation and reconstruction.",
      ],
      tipe: "Social & health service delivery",
      sifat: "Urgent case response",
      places: 11,
      streams: [
        { title: "Pre-disaster", body: "Community preparedness and education before an event occurs." },
        { title: "Emergency response", body: "Logistics, emergency shelter, and basic needs in the first days." },
        { title: "Rehabilitation & reconstruction", body: "Schools, homes, and community facilities rebuilt together with the community." },
      ],
    },
    "penanganan-konflik-sosial": {
      lead: { src: "/assets/img/peace-banner.jpg", alt: "Residents holding a “We Are All Siblings” banner.", caption: "Peace campaign with residents." },
      intro: [
        "Social conflict after 1998 forced hundreds of thousands of people to flee in Maluku, Sulawesi, and Kalimantan. YND was born in 1999 with the spirit of “We Are All Siblings”.",
        "Aid was delivered across groups: both sides in conflict were involved, so distribution became a way to reopen interaction. Peace Schools in North Maluku and Poso were built through mutual cooperation by Muslim and Christian residents.",
      ],
      tipe: "Social & health service delivery",
      sifat: "Planned thematic work",
      places: 5,
      streams: [
        { title: "Cross-group aid", body: "Distribution involves both sides in conflict so aid becomes a bridge." },
        { title: "Peace School", body: "Muslim and Christian residents build schools together in North Maluku and Poso." },
        { title: "Dialogue spaces", body: "Public facilities become places to meet, work, and rebuild trust." },
      ],
    },
    "pendidikan-dream-school": {
      lead: { src: "/assets/img/school-cisarua.jpg", alt: "School building with a yard and trees.", caption: "SDN 02 Cisarua, Purwakarta." },
      intro: [
        "For YND, a school is more than a building. A school is a shared home that is safe, a source of pride, and a place of hope.",
        "Schools are built earthquake-resistant with libraries, computer labs, sports fields, and school gardens. Construction involves residents, teachers, and students; through 2025 the foundation records 24 schools, 11 community libraries, and 10 campus libraries.",
      ],
      tipe: "Social & health service delivery",
      sifat: "Planned thematic work",
      places: 5,
      streams: [
        { title: "The Dream School", body: "Earthquake-resistant schools with libraries, computer labs, fields, and gardens." },
        { title: "Peace School", body: "Schools built together with residents across groups, from North Maluku to Poso." },
        { title: "Literacy & scholarships", body: "Community libraries, Nation Building Corner, and scholarships with Bank Mandiri." },
      ],
    },
    "pemberdayaan-masyarakat": {
      lead: { src: "/assets/img/pottery.jpg", alt: "Residents practising pottery making.", caption: "Residents' pottery training." },
      intro: [
        "Self-reliance is the key to sustainability. Empowerment programmes are designed so residents become agents of change, not merely aid recipients.",
        "YND facilitates boats for fishers, carpentry training, brick and tile making, small enterprises for widowed survivors, feed-chopping machines, and Family Organic Nutrition Gardens.",
      ],
      tipe: "Social entrepreneurship",
      sifat: "Planned thematic work",
      places: 4,
      streams: [
        { title: "Community enterprise", body: "Equipment and seed capital for small enterprises, including widowed disaster survivors." },
        { title: "Work skills", body: "Training in woodworking, pottery, bricks, and tiles with residents." },
        { title: "Food & livestock", body: "Organic nutrition gardens, free-range chickens, fishing boats, and animal feed." },
      ],
    },
    "kesehatan-akses-air-bersih": {
      lead: { src: "/assets/img/water-tank.jpg", alt: "Clean water storage tank in a residential area.", caption: "Clean water storage tank." },
      intro: [
        "Access to clean water and health services is a basic right. YND builds clean water networks and community-based health facilities.",
        "In Madura, West Sumatra, Central Java, and West Java, residents work together to build dams, pipes, storage tanks, and pump houses. Health facilities such as health posts in Badui and Pasanggrahan Village are built with partners.",
      ],
      tipe: "Social & health service delivery",
      sifat: "Planned thematic work",
      places: 5,
      streams: [
        { title: "Clean water networks", body: "Dams, pipes, storage tanks, and pump houses managed by residents." },
        { title: "Health facilities", body: "Community health posts and emergency medical services in disaster areas." },
        { title: "Water springs", body: "Tree planting around water sources to preserve them." },
      ],
    },
    "membangun-komunitas": {
      lead: { src: "/assets/img/community-meeting.jpg", alt: "Residents and volunteers sitting together in a hall.", caption: "Meeting of residents and volunteers." },
      intro: [
        "Big change starts from empowered communities. YND helps local residents build networks and become self-reliant.",
        "In Jakarta, the Proklamasi Community turned from a vulnerable area into a space for sports, arts, education, and environmental conservation. In Tegalwaru, Kampung Ilmu grew from SDN 02 Cisarua; in Central Java, Kampung Ilmu Serayu Network works across five subdistricts.",
      ],
      tipe: "Social & health service delivery",
      sifat: "Integrated systemic work",
      places: 3,
      streams: [
        { title: "Proklamasi Community", body: "A community space for sports, arts, education, and environmental conservation." },
        { title: "Kampung Ilmu", body: "A network of schools and business units in Tegalwaru, Purwakarta." },
        { title: "Serayu Network", body: "Serayu watershed conservation with farmers in five subdistricts." },
      ],
    },
  },
  es: {
    "penanganan-bencana-alam": {
      lead: { src: "/assets/img/aid-boxes.jpg", alt: "Ayuda logística para supervivientes de desastres.", caption: "Ayuda logística para supervivientes." },
      intro: [
        "Indonesia se encuentra donde convergen tres placas tectónicas, con 127 volcanes activos. Terremotos, tsunamis, erupciones y desastres sociales se suceden: de Aceh y Nias a Palu, Lombok, Cianjur y Maluku.",
        "YND trabaja en tres fases: preparación antes del desastre, respuesta rápida durante el desastre y luego rehabilitación y reconstrucción gestionadas por la comunidad.",
      ],
      tipe: "Prestación de servicios sociales y de salud",
      sifat: "Atención de casos urgentes",
      places: 11,
      streams: [
        { title: "Antes del desastre", body: "Preparación y educación comunitaria antes de que ocurra un evento." },
        { title: "Respuesta de emergencia", body: "Logística, refugio de emergencia y necesidades básicas en los primeros días." },
        { title: "Rehabilitación y reconstrucción", body: "Escuelas, viviendas e instalaciones comunitarias reconstruidas junto con la comunidad." },
      ],
    },
    "penanganan-konflik-sosial": {
      lead: { src: "/assets/img/peace-banner.jpg", alt: "Vecinos sosteniendo una pancarta «Todos somos hermanos».", caption: "Campaña por la paz con los vecinos." },
      intro: [
        "El conflicto social posterior a 1998 obligó a cientos de miles de personas a desplazarse en Maluku, Sulawesi y Kalimantan. YND nació en 1999 con el espíritu de «Todos somos hermanos».",
        "La ayuda se distribuyó entre grupos: se involucró a ambas partes en conflicto, de modo que la distribución se convirtió en una forma de reabrir la interacción. Las Escuelas de la Paz en Maluku del Norte y Poso se construyeron mediante ayuda mutua de vecinos musulmanes y cristianos.",
      ],
      tipe: "Prestación de servicios sociales y de salud",
      sifat: "Trabajo temático planificado",
      places: 5,
      streams: [
        { title: "Ayuda entre grupos", body: "La distribución involucra a ambas partes en conflicto para que la ayuda sea un puente." },
        { title: "Escuela de la Paz", body: "Vecinos musulmanes y cristianos construyen juntos escuelas en Maluku del Norte y Poso." },
        { title: "Espacios de diálogo", body: "Las instalaciones públicas se convierten en lugares para encontrarse, trabajar y reconstruir la confianza." },
      ],
    },
    "pendidikan-dream-school": {
      lead: { src: "/assets/img/school-cisarua.jpg", alt: "Edificio escolar con patio y árboles.", caption: "SDN 02 Cisarua, Purwakarta." },
      intro: [
        "Para YND, una escuela es más que un edificio. Una escuela es un hogar compartido seguro, motivo de orgullo y lugar de esperanza.",
        "Las escuelas se construyen resistentes a terremotos con bibliotecas, laboratorios de computación, campos deportivos y huertos escolares. La construcción involucra a vecinos, docentes y estudiantes; hasta 2025 la fundación registra 24 escuelas, 11 bibliotecas comunitarias y 10 bibliotecas universitarias.",
      ],
      tipe: "Prestación de servicios sociales y de salud",
      sifat: "Trabajo temático planificado",
      places: 5,
      streams: [
        { title: "The Dream School", body: "Escuelas resistentes a terremotos con bibliotecas, laboratorios de computación, campos y huertos." },
        { title: "Escuela de la Paz", body: "Escuelas construidas junto a vecinos de distintos grupos, de Maluku del Norte a Poso." },
        { title: "Alfabetización y becas", body: "Bibliotecas comunitarias, Nation Building Corner y becas con Bank Mandiri." },
      ],
    },
    "pemberdayaan-masyarakat": {
      lead: { src: "/assets/img/pottery.jpg", alt: "Vecinos practicando la elaboración de cerámica.", caption: "Formación en cerámica para vecinos." },
      intro: [
        "La autonomía es la clave de la sostenibilidad. Los programas de empoderamiento se diseñan para que los vecinos sean agentes de cambio, no solo receptores de ayuda.",
        "YND facilita barcas para pescadores, formación en carpintería, fabricación de ladrillos y tejas, pequeños emprendimientos para viudas supervivientes, máquinas picadoras de alimento y Huertos Orgánicos de Nutrición Familiar.",
      ],
      tipe: "Emprendimiento social",
      sifat: "Trabajo temático planificado",
      places: 4,
      streams: [
        { title: "Emprendimiento vecinal", body: "Equipos y capital inicial para pequeños negocios, incluidas viudas supervivientes de desastres." },
        { title: "Habilidades laborales", body: "Formación en carpintería, cerámica, ladrillos y tejas junto a los vecinos." },
        { title: "Alimentación y ganadería", body: "Huertos orgánicos, gallinas de corral, barcas pesqueras y alimento para animales." },
      ],
    },
    "kesehatan-akses-air-bersih": {
      lead: { src: "/assets/img/water-tank.jpg", alt: "Tanque de almacenamiento de agua limpia en una zona residencial.", caption: "Tanque de almacenamiento de agua limpia." },
      intro: [
        "El acceso a agua limpia y servicios de salud es un derecho básico. YND construye redes de agua limpia e instalaciones de salud de base comunitaria.",
        "En Madura, Sumatra Occidental, Java Central y Java Occidental, los vecinos trabajan juntos para construir presas, tuberías, tanques de almacenamiento y casas de bombas. Las instalaciones de salud, como los puestos de salud en Badui y la aldea de Pasanggrahan, se construyen con socios.",
      ],
      tipe: "Prestación de servicios sociales y de salud",
      sifat: "Trabajo temático planificado",
      places: 5,
      streams: [
        { title: "Redes de agua limpia", body: "Presas, tuberías, tanques y casas de bombas gestionadas por los vecinos." },
        { title: "Instalaciones de salud", body: "Puestos de salud comunitarios y servicios médicos de emergencia en zonas de desastre." },
        { title: "Manantiales", body: "Plantación de árboles alrededor de fuentes de agua para preservarlas." },
      ],
    },
    "membangun-komunitas": {
      lead: { src: "/assets/img/community-meeting.jpg", alt: "Vecinos y voluntarios sentados juntos en un salón.", caption: "Encuentro de vecinos y voluntarios." },
      intro: [
        "El gran cambio comienza en comunidades empoderadas. YND impulsa a los vecinos a crear redes y ser autónomos.",
        "En Yakarta, la Comunidad Proklamasi pasó de ser una zona vulnerable a un espacio de deporte, arte, educación y conservación ambiental. En Tegalwaru, Kampung Ilmu creció a partir de SDN 02 Cisarua; en Java Central, Kampung Ilmu Serayu Network trabaja en cinco distritos.",
      ],
      tipe: "Prestación de servicios sociales y de salud",
      sifat: "Trabajo sistémico integrador",
      places: 3,
      streams: [
        { title: "Comunidad Proklamasi", body: "Espacio comunitario para deporte, arte, educación y conservación ambiental." },
        { title: "Kampung Ilmu", body: "Red de escuelas y unidades de negocio en Tegalwaru, Purwakarta." },
        { title: "Serayu Network", body: "Conservación de la cuenca del Serayu con agricultores de cinco distritos." },
      ],
    },
  },
  zh: {
    "penanganan-bencana-alam": {
      lead: { src: "/assets/img/aid-boxes.jpg", alt: "为受灾群众准备的物资援助。", caption: "为受灾群众提供物资援助。" },
      intro: [
        "印度尼西亚位于三大板块交汇处，拥有 127 座活火山。地震、海啸、火山喷发和社会灾难接连不断——从亚齐和尼亚斯到帕卢、龙目、展玉和马鲁古。",
        "YND 分三个阶段开展工作：灾前准备、灾时快速响应，以及由居民管理的恢复与重建。",
      ],
      tipe: "提供社会与健康服务",
      sifat: "紧急个案处理",
      places: 11,
      streams: [
        { title: "灾前", body: "在事件发生前开展社区防灾准备与教育。" },
        { title: "紧急响应", body: "在最初几天提供物资、临时住所和基本生活保障。" },
        { title: "恢复与重建", body: "与社区共同重建学校、住房和社区设施。" },
      ],
    },
    "penanganan-konflik-sosial": {
      lead: { src: "/assets/img/peace-banner.jpg", alt: "居民手持“我们都是兄弟姐妹”横幅。", caption: "与居民共同开展的和平行动。" },
      intro: [
        "1998 年后的社会冲突迫使数十万人在马鲁古、苏拉威西和加里曼丹流离失所。YND 于 1999 年秉持“我们都是兄弟姐妹”的精神成立。",
        "援助跨越群体发放：冲突双方都参与其中，使物资发放成为重新开启互动的途径。北马鲁古和波索的和平学校由穆斯林和基督徒居民互助共建。",
      ],
      tipe: "提供社会与健康服务",
      sifat: "有计划的主题工作",
      places: 5,
      streams: [
        { title: "跨群体援助", body: "物资发放让冲突双方共同参与，使援助成为沟通桥梁。" },
        { title: "和平学校", body: "穆斯林和基督徒居民在北马鲁古和波索互助共建学校。" },
        { title: "对话空间", body: "公共设施成为相聚、工作和重建信任的场所。" },
      ],
    },
    "pendidikan-dream-school": {
      lead: { src: "/assets/img/school-cisarua.jpg", alt: "带有庭院和树木的学校建筑。", caption: "SDN 02 Cisarua，普哇加达。" },
      intro: [
        "对 YND 而言，学校不只是建筑。学校是一个安全、令人自豪并带来希望的共同家园。",
        "学校按抗震标准建设，配备图书馆、计算机实验室、运动场和校园花园。建设过程有居民、教师和学生参与；截至 2025 年，基金会记录了 24 所学校、11 个社区图书馆和 10 个高校图书馆。",
      ],
      tipe: "提供社会与健康服务",
      sifat: "有计划的主题工作",
      places: 5,
      streams: [
        { title: "梦想学校", body: "抗震学校，配备图书馆、计算机实验室、运动场和花园。" },
        { title: "和平学校", body: "从北马鲁古到波索，与不同群体居民共同建设学校。" },
        { title: "阅读与奖学金", body: "社区图书馆、Nation Building Corner 以及与 Bank Mandiri 合作的奖学金。" },
      ],
    },
    "pemberdayaan-masyarakat": {
      lead: { src: "/assets/img/pottery.jpg", alt: "居民练习制作陶器。", caption: "居民陶艺培训。" },
      intro: [
        "自主是可持续性的关键。赋能项目旨在让居民成为变革的推动者，而不仅仅是援助的接受者。",
        "YND 为渔民提供船只，开展木工培训，制作砖瓦，支持受灾遗孀的小型创业，提供饲料粉碎机，并建立家庭有机营养菜园。",
      ],
      tipe: "社会创业",
      sifat: "有计划的主题工作",
      places: 4,
      streams: [
        { title: "居民创业", body: "为小型创业提供设备和启动资金，包括受灾遗孀。" },
        { title: "职业技能", body: "与居民一起开展木工、陶艺、砖瓦培训。" },
        { title: "粮食与畜牧", body: "有机营养菜园、土鸡、渔船和动物饲料。" },
      ],
    },
    "kesehatan-akses-air-bersih": {
      lead: { src: "/assets/img/water-tank.jpg", alt: "居民区的清洁饮水储水罐。", caption: "清洁饮水储水罐。" },
      intro: [
        "获得清洁饮水和健康服务是一项基本权利。YND 建设清洁饮水网络和社区医疗设施。",
        "在马都拉、西苏门答腊、中爪哇和西爪哇，居民共同修建水坝、管道、储水罐和泵房。巴杜伊和 Pasanggrahan 村的卫生站等医疗设施与合作伙伴共同建设。",
      ],
      tipe: "提供社会与健康服务",
      sifat: "有计划的主题工作",
      places: 5,
      streams: [
        { title: "清洁饮水网络", body: "由居民管理的水坝、管道、储水罐和泵房。" },
        { title: "医疗设施", body: "灾区社区卫生站和紧急医疗服务。" },
        { title: "水源保护", body: "在水源周围植树以保持水源。" },
      ],
    },
    "membangun-komunitas": {
      lead: { src: "/assets/img/community-meeting.jpg", alt: "居民与志愿者在大厅里围坐。", caption: "居民与志愿者交流会。" },
      intro: [
        "重大改变始于有力量的社区。YND 帮助本地居民建立网络并实现自主。",
        "在雅加达，Proklamasi 社区从脆弱地区转变为集体育、艺术、教育和环境保护于一体的空间。在 Tegalwaru，Kampung Ilmu 从 SDN 02 Cisarua 发展而来；在中爪哇，Kampung Ilmu Serayu Network 在五个区开展工作。",
      ],
      tipe: "提供社会与健康服务",
      sifat: "系统性综合工作",
      places: 3,
      streams: [
        { title: "Proklamasi 社区", body: "用于体育、艺术、教育和环境保护的居民空间。" },
        { title: "Kampung Ilmu", body: "位于 Tegalwaru、普哇加达的学校与经营单位网络。" },
        { title: "Serayu Network", body: "与五个区的农民共同保护 Serayu 流域。" },
      ],
    },
  },
};

export function getLocalizedCategoryPages(locale: Locale): Record<string, CategoryPage> {
  if (locale === "id") return idCategoryPages;
  return categoryPagesTranslations[locale];
}

const subProgramTranslations: Record<Exclude<Locale, "id">, Record<string, CardItem[]>> = {
  en: {
    "penanganan-bencana-alam": [
      { title: "Emergency response", body: "Logistics, evacuation, and basic needs in the first days." },
      { title: "Rehabilitation", body: "Repairing homes and facilities so residents can live in them again." },
      { title: "Reconstruction", body: "Rebuilding schools, clean water, and community spaces." },
    ],
    "penanganan-konflik-sosial": [
      { title: "Cross-group dialogue", body: "Meetings of residents, religious leaders, and local government." },
      { title: "Peace School", body: "A shared learning space for children from different groups." },
      { title: "Community centre", body: "A community-run space for activities after the programme." },
    ],
    "pendidikan-dream-school": [
      { title: "Classrooms", body: "Safe learning spaces, with furniture and books." },
      { title: "Library", body: "A reading collection and reading room for the school community." },
      { title: "Laboratory", body: "Science and skills practice with basic equipment." },
    ],
    "pemberdayaan-masyarakat": [
      { title: "Skills training", body: "Crafts, farming, and everyday work skills." },
      { title: "Business capital & equipment", body: "Production equipment to start or restore an enterprise." },
      { title: "Market access", body: "Buyer networks, packaging, and sales of residents' products." },
    ],
    "kesehatan-akses-air-bersih": [
      { title: "Clean water", body: "Storage, networks, and maintenance of water sources." },
      { title: "Basic health services", body: "Community health posts, check-ups, and referrals." },
      { title: "Health education", body: "Clean living habits and family nutrition." },
    ],
    "membangun-komunitas": [
      { title: "Community space", body: "A place to gather, learn, and organise activities together." },
      { title: "Literacy & learning", body: "Reading classes, discussions, and learning support." },
      { title: "Arts & culture", body: "Cultural activities that care for memory and community encounters." },
    ],
  },
  es: {
    "penanganan-bencana-alam": [
      { title: "Respuesta de emergencia", body: "Logística, evacuación y necesidades básicas en los primeros días." },
      { title: "Rehabilitación", body: "Reparación de viviendas e instalaciones para que los vecinos vuelvan a habitarlas." },
      { title: "Reconstrucción", body: "Reconstrucción de escuelas, agua limpia y espacios comunitarios." },
    ],
    "penanganan-konflik-sosial": [
      { title: "Diálogo entre grupos", body: "Encuentros de vecinos, líderes religiosos y gobierno local." },
      { title: "Escuela de la Paz", body: "Un espacio de aprendizaje común para niños de distintos grupos." },
      { title: "Centro comunitario", body: "Un espacio gestionado por los vecinos tras el programa." },
    ],
    "pendidikan-dream-school": [
      { title: "Aulas", body: "Espacios de aprendizaje seguros, con mobiliario y libros." },
      { title: "Biblioteca", body: "Colección de lectura y sala de lectura para la comunidad escolar." },
      { title: "Laboratorio", body: "Práctica de ciencias y habilidades con equipamiento básico." },
    ],
    "pemberdayaan-masyarakat": [
      { title: "Formación de habilidades", body: "Artesanía, agricultura y habilidades laborales cotidianas." },
      { title: "Capital y equipos de negocio", body: "Equipos de producción para iniciar o recuperar un emprendimiento." },
      { title: "Acceso a mercados", body: "Redes de compradores, embalaje y venta de productos locales." },
    ],
    "kesehatan-akses-air-bersih": [
      { title: "Agua limpia", body: "Almacenamiento, redes y mantenimiento de fuentes de agua." },
      { title: "Servicios básicos de salud", body: "Puestos de salud, revisiones y derivaciones." },
      { title: "Educación sanitaria", body: "Hábitos de vida limpia y nutrición familiar." },
    ],
    "membangun-komunitas": [
      { title: "Espacio comunitario", body: "Un lugar para reunirse, aprender y organizar actividades juntos." },
      { title: "Alfabetización y aprendizaje", body: "Clases de lectura, debates y apoyo escolar." },
      { title: "Arte y cultura", body: "Actividades culturales que cuidan la memoria y los encuentros vecinales." },
    ],
  },
  zh: {
    "penanganan-bencana-alam": [
      { title: "紧急响应", body: "在最初几天提供物资、疏散和基本生活保障。" },
      { title: "恢复", body: "修复住房和设施，让居民能够重新入住。" },
      { title: "重建", body: "重建学校、清洁饮水和社区空间。" },
    ],
    "penanganan-konflik-sosial": [
      { title: "跨群体对话", body: "居民、宗教领袖和地方政府之间的会面。" },
      { title: "和平学校", body: "不同群体儿童共同学习的空间。" },
      { title: "社区中心", body: "项目结束后由居民管理的活动空间。" },
    ],
    "pendidikan-dream-school": [
      { title: "教室", body: "安全的学习空间，配备桌椅和图书。" },
      { title: "图书馆", body: "面向全校师生的阅读藏书和阅览室。" },
      { title: "实验室", body: "使用基础设备开展科学和技能实践。" },
    ],
    "pemberdayaan-masyarakat": [
      { title: "技能培训", body: "手工艺、农业和日常职业技能。" },
      { title: "创业资金与设备", body: "用于启动或恢复经营的生产设备。" },
      { title: "市场渠道", body: "买家网络、包装和居民产品的销售。" },
    ],
    "kesehatan-akses-air-bersih": [
      { title: "清洁饮水", body: "储水设施、管网和水源维护。" },
      { title: "基础健康服务", body: "社区卫生站、体检和转诊。" },
      { title: "健康教育", body: "清洁生活习惯与家庭营养。" },
    ],
    "membangun-komunitas": [
      { title: "居民空间", body: "用于聚会、学习和共同组织活动的场所。" },
      { title: "阅读与学习", body: "阅读课、讨论和学习辅导。" },
      { title: "艺术与文化", body: "维系记忆和居民交流的文化活动。" },
    ],
  },
};

export function getLocalizedSubPrograms(locale: Locale): Record<string, CardItem[]> {
  return locale === "id" ? idSubPrograms : subProgramTranslations[locale];
}

const articleSampleTranslations: Record<Exclude<Locale, "id">, Record<string, ArticleSample>> = {
  en: {
    "penanganan-bencana-alam": {
      paragraph:
        "Disaster work does not stop in the first days. Once emergency logistics arrive, attention shifts to homes, schools, and community facilities that must stand again. YND runs those three phases as one chain: preparedness before an event, rapid response during a disaster, then rehabilitation and reconstruction managed with residents. On the ground, decisions about what to build and who does the work are made together with community groups, so finished buildings have an owner and a maintenance plan after accompaniment ends.",
      gallery: [
        { src: "aid-convoy.jpg", alt: "Aid truck moving toward a disaster site.", caption: "Aid truck moving toward a disaster site." },
        { src: "aid-boxes.jpg", alt: "Logistics aid prepared for survivors.", caption: "Logistics aid prepared for survivors." },
        { src: "rebuilding-house.jpg", alt: "Rebuilding a resident's home.", caption: "Rebuilding a resident's home." },
      ],
    },
    "penanganan-konflik-sosial": {
      paragraph:
        "Cross-group aid is used as an entry point, not an end goal. When distribution involves both sides of a past conflict, residents meet again in the same work: organising logistics, repairing schools, or caring for public spaces. Trust is slowly repaired through the habit of working together. Peace Schools in North Maluku and Poso were built this way — through mutual cooperation between Muslim and Christian residents — and remain learning spaces for children from different backgrounds.",
      gallery: [
        { src: "peace-banner.jpg", alt: "Residents holding a “We Are All Siblings” banner.", caption: "Residents holding a “We Are All Siblings” banner." },
        { src: "peace-supplies.jpg", alt: "School and sports supplies for children's activities.", caption: "School and sports supplies for children's activities." },
        { src: "community-meeting.jpg", alt: "Meeting of residents and facilitators.", caption: "Meeting of residents and facilitators." },
      ],
    },
    "pendidikan-dream-school": {
      paragraph:
        "A rebuilt school must be safe, a source of pride, and built to last. That is why YND builds earthquake-resistant schools with libraries, computer labs, sports fields, and school gardens, involving residents, teachers, and students from planning onward. Beyond buildings, literacy programmes run through community libraries and Nation Building Corner, while scholarships help students who pass selection but are held back by costs. Throughout the programme, the foundation records buildings and services as activity figures, not long-term impact claims.",
      gallery: [
        { src: "school-dream.jpg", alt: "Two-storey school rebuilt with residents.", caption: "Two-storey school rebuilt with residents." },
        { src: "library.jpg", alt: "Reading room of a community library.", caption: "Reading room of a community library." },
        { src: "scholarship.jpg", alt: "Scholarship handover with Bank Mandiri.", caption: "Scholarship handover with Bank Mandiri." },
      ],
    },
    "pemberdayaan-masyarakat": {
      paragraph:
        "Self-reliance is built from work tools, skills, and markets closest to residents. YND facilitates business equipment, carpentry training, brick and tile making, and family organic nutrition gardens. Accompaniment does not stop when aid is handed over: business groups are supported so simple bookkeeping, profit sharing, and equipment maintenance can continue without a facilitator. For residents, the most tangible change is usually not a number, but the ability to decide for themselves what to work on next week.",
      gallery: [
        { src: "pottery.jpg", alt: "Residents practising pottery making.", caption: "Residents practising pottery making." },
        { src: "training-wood.jpg", alt: "Woodworking training.", caption: "Woodworking training." },
        { src: "vocational.jpg", alt: "Computer training in a classroom.", caption: "Computer training in a classroom." },
      ],
    },
    "kesehatan-akses-air-bersih": {
      paragraph:
        "Access to clean water and basic health services is a precondition for other programmes to run. YND builds water networks, storage, and health facilities with residents, then hands management to local groups. Before construction, residents map the most-used points and most frequent problems — from drying water sources to distance to the nearest service. That mapping shapes the building design, maintenance schedule, and roles agreed together.",
      gallery: [
        { src: "water-tank.jpg", alt: "Clean water storage tank in a residential area.", caption: "Clean water storage tank in a residential area." },
        { src: "garden.jpg", alt: "Two students holding green vegetables in the school canteen.", caption: "Two students holding green vegetables in the school canteen." },
        { src: "community-meeting.jpg", alt: "Meeting of residents and facilitators.", caption: "Meeting of residents and facilitators." },
      ],
    },
    "membangun-komunitas": {
      paragraph:
        "Communities grow from spaces that can be used together. YND accompanies reading gardens, learning spaces, and resident networks that manage their own activities — from the Proklamasi Community in Jakarta to Kampung Ilmu and Serayu Network. The most enduring activities are usually simple: afternoon reading classes, writing workshops, or monthly meetings that record residents' needs. The foundation's role is to keep that space open and ensure someone is responsible when accompaniment ends.",
      gallery: [
        { src: "library.jpg", alt: "Reading room of a community library.", caption: "Reading room of a community library." },
        { src: "books.jpg", alt: "Distributing school bags to students.", caption: "Distributing school bags to students." },
        { src: "poetry.jpg", alt: "Students listening to a reading in the hall.", caption: "Students listening to a reading in the hall." },
      ],
    },
  },
  es: {
    "penanganan-bencana-alam": {
      paragraph:
        "El trabajo en desastres no termina en los primeros días. Una vez llega la logística de emergencia, la atención pasa a las viviendas, escuelas e instalaciones comunitarias que deben volver a levantarse. YND ejecuta esas tres fases como una sola cadena: preparación antes del evento, respuesta rápida durante el desastre y luego rehabilitación y reconstrucción gestionadas con los vecinos. En el terreno, las decisiones sobre qué construir y quién lo hace se toman junto a los grupos vecinales, para que las obras terminadas tengan responsable y plan de mantenimiento cuando acabe el acompañamiento.",
      gallery: [
        { src: "aid-convoy.jpg", alt: "Camión de ayuda dirigiéndose a una zona de desastre.", caption: "Camión de ayuda dirigiéndose a una zona de desastre." },
        { src: "aid-boxes.jpg", alt: "Ayuda logística preparada para supervivientes.", caption: "Ayuda logística preparada para supervivientes." },
        { src: "rebuilding-house.jpg", alt: "Reconstrucción de la vivienda de un vecino.", caption: "Reconstrucción de la vivienda de un vecino." },
      ],
    },
    "penanganan-konflik-sosial": {
      paragraph:
        "La ayuda entre grupos se usa como puerta de entrada, no como meta final. Cuando la distribución involucra a ambas partes de un conflicto pasado, los vecinos vuelven a encontrarse en el mismo trabajo: organizar logística, reparar escuelas o cuidar espacios públicos. La confianza se repara despacio a través del hábito de trabajar juntos. Las Escuelas de la Paz en Maluku del Norte y Poso se construyeron así —mediante ayuda mutua entre vecinos musulmanes y cristianos— y siguen siendo espacios de aprendizaje para niños de distintos orígenes.",
      gallery: [
        { src: "peace-banner.jpg", alt: "Vecinos sosteniendo una pancarta «Todos somos hermanos».", caption: "Vecinos sosteniendo una pancarta «Todos somos hermanos»." },
        { src: "peace-supplies.jpg", alt: "Material escolar y deportivo para actividades infantiles.", caption: "Material escolar y deportivo para actividades infantiles." },
        { src: "community-meeting.jpg", alt: "Encuentro de vecinos y facilitadores.", caption: "Encuentro de vecinos y facilitadores." },
      ],
    },
    "pendidikan-dream-school": {
      paragraph:
        "Una escuela reconstruida debe ser segura, motivo de orgullo y estar hecha para durar. Por eso YND construye escuelas resistentes a terremotos con bibliotecas, laboratorios de computación, campos deportivos y huertos escolares, involucrando a vecinos, docentes y estudiantes desde la planificación. Más allá de los edificios, los programas de alfabetización funcionan mediante bibliotecas comunitarias y Nation Building Corner, mientras las becas ayudan a estudiantes que superan la selección pero enfrentan barreras económicas. A lo largo del programa, la fundación registra edificios y servicios como cifras de actividad, no como afirmaciones de impacto a largo plazo.",
      gallery: [
        { src: "school-dream.jpg", alt: "Escuela de dos plantas reconstruida con los vecinos.", caption: "Escuela de dos plantas reconstruida con los vecinos." },
        { src: "library.jpg", alt: "Sala de lectura de una biblioteca comunitaria.", caption: "Sala de lectura de una biblioteca comunitaria." },
        { src: "scholarship.jpg", alt: "Entrega de becas junto a Bank Mandiri.", caption: "Entrega de becas junto a Bank Mandiri." },
      ],
    },
    "pemberdayaan-masyarakat": {
      paragraph:
        "La autonomía se construye con herramientas de trabajo, habilidades y los mercados más cercanos a los vecinos. YND facilita equipos de trabajo, formación en carpintería, fabricación de ladrillos y tejas, y huertos orgánicos familiares. El acompañamiento no termina al entregar la ayuda: los grupos de negocio reciben apoyo para que la contabilidad sencilla, el reparto de beneficios y el mantenimiento de equipos funcionen sin un facilitador. Para los vecinos, el cambio más tangible suele no ser una cifra, sino la capacidad de decidir por sí mismos qué hacer la próxima semana.",
      gallery: [
        { src: "pottery.jpg", alt: "Vecinos practicando la elaboración de cerámica.", caption: "Vecinos practicando la elaboración de cerámica." },
        { src: "training-wood.jpg", alt: "Formación en carpintería.", caption: "Formación en carpintería." },
        { src: "vocational.jpg", alt: "Formación en computación en un aula.", caption: "Formación en computación en un aula." },
      ],
    },
    "kesehatan-akses-air-bersih": {
      paragraph:
        "El acceso a agua limpia y a servicios básicos de salud es condición previa para que otros programas funcionen. YND construye redes de agua, almacenamiento e instalaciones de salud con los vecinos y luego entrega su gestión a grupos locales. Antes de construir, los vecinos mapean los puntos más usados y los problemas más frecuentes: desde fuentes que se secan hasta la distancia al servicio más cercano. Ese mapeo define el diseño de la obra, el calendario de mantenimiento y los roles acordados en conjunto.",
      gallery: [
        { src: "water-tank.jpg", alt: "Tanque de almacenamiento de agua limpia en una zona residencial.", caption: "Tanque de almacenamiento de agua limpia en una zona residencial." },
        { src: "garden.jpg", alt: "Dos estudiantes sosteniendo verduras en el comedor escolar.", caption: "Dos estudiantes sosteniendo verduras en el comedor escolar." },
        { src: "community-meeting.jpg", alt: "Encuentro de vecinos y facilitadores.", caption: "Encuentro de vecinos y facilitadores." },
      ],
    },
    "membangun-komunitas": {
      paragraph:
        "Las comunidades crecen a partir de espacios que se pueden usar en común. YND acompaña jardines de lectura, espacios de aprendizaje y redes vecinales que gestionan sus propias actividades, desde la Comunidad Proklamasi en Yakarta hasta Kampung Ilmu y Serayu Network. Las actividades más duraderas suelen ser sencillas: clases de lectura por la tarde, talleres de escritura o reuniones mensuales que registran las necesidades vecinales. El papel de la fundación es mantener ese espacio abierto y asegurar que alguien sea responsable cuando termine el acompañamiento.",
      gallery: [
        { src: "library.jpg", alt: "Sala de lectura de una biblioteca comunitaria.", caption: "Sala de lectura de una biblioteca comunitaria." },
        { src: "books.jpg", alt: "Entrega de mochilas escolares a estudiantes.", caption: "Entrega de mochilas escolares a estudiantes." },
        { src: "poetry.jpg", alt: "Estudiantes escuchando una lectura en el salón.", caption: "Estudiantes escuchando una lectura en el salón." },
      ],
    },
  },
  zh: {
    "penanganan-bencana-alam": {
      paragraph:
        "灾害工作不会在最初几天就结束。紧急物资到达后，关注点转向必须重新建起的住房、学校和社区设施。YND 将这三个阶段作为一个连续链条推进：灾前准备、灾时快速响应，随后与居民共同管理的恢复与重建。在实地，建什么、由谁施工，都与居民小组共同决定，使建成的设施在陪伴结束后有人负责并具备维护计划。",
      gallery: [
        { src: "aid-convoy.jpg", alt: "驶向灾区的援助卡车。", caption: "驶向灾区的援助卡车。" },
        { src: "aid-boxes.jpg", alt: "为受灾群众准备的物资援助。", caption: "为受灾群众准备的物资援助。" },
        { src: "rebuilding-house.jpg", alt: "重建居民住房。", caption: "重建居民住房。" },
      ],
    },
    "penanganan-konflik-sosial": {
      paragraph:
        "跨群体援助是切入点，而非最终目标。当物资发放让曾经冲突的双方共同参与时，居民会在同一项工作中再次相遇：整理物资、修缮学校或维护公共空间。信任在共同劳作的习惯中慢慢修复。北马鲁古和波索的和平学校就是这样建成的——穆斯林和基督徒居民互助共建——如今仍是不同背景儿童共同学习的场所。",
      gallery: [
        { src: "peace-banner.jpg", alt: "居民手持“我们都是兄弟姐妹”横幅。", caption: "居民手持“我们都是兄弟姐妹”横幅。" },
        { src: "peace-supplies.jpg", alt: "用于儿童活动的学习和体育用品。", caption: "用于儿童活动的学习和体育用品。" },
        { src: "community-meeting.jpg", alt: "居民与陪伴人员交流会。", caption: "居民与陪伴人员交流会。" },
      ],
    },
    "pendidikan-dream-school": {
      paragraph:
        "重建的学校必须安全、令人自豪且经久耐用。因此，YND 建设抗震学校，配备图书馆、计算机实验室、运动场和校园花园，并让居民、教师和学生从规划阶段就参与其中。在建筑之外，阅读项目通过社区图书馆和 Nation Building Corner 开展，奖学金则帮助通过选拔但受费用限制的学生。在整个项目过程中，基金会将建筑和服务记录为活动数字，而非长期影响声明。",
      gallery: [
        { src: "school-dream.jpg", alt: "与居民共同重建的两层学校。", caption: "与居民共同重建的两层学校。" },
        { src: "library.jpg", alt: "社区图书馆的阅览室。", caption: "社区图书馆的阅览室。" },
        { src: "scholarship.jpg", alt: "与 Bank Mandiri 共同颁发奖学金。", caption: "与 Bank Mandiri 共同颁发奖学金。" },
      ],
    },
    "pemberdayaan-masyarakat": {
      paragraph:
        "自主建立在劳动工具、技能和最贴近居民的市场之上。YND 提供创业设备，开展木工、砖瓦制作培训，并支持家庭有机营养菜园。陪伴不会在发放援助后停止：创业小组会得到支持，使简单的记账、收益分配和设备维护在没有陪伴人员时也能持续。对居民来说，最切实的变化通常不是数字，而是能够自己决定下周做什么。",
      gallery: [
        { src: "pottery.jpg", alt: "居民练习制作陶器。", caption: "居民练习制作陶器。" },
        { src: "training-wood.jpg", alt: "木工培训。", caption: "木工培训。" },
        { src: "vocational.jpg", alt: "在教室里进行计算机培训。", caption: "在教室里进行计算机培训。" },
      ],
    },
    "kesehatan-akses-air-bersih": {
      paragraph:
        "获得清洁饮水和基础健康服务是其他项目得以开展的前提。YND 与居民共同建设水网、储水设施和医疗设施，随后将管理交给当地小组。施工前，居民会绘制最常使用的取水点和最常出现的问题——从水源干涸到距离最近服务的远近。这些调查结果决定了建筑形式、维护时间表和共同商定的分工。",
      gallery: [
        { src: "water-tank.jpg", alt: "居民区的清洁饮水储水罐。", caption: "居民区的清洁饮水储水罐。" },
        { src: "garden.jpg", alt: "两名学生在学校食堂拿着绿色蔬菜。", caption: "两名学生在学校食堂拿着绿色蔬菜。" },
        { src: "community-meeting.jpg", alt: "居民与陪伴人员交流会。", caption: "居民与陪伴人员交流会。" },
      ],
    },
    "membangun-komunitas": {
      paragraph:
        "社区从可以共同使用的空间中成长。YND 陪伴阅读角、学习空间和自行管理活动的居民网络——从雅加达的 Proklamasi 社区到 Kampung Ilmu 和 Serayu Network。最能持续的活动往往很简单：下午阅读课、写作培训，或记录居民需求的月度会议。基金会的作用是保持这些空间开放，并确保陪伴结束时有人负责。",
      gallery: [
        { src: "library.jpg", alt: "社区图书馆的阅览室。", caption: "社区图书馆的阅览室。" },
        { src: "books.jpg", alt: "向学生发放书包。", caption: "向学生发放书包。" },
        { src: "poetry.jpg", alt: "学生在大厅聆听朗诵。", caption: "学生在大厅聆听朗诵。" },
      ],
    },
  },
};

export function getLocalizedArticleSamples(locale: Locale): Record<string, ArticleSample> {
  return locale === "id" ? idArticleSamples : articleSampleTranslations[locale];
}

const quoteTranslations: Record<Exclude<Locale, "id">, { text: string; source: string }> = {
  en: {
    text: "We bring not only recovery, but also <em>new opportunities</em> toward a more resilient, just, and hopeful future.",
    source: "About Us, Yayasan Nurani Dunia",
  },
  es: {
    text: "No solo traemos recuperación, sino también <em>nuevas oportunidades</em> hacia un futuro más resiliente, justo y esperanzador.",
    source: "Sobre nosotros, Yayasan Nurani Dunia",
  },
  zh: {
    text: "我们不仅带来恢复，也开启通往更有韧性、更公正、更有希望的未来的<em>新机会</em>。",
    source: "关于我们，Yayasan Nurani Dunia",
  },
};

export function getArticleQuote(locale: Locale) {
  return locale === "id" ? idArticleQuote : quoteTranslations[locale];
}

export type ProgramIndexCopy = {
  trail: { href?: string; label: string }[];
  title: string;
  description: string;
  head: { title: string; content: string[]; meta: { term: string; detail: string }[] };
  categorySection: {
    title: string;
    side: string;
    moreLabel: string;
    foot: [string, string];
  };
};

export const programIndexCopy: Record<Locale, ProgramIndexCopy> = {
  id: {
    trail: [{ href: "/", label: "Beranda" }, { label: "Program" }],
    title: "Program — Yayasan Nurani Dunia",
    description: "Program Yayasan Nurani Dunia: enam kategori, program dari arsip WordPress, dan lensa tipe serta sifat.",
    head: {
      title: "Program",
      content: ["Enam kategori kerja, dijelaskan lewat tiga tipe keterlibatan dan tiga sifatnya. Setiap program adalah satu post yang dipublikasikan ke salah satu kategori; tempat dan tahun adalah metadata."],
      meta: [
        { term: "Kategori", detail: "6" },
        { term: "Program", detail: "26" },
        { term: "Tempat", detail: "33" },
        { term: "Model", detail: "3 tipe × 3 sifat" },
        { term: "Arsip", detail: '<a href="/arsip-program/">Buka arsip program →</a>' },
      ],
    },
    categorySection: {
      title: "Enam kategori program",
      side: "Tiga program terbaru per kategori. Tombol membuka daftar lengkap kategori.",
      moreLabel: "Buka arsip program",
      foot: ["Kategori adalah taksonomi WordPress; setiap program adalah satu post.", "Foto: Yayasan Nurani Dunia"],
    },
  },
  en: {
    trail: [{ href: "/", label: "Home" }, { label: "Programmes" }],
    title: "Programmes — Yayasan Nurani Dunia",
    description: "Yayasan Nurani Dunia programmes: six categories, records from the WordPress archive, and the type and nature lens.",
    head: {
      title: "Programmes",
      content: ["Six categories of work, explained through three types of engagement and three natures. Each programme is a post published in one category; place and year are metadata."],
      meta: [
        { term: "Categories", detail: "6" },
        { term: "Programmes", detail: "26" },
        { term: "Places", detail: "33" },
        { term: "Model", detail: "3 types × 3 natures" },
        { term: "Archive", detail: '<a href="/arsip-program/">Open programme archive →</a>' },
      ],
    },
    categorySection: {
      title: "Six programme categories",
      side: "The three newest programmes per category. The button opens the full category list.",
      moreLabel: "Open programme archive",
      foot: ["Categories are the WordPress taxonomy; each programme is one post.", "Photo: Yayasan Nurani Dunia"],
    },
  },
  es: {
    trail: [{ href: "/", label: "Inicio" }, { label: "Programas" }],
    title: "Programas — Yayasan Nurani Dunia",
    description: "Programas de Yayasan Nurani Dunia: seis categorías, registros del archivo de WordPress y la lente de tipo y naturaleza.",
    head: {
      title: "Programas",
      content: ["Seis categorías de trabajo, explicadas mediante tres tipos de implicación y tres naturalezas. Cada programa es una entrada publicada en una categoría; el lugar y el año son metadatos."],
      meta: [
        { term: "Categorías", detail: "6" },
        { term: "Programas", detail: "26" },
        { term: "Lugares", detail: "33" },
        { term: "Modelo", detail: "3 tipos × 3 naturalezas" },
        { term: "Archivo", detail: '<a href="/arsip-program/">Abrir archivo de programas →</a>' },
      ],
    },
    categorySection: {
      title: "Seis categorías de programas",
      side: "Los tres programas más recientes por categoría. El botón abre la lista completa de la categoría.",
      moreLabel: "Abrir archivo de programas",
      foot: ["Las categorías son la taxonomía de WordPress; cada programa es una entrada.", "Foto: Yayasan Nurani Dunia"],
    },
  },
  zh: {
    trail: [{ href: "/", label: "首页" }, { label: "项目" }],
    title: "项目 — Yayasan Nurani Dunia",
    description: "Yayasan Nurani Dunia 项目：六大类别、来自 WordPress 档案的项目记录，以及类型与性质视角。",
    head: {
      title: "项目",
      content: ["六大工作类别，通过三种参与类型和三种性质加以说明。每个项目都是发布在某一类别下的一篇文章；地点和年份属于元数据。"],
      meta: [
        { term: "类别", detail: "6" },
        { term: "项目", detail: "26" },
        { term: "地点", detail: "33" },
        { term: "模型", detail: "3 种类型 × 3 种性质" },
        { term: "档案", detail: '<a href="/arsip-program/">打开项目档案 →</a>' },
      ],
    },
    categorySection: {
      title: "六大项目类别",
      side: "每个类别的最新三个项目。按钮可打开该类别的完整列表。",
      moreLabel: "打开项目档案",
      foot: ["类别是 WordPress 分类法；每个项目是一篇文章。", "摄影：Yayasan Nurani Dunia"],
    },
  },
};

export type CategoryPageUi = {
  pill: string;
  metaProgram: string;
  metaPlaces: string;
  evidenceHtml: string;
  termEvidence: string;
  termSampleCell: string;
  railTitle: string;
  termType: string;
  termNature: string;
  railNote: string;
  railLink: string;
  scopeTitle: string;
  programsTitle: string;
  programsSubTitle: string;
  otherCategoriesTitle: string;
};

export const categoryPageUi: Record<Locale, CategoryPageUi> = {
  id: {
    pill: "Kategori program",
    metaProgram: "Program",
    metaPlaces: "Tempat",
    evidenceHtml: '<a href="/laporan/">Laporan &amp; publikasi</a>',
    termEvidence: "Bukti",
    termSampleCell: "Contoh sel",
    railTitle: "Ringkas",
    termType: "Tipe",
    termNature: "Sifat",
    railNote: "Penempatan sel adalah contoh, bukan klasifikasi resmi yayasan.",
    railLink: "Baca laporan & publikasi",
    scopeTitle: "Lingkup kerja",
    programsTitle: "Program di kategori ini",
    programsSubTitle: "{n} post dari arsip WordPress; urut terbaru.",
    otherCategoriesTitle: "Kategori lain",
  },
  en: {
    pill: "Programme category",
    metaProgram: "Programmes",
    metaPlaces: "Places",
    evidenceHtml: '<a href="/laporan/">Reports &amp; publications</a>',
    termEvidence: "Evidence",
    termSampleCell: "Sample cell",
    railTitle: "Summary",
    termType: "Type",
    termNature: "Nature",
    railNote: "Cell placement is an example, not an official foundation classification.",
    railLink: "Read reports & publications",
    scopeTitle: "Scope of work",
    programsTitle: "Programmes in this category",
    programsSubTitle: "{n} posts from the WordPress archive; newest first.",
    otherCategoriesTitle: "Other categories",
  },
  es: {
    pill: "Categoría de programa",
    metaProgram: "Programas",
    metaPlaces: "Lugares",
    evidenceHtml: '<a href="/laporan/">Informes y publicaciones</a>',
    termEvidence: "Evidencia",
    termSampleCell: "Celda de ejemplo",
    railTitle: "Resumen",
    termType: "Tipo",
    termNature: "Naturaleza",
    railNote: "La ubicación en la celda es un ejemplo, no una clasificación oficial de la fundación.",
    railLink: "Leer informes y publicaciones",
    scopeTitle: "Ámbito de trabajo",
    programsTitle: "Programas en esta categoría",
    programsSubTitle: "{n} entradas del archivo de WordPress; más recientes primero.",
    otherCategoriesTitle: "Otras categorías",
  },
  zh: {
    pill: "项目类别",
    metaProgram: "项目",
    metaPlaces: "地点",
    evidenceHtml: '<a href="/laporan/">报告与出版物</a>',
    termEvidence: "依据",
    termSampleCell: "示例单元",
    railTitle: "摘要",
    termType: "类型",
    termNature: "性质",
    railNote: "单元归类仅为示例，并非基金会的官方分类。",
    railLink: "阅读报告与出版物",
    scopeTitle: "工作范围",
    programsTitle: "该类别下的项目",
    programsSubTitle: "来自 WordPress 档案的 {n} 篇文章；按最新排序。",
    otherCategoriesTitle: "其他类别",
  },
};

export type ProgramRecordUi = {
  mapTitle: string;
  mapSubTitle: string;
  subProgramsTitle: string;
  subProgramsSubTitle: string;
  ctaTitle: string;
  ctaBody: string;
  ctaPrimary: string;
  ctaSecondary: string;
  otherProgramsTitle: string;
};

export const programRecordUi: Record<Locale, ProgramRecordUi> = {
  id: {
    mapTitle: "Wilayah program",
    mapSubTitle: "Peta skematis; daftar lengkap di halaman Wilayah.",
    subProgramsTitle: "Sub program",
    subProgramsSubTitle: "Bagian-bagian di dalam program ini.",
    ctaTitle: "Dukung program ini",
    ctaBody: "Dukungan untuk program ini masuk melalui rekening resmi yayasan. Konfirmasi transfer agar donasi tercatat.",
    ctaPrimary: "Dukung program",
    ctaSecondary: "Cara transfer",
    otherProgramsTitle: "Program lain di kategori ini",
  },
  en: {
    mapTitle: "Programme area",
    mapSubTitle: "Schematic map; full list on the Regions page.",
    subProgramsTitle: "Sub-programmes",
    subProgramsSubTitle: "Parts within this programme.",
    ctaTitle: "Support this programme",
    ctaBody: "Support for this programme goes through the foundation's official accounts. Confirm your transfer so the donation is recorded.",
    ctaPrimary: "Support the programme",
    ctaSecondary: "How to transfer",
    otherProgramsTitle: "Other programmes in this category",
  },
  es: {
    mapTitle: "Zona del programa",
    mapSubTitle: "Mapa esquemático; lista completa en la página de Regiones.",
    subProgramsTitle: "Subprogramas",
    subProgramsSubTitle: "Partes dentro de este programa.",
    ctaTitle: "Apoyar este programa",
    ctaBody: "El apoyo a este programa se recibe en las cuentas oficiales de la fundación. Confirma la transferencia para que la donación quede registrada.",
    ctaPrimary: "Apoyar el programa",
    ctaSecondary: "Cómo transferir",
    otherProgramsTitle: "Otros programas de esta categoría",
  },
  zh: {
    mapTitle: "项目地区",
    mapSubTitle: "示意图；完整列表见“地区”页面。",
    subProgramsTitle: "子项目",
    subProgramsSubTitle: "本项目包含的组成部分。",
    ctaTitle: "支持本项目",
    ctaBody: "本项目的支持款项通过基金会官方账户接收。请确认转账，以便记录捐赠。",
    ctaPrimary: "支持项目",
    ctaSecondary: "转账方式",
    otherProgramsTitle: "该类别下的其他项目",
  },
};

export type ArsipPageCopy = {
  trail: { href?: string; label: string }[];
  title: string;
  description: string;
  headTitle: string;
  content: string[];
  meta: { term: string; detail: string }[];
};

export const arsipPageCopy: Record<Locale, ArsipPageCopy> = {
  id: {
    trail: [
      { href: "/", label: "Beranda" },
      { href: "/program/", label: "Program" },
      { label: "Arsip program" },
    ],
    title: "Arsip program — Yayasan Nurani Dunia",
    description: "Arsip lengkap program Yayasan Nurani Dunia: semua post terbit, dengan filter level, tema, mitra, tahun, dan wilayah.",
    headTitle: "Arsip program",
    content: [
      "Semua program yang pernah dan sedang berjalan. Filter menurut level, tema, mitra, tahun, dan wilayah.",
    ],
    meta: [
      { term: "Program", detail: "{n} post terbit" },
      { term: "Level", detail: "L1–L5 (contoh)" },
      { term: "Urut", detail: "Terbaru" },
      { term: "Lima Tingkat Keterlibatan", detail: '<a href="/program/">Lihat →</a>' },
    ],
  },
  en: {
    trail: [
      { href: "/", label: "Home" },
      { href: "/program/", label: "Programmes" },
      { label: "Programme archive" },
    ],
    title: "Programme archive — Yayasan Nurani Dunia",
    description: "Complete archive of Yayasan Nurani Dunia programmes: every published post, filterable by level, theme, partner, year, and region.",
    headTitle: "Programme archive",
    content: [
      "Every programme past and present. Filter by level, theme, partner, year, and region.",
    ],
    meta: [
      { term: "Programmes", detail: "{n} published posts" },
      { term: "Level", detail: "L1–L5 (sample)" },
      { term: "Sort", detail: "Newest first" },
      { term: "Five Levels of Engagement", detail: '<a href="/program/">View →</a>' },
    ],
  },
  es: {
    trail: [
      { href: "/", label: "Inicio" },
      { href: "/program/", label: "Programas" },
      { label: "Archivo de programas" },
    ],
    title: "Archivo de programas — Yayasan Nurani Dunia",
    description: "Archivo completo de los programas de Yayasan Nurani Dunia: todas las entradas publicadas, filtrables por nivel, tema, socio, año y región.",
    headTitle: "Archivo de programas",
    content: [
      "Todos los programas pasados y presentes. Filtra por nivel, tema, socio, año y región.",
    ],
    meta: [
      { term: "Programas", detail: "{n} entradas publicadas" },
      { term: "Nivel", detail: "L1–L5 (ejemplo)" },
      { term: "Orden", detail: "Más recientes primero" },
      { term: "Cinco Niveles de Participación", detail: '<a href="/program/">Ver →</a>' },
    ],
  },
  zh: {
    trail: [
      { href: "/", label: "首页" },
      { href: "/program/", label: "项目" },
      { label: "项目档案" },
    ],
    title: "项目档案 — Yayasan Nurani Dunia",
    description: "Yayasan Nurani Dunia 项目完整档案：所有已发布文章，可按层级、主题、合作伙伴、年份和地区筛选。",
    headTitle: "项目档案",
    content: [
      "所有曾开展和正在开展的项目。可按层级、主题、合作伙伴、年份和地区筛选。",
    ],
    meta: [
      { term: "项目", detail: "{n} 篇已发布文章" },
      { term: "层级", detail: "L1–L5（示例）" },
      { term: "排序", detail: "按最新排序" },
      { term: "五个参与层级", detail: '<a href="/program/">查看 →</a>' },
    ],
  },
};
