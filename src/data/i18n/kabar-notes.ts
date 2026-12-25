import type { Locale } from "../../lib/i18n";

export type NoteTranslation = {
  title: string;
  kicker: string;
  deck: string;
  categorySlug: string;
  lead: { src: string; alt: string; caption: string };
  body: (
    | { kind: "lead" | "heading" | "paragraph" | "meta" | "quote"; id?: string; text: string; source?: string }
    | { kind: "figure"; src: string; alt: string; caption: string; credit?: string }
    | { kind: "gallery"; figures: { src: string; alt: string; caption: string }[] }
  )[];
  anchors: { href: string; label: string }[];
  highlight: { image: string; alt: string; kicker: string };
};

export const noteTranslations: Record<Exclude<Locale, "id">, Record<string, NoteTranslation>> = {
  en: {
    "posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup": {
      title: "Solidarity Post for Aceh: A Commitment That Lives On",
      kicker: "Field notes · Natural Disaster Response",
      deck: "Volunteers collected aid in a former showroom building in Jakarta. From that post, humanitarian logistics moved to survivors in Aceh.",
      categorySlug: "penanganan-bencana-alam",
      lead: {
        src: "/assets/img/hero-aceh.jpg",
        alt: "Flag ceremony in front of a damaged building in Aceh.",
        caption: "Aceh, 2005 — flag ceremony in front of a damaged building.",
      },
      body: [
        {
          kind: "lead",
          text: "Amid the outpouring of solidarity for Aceh after the tsunami, volunteers from Yayasan Nurani Dunia collected aid in a former BMW showroom building that had been left empty after the riots — now a Lexus showroom.",
        },
        { kind: "heading", id: "posko", text: "From an empty showroom to a relief post" },
        {
          kind: "paragraph",
          text: "From this post, humanitarian logistics were dispatched to survivors. This aid warehouse was visited by Charles Moed, a donor from the United States, and by Tarmizi Karim, then Regent of North Aceh, who inspected firsthand the concrete expression of solidarity for the people of Aceh.",
        },
        {
          kind: "figure",
          src: "/assets/img/aid-convoy.jpg",
          alt: "Aid trucks in Aceh.",
          caption: "Aid trucks in Aceh.",
        },
        { kind: "heading", id: "pemulihan", text: "Emergency aid, then recovery" },
        {
          kind: "paragraph",
          text: "The response to Aceh did not stop at sending supplies. According to the foundation's historical records, emergency aid continued into participatory rehabilitation and reconstruction: schools, homes, clean water, and residents' businesses were rebuilt together with the community.",
        },
        {
          kind: "figure",
          src: "/assets/img/aid-boxes.jpg",
          alt: "Logistical aid for survivors.",
          caption: "Logistical aid for survivors.",
        },
        { kind: "heading", id: "terbuka", text: "What remains unfinished?" },
        {
          kind: "paragraph",
          text: "This archive does not state the number of beneficiaries, the logistics details, or how long the post operated. Additional figures and claims have not been included on this page; what is recorded is the role of the post as the starting point of solidarity.",
        },
      ],
      anchors: [
        { href: "#posko", label: "From an empty showroom to a relief post" },
        { href: "#pemulihan", label: "Emergency aid, then recovery" },
        { href: "#terbuka", label: "What remains unfinished?" },
      ],
      highlight: {
        image: "/assets/img/aid-convoy.jpg",
        alt: "Aid trucks in Aceh.",
        kicker: "Natural Disaster Response",
      },
    },
    "pusat-pelatihan-meunasah-manyang-aceh": {
      title: "Meunasah Manyang Training Center, Aceh",
      kicker: "Field notes · Education & empowerment",
      deck: "The Aceh Peace and Empowerment Center serves as a space for learning, job training, and community empowerment.",
      categorySlug: "pendidikan-dream-school",
      lead: {
        src: "/assets/img/school-two-storey.jpg",
        alt: "Training center building in Aceh.",
        caption: "Meunasah Manyang, Aceh — training and empowerment center.",
      },
      body: [
        {
          kind: "lead",
          text: "As a long-term step, Yayasan Nurani Dunia established the Aceh Peace and Empowerment Center (APEC) in Meunasah Manyang, a training center that serves as a space for community learning.",
        },
        { kind: "heading", id: "ruang", text: "A space for learning, job training, and empowerment" },
        {
          kind: "paragraph",
          text: "This facility focuses on education, job training, and community empowerment. APEC serves as a sustainable foundation for rebuilding the lives of Aceh's residents.",
        },
        {
          kind: "figure",
          src: "/assets/img/community-meeting.jpg",
          alt: "A community meeting in Aceh.",
          caption: "A community meeting in Aceh.",
        },
        { kind: "heading", id: "radio", text: "Community radio as support" },
        {
          kind: "paragraph",
          text: "The Dutch government also helped by providing an FM radio station facility, allowing information and the spirit of empowerment to reach a wider audience.",
        },
        { kind: "heading", id: "terbuka", text: "What remains unfinished?" },
        {
          kind: "paragraph",
          text: "This archive does not state the number of participants, the curriculum, or APEC's current operational status. This page does not add figures or claims that have not been published.",
        },
      ],
      anchors: [
        { href: "#ruang", label: "A space for learning, job training, and empowerment" },
        { href: "#radio", label: "Community radio as support" },
        { href: "#terbuka", label: "What remains unfinished?" },
      ],
      highlight: {
        image: "/assets/img/school-two-storey.jpg",
        alt: "Training center building in Aceh.",
        kicker: "Education & Dream School",
      },
    },
    "aceh-pemberdayaan-ekonomi": {
      title: "Aceh, Economic Empowerment",
      kicker: "Field notes · Community Empowerment",
      deck: "Business equipment, pottery training, and a wooden-house workshop help residents rebuild their livelihoods.",
      categorySlug: "pemberdayaan-masyarakat",
      lead: {
        src: "/assets/img/pottery.jpg",
        alt: "Residents practicing pottery making.",
        caption: "Pottery training for residents' businesses.",
      },
      body: [
        {
          kind: "lead",
          text: "After the disaster, families' economic recovery took place through several avenues: business facilities, pottery production, and a wooden-house materials workshop.",
        },
        { kind: "heading", id: "usaha", text: "Business facilities" },
        {
          kind: "paragraph",
          text: "With support from BRI, YND provided business facilities for widows who survived the disaster so they could get back on their feet. Aid in the form of business equipment — from ice carts and food-vending supplies to the necessities for selling clothing — encouraged these widows to become economically independent and to rebuild their family lives.",
        },
        { kind: "heading", id: "keramik", text: "Brick and pottery factory" },
        {
          kind: "paragraph",
          text: "YND also initiated a brick and pottery factory as an effort to revive the community's economy after the disaster. Skilled brick and pottery makers from Plered, Purwakarta — an area known for its pottery craft tradition — stayed several months in Aceh to train residents, from basic techniques to more advanced production skills.",
        },
        {
          kind: "figure",
          src: "/assets/img/training-wood.jpg",
          alt: "Woodworking training in Aceh.",
          caption: "Woodworking training in Aceh.",
        },
        { kind: "heading", id: "kayu", text: "Wooden-house materials workshop in Cilalawi" },
        {
          kind: "paragraph",
          text: "As an earthquake-prone region, Aceh needs housing that is both safe and easy to build. YND responded to this need by building the Wooden House Materials Workshop, using quality wood readily available in the area. Wooden houses are considered more flexible and more resistant to earthquakes than permanent concrete structures.",
        },
        {
          kind: "paragraph",
          text: "The workshop also serves as a carpentry skills training center for residents. The community not only obtains decent housing but also gains work skills that can support their economy over the long term.",
        },
        { kind: "heading", id: "terbuka", text: "What remains unfinished?" },
        {
          kind: "paragraph",
          text: "This archive does not state the number of aid recipients, production capacity, or whether the businesses continued after the mentoring period ended. Additional figures and claims have not been included on this page.",
        },
      ],
      anchors: [
        { href: "#usaha", label: "Business facilities" },
        { href: "#keramik", label: "Brick and pottery factory" },
        { href: "#kayu", label: "Wooden-house materials workshop in Cilalawi" },
        { href: "#terbuka", label: "What remains unfinished?" },
      ],
      highlight: {
        image: "/assets/img/training-wood.jpg",
        alt: "Woodworking training in Aceh.",
        kicker: "Community Empowerment",
      },
    },
  },
  es: {
    "posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup": {
      title: "Puesto de Solidaridad para Aceh: Un compromiso que sigue vivo",
      kicker: "Notas de campo · Gestión de desastres naturales",
      deck: "Voluntarios reunieron ayuda en un edificio que fue concesionario en Yakarta. Desde ese puesto, la logística humanitaria llegó a los supervivientes de Aceh.",
      categorySlug: "penanganan-bencana-alam",
      lead: {
        src: "/assets/img/hero-aceh.jpg",
        alt: "Ceremonia de izado de bandera frente a un edificio dañado en Aceh.",
        caption: "Aceh, 2005 — ceremonia de bandera frente a un edificio dañado.",
      },
      body: [
        {
          kind: "lead",
          text: "En medio de la avalancha de solidaridad con Aceh tras el tsunami, los voluntarios de la Fundación Nurani Dunia reunieron ayuda en un edificio que fue concesionario de BMW, vacío tras los disturbios, y que hoy es un concesionario de Lexus.",
        },
        { kind: "heading", id: "posko", text: "De concesionario vacío a puesto de ayuda" },
        {
          kind: "paragraph",
          text: "Desde este puesto se movilizaron diversos suministros humanitarios para los supervivientes. Este almacén de ayuda recibió las visitas de Charles Moed, donante de Estados Unidos, y de Tarmizi Karim, entonces regente de Aceh del Norte, quien comprobó directamente esta muestra tangible de solidaridad con la población de Aceh.",
        },
        {
          kind: "figure",
          src: "/assets/img/aid-convoy.jpg",
          alt: "Camiones de ayuda en Aceh.",
          caption: "Camiones de ayuda en Aceh.",
        },
        { kind: "heading", id: "pemulihan", text: "Ayuda de emergencia y luego recuperación" },
        {
          kind: "paragraph",
          text: "La respuesta a Aceh no se limitó al envío de suministros. Según los registros históricos de la fundación, la ayuda de emergencia continuó con rehabilitación y reconstrucción participativas: escuelas, viviendas, agua potable y negocios de los vecinos se reconstruyeron junto con la comunidad.",
        },
        {
          kind: "figure",
          src: "/assets/img/aid-boxes.jpg",
          alt: "Ayuda logística para los supervivientes.",
          caption: "Ayuda logística para los supervivientes.",
        },
        { kind: "heading", id: "terbuka", text: "¿Qué queda pendiente?" },
        {
          kind: "paragraph",
          text: "Este archivo no menciona el número de beneficiarios, los detalles logísticos ni cuánto tiempo operó el puesto. No se han incluido cifras ni afirmaciones adicionales en esta página; lo que queda registrado es el papel del puesto como punto de partida de la solidaridad.",
        },
      ],
      anchors: [
        { href: "#posko", label: "De concesionario vacío a puesto de ayuda" },
        { href: "#pemulihan", label: "Ayuda de emergencia y luego recuperación" },
        { href: "#terbuka", label: "¿Qué queda pendiente?" },
      ],
      highlight: {
        image: "/assets/img/aid-convoy.jpg",
        alt: "Camiones de ayuda en Aceh.",
        kicker: "Gestión de Desastres Naturales",
      },
    },
    "pusat-pelatihan-meunasah-manyang-aceh": {
      title: "Centro de Capacitación de Meunasah Manyang, Aceh",
      kicker: "Notas de campo · Educación y empoderamiento",
      deck: "El Centro de Paz y Empoderamiento de Aceh es un espacio de aprendizaje, capacitación laboral y empoderamiento comunitario.",
      categorySlug: "pendidikan-dream-school",
      lead: {
        src: "/assets/img/school-two-storey.jpg",
        alt: "Edificio del centro de capacitación en Aceh.",
        caption: "Meunasah Manyang, Aceh — centro de capacitación y empoderamiento.",
      },
      body: [
        {
          kind: "lead",
          text: "Como paso a largo plazo, la Fundación Nurani Dunia estableció el Centro de Paz y Empoderamiento de Aceh (APEC) en Meunasah Manyang, un centro de capacitación que funciona como espacio de aprendizaje para la comunidad.",
        },
        { kind: "heading", id: "ruang", text: "Espacio de aprendizaje, capacitación laboral y empoderamiento" },
        {
          kind: "paragraph",
          text: "Estas instalaciones se centran en la educación, la capacitación laboral y el empoderamiento comunitario. La APEC constituye una base sostenible para reconstruir la vida de los habitantes de Aceh.",
        },
        {
          kind: "figure",
          src: "/assets/img/community-meeting.jpg",
          alt: "Reunión de vecinos en Aceh.",
          caption: "Reunión de vecinos en Aceh.",
        },
        { kind: "heading", id: "radio", text: "La radio comunitaria como apoyo" },
        {
          kind: "paragraph",
          text: "El Gobierno de los Países Bajos también contribuyó proporcionando las instalaciones de una emisora de radio FM, para que la información y el espíritu de empoderamiento llegaran a más personas.",
        },
        { kind: "heading", id: "terbuka", text: "¿Qué queda pendiente?" },
        {
          kind: "paragraph",
          text: "Este archivo no menciona el número de participantes, el plan de estudios ni la situación operativa actual de la APEC. Esta página no añade cifras ni afirmaciones no publicadas.",
        },
      ],
      anchors: [
        { href: "#ruang", label: "Espacio de aprendizaje, capacitación laboral y empoderamiento" },
        { href: "#radio", label: "La radio comunitaria como apoyo" },
        { href: "#terbuka", label: "¿Qué queda pendiente?" },
      ],
      highlight: {
        image: "/assets/img/school-two-storey.jpg",
        alt: "Edificio del centro de capacitación en Aceh.",
        kicker: "Educación y Dream School",
      },
    },
    "aceh-pemberdayaan-ekonomi": {
      title: "Aceh, Empoderamiento Económico",
      kicker: "Notas de campo · Empoderamiento comunitario",
      deck: "Equipos para negocios, capacitación en cerámica y un taller de viviendas de madera ayudan a los vecinos a reconstruir sus medios de vida.",
      categorySlug: "pemberdayaan-masyarakat",
      lead: {
        src: "/assets/img/pottery.jpg",
        alt: "Vecinos practicando la elaboración de cerámica.",
        caption: "Capacitación en cerámica para los negocios de los vecinos.",
      },
      body: [
        {
          kind: "lead",
          text: "Tras el desastre, la recuperación económica de las familias se llevó a cabo por varias vías: instalaciones para negocios, producción de cerámica y un taller de materiales para casas de madera.",
        },
        { kind: "heading", id: "usaha", text: "Instalaciones para negocios" },
        {
          kind: "paragraph",
          text: "Con el apoyo de BRI, YND proporcionó instalaciones de negocio a las viudas supervivientes del desastre para que pudieran salir adelante. La ayuda en forma de equipos de trabajo —desde carritos de helados y utensilios para vender comida hasta lo necesario para comerciar con ropa— impulsó a estas viudas a alcanzar la independencia económica y a reorganizar la vida de sus familias.",
        },
        { kind: "heading", id: "keramik", text: "Fábrica de ladrillos y cerámica" },
        {
          kind: "paragraph",
          text: "YND también impulsó una fábrica de ladrillos y cerámica para reactivar la economía de la comunidad tras el desastre. Artesanos expertos en ladrillo y cerámica de Plered, Purwakarta —una zona conocida por su tradición cerámica— se quedaron varios meses en Aceh para capacitar a los vecinos, desde las técnicas básicas hasta habilidades de producción más avanzadas.",
        },
        {
          kind: "figure",
          src: "/assets/img/training-wood.jpg",
          alt: "Capacitación en carpintería en Aceh.",
          caption: "Capacitación en carpintería en Aceh.",
        },
        { kind: "heading", id: "kayu", text: "Taller de materiales para casas de madera en Cilalawi" },
        {
          kind: "paragraph",
          text: "Por ser una región propensa a los terremotos, Aceh necesita viviendas seguras y fáciles de construir. YND respondió a esta necesidad construyendo el Taller de Materiales para Casas de Madera, aprovechando madera de calidad fácil de conseguir en la zona. Las casas de madera se consideran más flexibles y resistentes a los movimientos sísmicos que las construcciones permanentes de hormigón.",
        },
        {
          kind: "paragraph",
          text: "El taller también funciona como centro de capacitación en carpintería para los vecinos. La comunidad no solo obtiene una vivienda digna, sino también habilidades laborales que pueden sostener su economía a largo plazo.",
        },
        { kind: "heading", id: "terbuka", text: "¿Qué queda pendiente?" },
        {
          kind: "paragraph",
          text: "Este archivo no menciona el número de beneficiarios, la capacidad de producción ni la continuidad de los negocios tras finalizar el acompañamiento. No se han incluido cifras ni afirmaciones adicionales en esta página.",
        },
      ],
      anchors: [
        { href: "#usaha", label: "Instalaciones para negocios" },
        { href: "#keramik", label: "Fábrica de ladrillos y cerámica" },
        { href: "#kayu", label: "Taller de materiales para casas de madera en Cilalawi" },
        { href: "#terbuka", label: "¿Qué queda pendiente?" },
      ],
      highlight: {
        image: "/assets/img/training-wood.jpg",
        alt: "Capacitación en carpintería en Aceh.",
        kicker: "Empoderamiento Comunitario",
      },
    },
  },
  zh: {
    "posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup": {
      title: "为亚齐而设的团结救助站：永不褪色的承诺",
      kicker: "实地手记 · 自然灾害应对",
      deck: "志愿者在雅加达一座旧展厅建筑内收集援助物资。人道主义物资从这座救助站出发，运往亚齐的受灾民众。",
      categorySlug: "penanganan-bencana-alam",
      lead: {
        src: "/assets/img/hero-aceh.jpg",
        alt: "亚齐一座受损建筑前的升旗仪式。",
        caption: "亚齐，2005年——受损建筑前的升旗仪式。",
      },
      body: [
        {
          kind: "lead",
          text: "在海啸后声援亚齐的滚滚热潮中，努拉尼世界基金会（Yayasan Nurani Dunia）的志愿者在雅加达一座曾为宝马展厅的建筑内收集援助物资。该建筑在骚乱后一度空置，如今是雷克萨斯展厅。",
        },
        { kind: "heading", id: "posko", text: "从空置展厅到救助站" },
        {
          kind: "paragraph",
          text: "人道主义物资正是从这座救助站出发，送往受灾民众手中。这个援助仓库曾接待美国捐赠者查尔斯·穆德（Charles Moed）以及时任北亚齐县县长塔尔米齐·卡里姆（Tarmizi Karim），他们亲临现场，见证了支援亚齐民众的切实行动。",
        },
        {
          kind: "figure",
          src: "/assets/img/aid-convoy.jpg",
          alt: "亚齐的援助卡车。",
          caption: "亚齐的援助卡车。",
        },
        { kind: "heading", id: "pemulihan", text: "紧急援助，继而恢复重建" },
        {
          kind: "paragraph",
          text: "对亚齐的援助并未止步于运送物资。根据基金会的历史记录，紧急援助随后延续为参与式修复与重建：学校、住房、清洁饮水以及居民的生计在社区共同参与下得以重建。",
        },
        {
          kind: "figure",
          src: "/assets/img/aid-boxes.jpg",
          alt: "为受灾民众提供的后勤援助。",
          caption: "为受灾民众提供的后勤援助。",
        },
        { kind: "heading", id: "terbuka", text: "还有哪些未竟之事？" },
        {
          kind: "paragraph",
          text: "本档案未提及受益人数、物资明细或救助站的运营时长。本页未添加额外数字或说法；所记录的是这座救助站作为团结起点的作用。",
        },
      ],
      anchors: [
        { href: "#posko", label: "从空置展厅到救助站" },
        { href: "#pemulihan", label: "紧急援助，继而恢复重建" },
        { href: "#terbuka", label: "还有哪些未竟之事？" },
      ],
      highlight: {
        image: "/assets/img/aid-convoy.jpg",
        alt: "亚齐的援助卡车。",
        kicker: "自然灾害应对",
      },
    },
    "pusat-pelatihan-meunasah-manyang-aceh": {
      title: "亚齐 Meunasah Manyang 培训中心",
      kicker: "实地手记 · 教育与赋能",
      deck: "亚齐和平与赋能中心是学习、职业培训和社区赋能的场所。",
      categorySlug: "pendidikan-dream-school",
      lead: {
        src: "/assets/img/school-two-storey.jpg",
        alt: "亚齐培训中心建筑。",
        caption: "亚齐 Meunasah Manyang——培训与赋能中心。",
      },
      body: [
        {
          kind: "lead",
          text: "作为一项长期举措，努拉尼世界基金会在 Meunasah Manyang 设立了亚齐和平与赋能中心（APEC），这是一个面向社区学习的培训中心。",
        },
        { kind: "heading", id: "ruang", text: "学习、职业培训与赋能的场所" },
        {
          kind: "paragraph",
          text: "该设施专注于教育、职业培训和社区赋能。APEC 为重建亚齐居民的生活奠定了可持续的基础。",
        },
        {
          kind: "figure",
          src: "/assets/img/community-meeting.jpg",
          alt: "亚齐的居民会议。",
          caption: "亚齐的居民会议。",
        },
        { kind: "heading", id: "radio", text: "社区广播作为辅助" },
        {
          kind: "paragraph",
          text: "荷兰政府也提供支持，为这里配备了调频广播电台设施，使信息和赋能精神得以传播到更广的范围。",
        },
        { kind: "heading", id: "terbuka", text: "还有哪些未竟之事？" },
        {
          kind: "paragraph",
          text: "本档案未提及参与人数、课程设置或 APEC 目前的运营状况。本页未添加未经发布的数字或说法。",
        },
      ],
      anchors: [
        { href: "#ruang", label: "学习、职业培训与赋能的场所" },
        { href: "#radio", label: "社区广播作为辅助" },
        { href: "#terbuka", label: "还有哪些未竟之事？" },
      ],
      highlight: {
        image: "/assets/img/school-two-storey.jpg",
        alt: "亚齐培训中心建筑。",
        kicker: "教育与 Dream School",
      },
    },
    "aceh-pemberdayaan-ekonomi": {
      title: "亚齐：经济赋能",
      kicker: "实地手记 · 社区赋能",
      deck: "经营设备、陶艺培训和木屋作坊帮助居民重建生计。",
      categorySlug: "pemberdayaan-masyarakat",
      lead: {
        src: "/assets/img/pottery.jpg",
        alt: "居民正在练习制作陶器。",
        caption: "面向居民创业的陶艺培训。",
      },
      body: [
        {
          kind: "lead",
          text: "灾后，家庭经济的恢复通过多种途径推进：经营设施、陶器生产以及木屋材料作坊。",
        },
        { kind: "heading", id: "usaha", text: "经营设施" },
        {
          kind: "paragraph",
          text: "在 BRI 的支持下，YND 为受灾的寡妇提供经营设施，帮助她们重新振作。援助包括经营设备——从冰品推车、食品摊售用具到服装买卖所需物资——鼓励这些寡妇实现经济独立，并重新安排好家庭生活。",
        },
        { kind: "heading", id: "keramik", text: "砖块与陶器工厂" },
        {
          kind: "paragraph",
          text: "YND 还发起成立了砖块与陶器工厂，以重振灾后社区经济。来自 Plered、Purwakarta（以陶艺传统闻名的地区）的砖陶工匠在亚齐逗留数月，培训当地居民，内容从基础技艺到更先进的生产技能。",
        },
        {
          kind: "figure",
          src: "/assets/img/training-wood.jpg",
          alt: "亚齐的木工培训。",
          caption: "亚齐的木工培训。",
        },
        { kind: "heading", id: "kayu", text: "Cilalawi 木屋材料作坊" },
        {
          kind: "paragraph",
          text: "亚齐是地震多发地区，需要既安全又易于建造的住房。YND 为回应这一需求建立了木屋材料作坊，利用当地容易获取的优质木材。与混凝土永久建筑相比，木屋被认为更具灵活性，也更耐地震冲击。",
        },
        {
          kind: "paragraph",
          text: "该作坊同时也是面向居民的木工技能培训中心。居民不仅获得了宜居的住房，还掌握了能够长期支撑其经济的职业技能。",
        },
        { kind: "heading", id: "terbuka", text: "还有哪些未竟之事？" },
        {
          kind: "paragraph",
          text: "本档案未提及获得设施援助的人数、生产能力或帮扶结束后的经营延续情况。本页未添加额外数字或说法。",
        },
      ],
      anchors: [
        { href: "#usaha", label: "经营设施" },
        { href: "#keramik", label: "砖块与陶器工厂" },
        { href: "#kayu", label: "Cilalawi 木屋材料作坊" },
        { href: "#terbuka", label: "还有哪些未竟之事？" },
      ],
      highlight: {
        image: "/assets/img/training-wood.jpg",
        alt: "亚齐的木工培训。",
        kicker: "社区赋能",
      },
    },
  },
};
