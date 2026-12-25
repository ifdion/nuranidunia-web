import type { Locale } from "../../lib/i18n";

type PlaceLinksTranslation = {
  subTitle: string;
  foot: [string, string];
  items: { href: string; title: string; body: string }[];
};

export type PlacePageTranslation = {
  name: string;
  slug: string;
  deck: string;
  mapContent: [string, string];
  meta: { term: string; detail: string }[];
  lead: { src: string; alt: string; caption: string };
  programs: PlaceLinksTranslation;
  stories: PlaceLinksTranslation;
  supportProse: string[];
};

export const placePageTranslations: Record<Exclude<Locale, "id">, Record<string, PlacePageTranslation>> = {
  en: {
    "banda-aceh": {
      name: "Banda Aceh",
      slug: "banda-aceh",
      deck: "A place recorded in the foundation's programmes in Aceh.",
      mapContent: [
        "Banda Aceh is one of the places in Aceh recorded in the programmes of Yayasan Nurani Dunia. This page connects that location with education records and aid stories at the Aceh level.",
        "The records available cover the rebuilding of schools and the distribution of logistics to tsunami survivors. Mapping of activities by city has not yet been published, so programme and story links still refer to the Aceh scope.",
      ],
      meta: [
        { term: "Type", detail: "Place" },
        { term: "Programme", detail: "Education &amp; Dream School" },
        { term: "Stories", detail: "1" },
      ],
      lead: {
        src: "/assets/img/hero-aceh.jpg",
        alt: "Flag ceremony in front of a damaged building in Aceh.",
        caption: "Aceh, 2005 — flag ceremony in front of a damaged building.",
      },
      programs: {
        subTitle: "Links lead to programmes at the Aceh level.",
        foot: [
          "Mapping of activities by city has not yet been published; links go to programmes.",
          "Sample page for the place variant.",
        ],
        items: [
          {
            href: "/program/pendidikan-dream-school/",
            title: "Education & Dream School",
            body:
              "Schools were rebuilt, with libraries, laboratories and grounds — from Aceh to Papua.",
          },
        ],
      },
      stories: {
        subTitle: "Links lead to stories at the Aceh level.",
        foot: [
          "Mapping of activities by city has not yet been published; links go to news.",
          "Sample page for the place variant.",
        ],
        items: [
          {
            href: "/kabar/posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup/",
            title: "Solidarity Post for Aceh",
            body:
              "Volunteers collected aid in Jakarta; from that post, logistics moved on to Aceh survivors.",
          },
        ],
      },
      supportProse: [
        "Support for work in Aceh is channelled through the foundation's official accounts. Confirm your transfer so the donation is recorded.",
      ],
    },
    jakarta: {
      name: "Jakarta",
      slug: "jakarta",
      deck: "A place recorded in the foundation's empowerment and community programmes.",
      mapContent: [
        "Jakarta is recorded in Yayasan Nurani Dunia's community empowerment and community strengthening programmes. Its activities include Kantin Sehat (Healthy Canteen) and Jejaring Komunitas Proklamasi (Proclamation Community Network), which involve residents in working together.",
        "The foundation's archive also contains records of aid for Jakarta flood victims and rebuilding activities carried out with residents. The programme records on this page serve as an entry point for reading about activities recorded in Jakarta.",
      ],
      meta: [
        { term: "Type", detail: "Place" },
        { term: "Programme", detail: "Community Empowerment &amp; Community Building" },
      ],
      lead: {
        src: "/assets/img/community-meeting.jpg",
        alt: "Meeting of residents and facilitators.",
        caption: "Illustration of community activities.",
      },
      programs: {
        subTitle: "Programmes that record Jakarta as a place of activity.",
        foot: [
          "Links go to programme records in the foundation's archive.",
          "Sample page for the place variant.",
        ],
        items: [
          {
            href: "/program/pemberdayaan-masyarakat/kantin-sehat-untuk-jakarta-cerdas-dan-berkelanjutan-podcast-senja-bappeda-jakarta/",
            title: "Kantin Sehat for a Smart and Sustainable Jakarta",
            body: "Healthy canteens as part of sustainable city development.",
          },
          {
            href: "/program/membangun-komunitas/jejaring-komunitas-proklamasi/",
            title: "Proklamasi Community Network",
            body: "Residents work in synergy and take joint action to address the problems they face.",
          },
        ],
      },
      stories: {
        subTitle: "Records of the foundation's activities in Jakarta.",
        foot: ["Links go to records in the programme archive.", "Sample page for the place variant."],
        items: [
          {
            href: "/program/membangun-komunitas/kiprah-ynd-di-jakarta/",
            title: "YND's Work in Jakarta",
            body: "A record of the foundation's actions in Jakarta, from flood relief to working together with residents.",
          },
        ],
      },
      supportProse: [
        "Support the foundation's activities through its official accounts. Confirm your transfer so the donation is recorded.",
      ],
    },
  },
  es: {
    "banda-aceh": {
      name: "Banda Aceh",
      slug: "banda-aceh",
      deck: "Un lugar registrado en los programas de la fundación en Aceh.",
      mapContent: [
        "Banda Aceh es uno de los lugares de Aceh registrados en los programas de Yayasan Nurani Dunia. Esta página vincula esa ubicación con los registros de educación y las historias de ayuda a nivel de Aceh.",
        "Los registros disponibles abarcan la reconstrucción de escuelas y la distribución de logística para los supervivientes del tsunami. El mapeo de actividades por ciudad aún no se ha publicado, por lo que los enlaces de programas e historias siguen remitiendo al ámbito de Aceh.",
      ],
      meta: [
        { term: "Tipo", detail: "Lugar" },
        { term: "Programa", detail: "Educación &amp; Dream School" },
        { term: "Historias", detail: "1" },
      ],
      lead: {
        src: "/assets/img/hero-aceh.jpg",
        alt: "Ceremonia de la bandera frente a un edificio dañado en Aceh.",
        caption: "Aceh, 2005 — ceremonia de la bandera frente a un edificio dañado.",
      },
      programs: {
        subTitle: "Los enlaces dirigen a programas a nivel de Aceh.",
        foot: [
          "El mapeo de actividades por ciudad aún no se ha publicado; los enlaces llevan a programas.",
          "Página de ejemplo para la variante de lugar.",
        ],
        items: [
          {
            href: "/program/pendidikan-dream-school/",
            title: "Educación & Dream School",
            body:
              "Se reconstruyeron escuelas, con bibliotecas, laboratorios y campos — de Aceh a Papúa.",
          },
        ],
      },
      stories: {
        subTitle: "Los enlaces dirigen a historias a nivel de Aceh.",
        foot: [
          "El mapeo de actividades por ciudad aún no se ha publicado; los enlaces llevan a noticias.",
          "Página de ejemplo para la variante de lugar.",
        ],
        items: [
          {
            href: "/kabar/posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup/",
            title: "Puesto de Solidaridad por Aceh",
            body:
              "Voluntarios recogieron ayuda en Yakarta; desde ese puesto, la logística se trasladó a los supervivientes de Aceh.",
          },
        ],
      },
      supportProse: [
        "La ayuda para el trabajo en Aceh se canaliza a través de las cuentas oficiales de la fundación. Confirma la transferencia para que la donación quede registrada.",
      ],
    },
    jakarta: {
      name: "Jakarta",
      slug: "jakarta",
      deck: "Un lugar registrado en los programas de empoderamiento y comunidad de la fundación.",
      mapContent: [
        "Yakarta figura en los programas de empoderamiento comunitario y fortalecimiento de la comunidad de Yayasan Nurani Dunia. Entre sus actividades se encuentran Kantin Sehat (Comedor Saludable) y Jejaring Komunitas Proklamasi (Red Comunitaria Proclamación), que involucran a los vecinos en el trabajo conjunto.",
        "El archivo de la fundación también contiene registros de ayuda para las víctimas de las inundaciones de Yakarta y actividades de reconstrucción junto con los vecinos. Los registros de programas en esta página sirven de puerta de entrada para leer sobre las actividades registradas en Yakarta.",
      ],
      meta: [
        { term: "Tipo", detail: "Lugar" },
        { term: "Programa", detail: "Empoderamiento Comunitario &amp; Construcción de Comunidad" },
      ],
      lead: {
        src: "/assets/img/community-meeting.jpg",
        alt: "Reunión de vecinos y acompañantes.",
        caption: "Ilustración de actividades comunitarias.",
      },
      programs: {
        subTitle: "Programas que registran Yakarta como lugar de actividad.",
        foot: [
          "Los enlaces llevan a registros de programas en el archivo de la fundación.",
          "Página de ejemplo para la variante de lugar.",
        ],
        items: [
          {
            href: "/program/pemberdayaan-masyarakat/kantin-sehat-untuk-jakarta-cerdas-dan-berkelanjutan-podcast-senja-bappeda-jakarta/",
            title: "Kantin Sehat para una Yakarta Inteligente y Sostenible",
            body: "Comedores saludables como parte del desarrollo urbano sostenible.",
          },
          {
            href: "/program/membangun-komunitas/jejaring-komunitas-proklamasi/",
            title: "Red Comunitaria Proklamasi",
            body: "Los vecinos trabajan en sinergia y realizan acciones conjuntas para resolver los problemas que enfrentan.",
          },
        ],
      },
      stories: {
        subTitle: "Registros de las actividades de la fundación en Yakarta.",
        foot: ["Los enlaces llevan a registros en el archivo de programas.", "Página de ejemplo para la variante de lugar."],
        items: [
          {
            href: "/program/membangun-komunitas/kiprah-ynd-di-jakarta/",
            title: "La labor de YND en Yakarta",
            body: "Registro de las acciones de la fundación en Yakarta, desde la ayuda por las inundaciones hasta el trabajo conjunto con los vecinos.",
          },
        ],
      },
      supportProse: [
        "Apoya las actividades de la fundación a través de sus cuentas oficiales. Confirma la transferencia para que la donación quede registrada.",
      ],
    },
  },
  zh: {
    "banda-aceh": {
      name: "Banda Aceh",
      slug: "banda-aceh",
      deck: "基金会亚齐项目中所记录的地点。",
      mapContent: [
        "班达亚齐是努拉尼世界基金会（Yayasan Nurani Dunia）项目中所记录的亚齐地点之一。本页面将该地点与亚齐层面的教育记录和援助故事联系起来。",
        "现有记录包括学校重建以及向海啸幸存者分发物资。按城市划分的活动地图尚未发布，因此项目与故事链接仍指向亚齐范围。",
      ],
      meta: [
        { term: "类型", detail: "地点" },
        { term: "项目", detail: "教育 &amp; Dream School" },
        { term: "故事", detail: "1" },
      ],
      lead: {
        src: "/assets/img/hero-aceh.jpg",
        alt: "亚齐一栋受损建筑前的升旗仪式。",
        caption: "亚齐，2005年——受损建筑前的升旗仪式。",
      },
      programs: {
        subTitle: "链接指向亚齐层面的项目。",
        foot: [
          "按城市划分的活动地图尚未发布；链接指向项目。",
          "地点变体的示例页面。",
        ],
        items: [
          {
            href: "/program/pendidikan-dream-school/",
            title: "教育 & Dream School",
            body:
              "学校得以重建，配有图书馆、实验室和操场——从亚齐到巴布亚。",
          },
        ],
      },
      stories: {
        subTitle: "链接指向亚齐层面的故事。",
        foot: [
          "按城市划分的活动地图尚未发布；链接指向新闻。",
          "地点变体的示例页面。",
        ],
        items: [
          {
            href: "/kabar/posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup/",
            title: "亚齐团结救助站",
            body:
              "志愿者在雅加达募集援助；物资从该救助站运往亚齐的幸存者。",
          },
        ],
      },
      supportProse: [
        "用于亚齐工作的援助通过基金会的官方账户拨付。请确认转账，以便记录捐款。",
      ],
    },
    jakarta: {
      name: "Jakarta",
      slug: "jakarta",
      deck: "基金会赋权与社区项目中所记录的地点。",
      mapContent: [
        "雅加达被记录在努拉尼世界基金会（Yayasan Nurani Dunia）的社区赋权与社区强化项目中。其活动包括“健康食堂”（Kantin Sehat）和“Proklamasi 社区网络”（Jejaring Komunitas Proklamasi），让居民参与共同行动。",
        "基金会档案还收录了对雅加达洪灾受灾者的援助记录以及与居民共同重建的活动。本页面的项目记录是了解雅加达所记录活动的入口。",
      ],
      meta: [
        { term: "类型", detail: "地点" },
        { term: "项目", detail: "社区赋权 &amp; 社区建设" },
      ],
      lead: {
        src: "/assets/img/community-meeting.jpg",
        alt: "居民与陪伴人员的会议。",
        caption: "社区活动示意图。",
      },
      programs: {
        subTitle: "将雅加达记录为活动地点的项目。",
        foot: [
          "链接指向基金会档案中的项目记录。",
          "地点变体的示例页面。",
        ],
        items: [
          {
            href: "/program/pemberdayaan-masyarakat/kantin-sehat-untuk-jakarta-cerdas-dan-berkelanjutan-podcast-senja-bappeda-jakarta/",
            title: "Kantin Sehat 助力智慧且可持续的雅加达",
            body: "健康食堂作为城市可持续发展的一部分。",
          },
          {
            href: "/program/membangun-komunitas/jejaring-komunitas-proklamasi/",
            title: "Proklamasi 社区网络",
            body: "居民齐心协力，共同行动，解决他们所面临的问题。",
          },
        ],
      },
      stories: {
        subTitle: "基金会在雅加达的活动记录。",
        foot: ["链接指向项目档案中的记录。", "地点变体的示例页面。"],
        items: [
          {
            href: "/program/membangun-komunitas/kiprah-ynd-di-jakarta/",
            title: "YND 在雅加达的足迹",
            body: "基金会雅加达行动记录，从洪灾援助到与居民携手合作。",
          },
        ],
      },
      supportProse: [
        "请通过官方账户支持基金会的活动。请确认转账，以便记录捐款。",
      ],
    },
  },
};
