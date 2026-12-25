import type { Locale } from "../../lib/i18n";
import type { ArticleBlock } from "../../lib/types";

export type LegalRailTranslation = {
  title: string;
  facts: { term: string; detail: string }[];
  note: string;
  links: { contact: string; email: string; privacy: string; terms: string };
};

export type LegalTranslation = {
  draftNotice: string;
  privacyBody: ArticleBlock[];
  termsBody: ArticleBlock[];
  rail: LegalRailTranslation;
};

export const legalTranslations: Record<Exclude<Locale, "id">, LegalTranslation> = {
  en: {
    draftNotice:
      "Draft for review — not yet an official policy of Yayasan Nurani Dunia. The content must be reviewed and approved before the site is published.",
    privacyBody: [
      { kind: "lead", text: "This page explains the information you should consider when contacting the foundation through this site. Data management practices that have not been verified are marked for review." },
      { kind: "heading", id: "cakupan", text: "Scope" },
      { kind: "paragraph", text: "This draft covers the use of the Yayasan Nurani Dunia information site. Third-party services you open through links, including email applications, WhatsApp, and social media, have their own privacy terms." },
      { kind: "heading", id: "informasi", text: "Information you provide" },
      { kind: "paragraph", text: "The contact form asks for your name, email address, topic, and message. In this version of the site, the form prepares a message in your email application; the message is only sent when you send it from that application. Simply filling in the form does not send a message to the foundation's server." },
      { kind: "paragraph", text: "Messages you send by email or other channels may contain personal data that you include yourself. Avoid sending passwords, PINs, OTP codes, full account details, identity documents, or unnecessary sensitive data." },
      { kind: "heading", id: "penggunaan", text: "Purposes of using information" },
      { kind: "paragraph", text: "The information in messages may be needed to understand your question, follow up on communication, or discuss programmes, partnerships, and support. The actual purposes of processing, the applicable legal basis, and the parties responsible must be confirmed by the foundation before an official policy is published." },
      { kind: "heading", id: "teknologi", text: "Cookies, analytics, and technical records" },
      { kind: "paragraph", text: "Details about cookies, analytics tools, server access logs, IP addresses, and infrastructure providers have not been verified for the production environment. This page does not state that the site is free from tracking or technical logging." },
      { kind: "paragraph", text: "Before publication, the foundation must review which services are active, what data is collected, the purposes of its use, the retention period, and the consent choices or settings that must be available to visitors." },
      { kind: "heading", id: "penyimpanan", text: "Storage, access, and data recipients" },
      { kind: "paragraph", text: "Message retention periods, deletion procedures, access restrictions, security measures, data recipients, and possible cross-border processing have not been confirmed. The official policy must explain these matters based on actual practices, including the roles of email and communication service providers." },
      { kind: "heading", id: "permintaan", text: "Data-related questions and requests" },
      { kind: "paragraph", text: "For questions about information you have previously sent, contact admin@nuranidunia.or.id through the foundation's contact channels. Explain the context of your request without including unnecessary sensitive data." },
      { kind: "paragraph", text: "Requests for access, correction, or deletion must be handled in accordance with applicable regulations. Verification procedures, response deadlines, and possible exceptions must be set out in the official policy; this draft does not promise specific outcomes or deadlines." },
      { kind: "heading", id: "pembaruan", text: "Review and updates" },
      { kind: "paragraph", text: "This draft does not yet have an effective date. The foundation must review legal and operational compliance, complete information that has not been verified, and set an effective date and a change notification mechanism before publishing an official policy." },
    ],
    termsBody: [
      { kind: "lead", text: "This site presents information about Yayasan Nurani Dunia, its programmes, areas of work, and publications. This draft summarises the proposed terms of use for review before they take effect." },
      { kind: "heading", id: "cakupan", text: "Scope of the site" },
      { kind: "paragraph", text: "The information on this site helps visitors learn about the foundation's activities and find communication channels. The content of these pages is not a substitute for a written agreement on partnership, volunteering, donations, or programme implementation." },
      { kind: "paragraph", text: "This draft is not yet an official agreement and does not state that you have accepted the terms merely by accessing these pages. The mechanism for bringing them into effect must be reviewed before publication." },
      { kind: "heading", id: "penggunaan", text: "Responsible use" },
      { kind: "paragraph", text: "Use the site and contact channels for lawful purposes. Do not impersonate the foundation or others, send harmful messages, attempt to gain unauthorised access, or interfere with the availability and security of the site." },
      { kind: "paragraph", text: "When contacting the foundation, provide accurate and relevant information. Do not share other people's personal data without the necessary authority or consent." },
      { kind: "heading", id: "materi", text: "Materials, photos, and publications" },
      { kind: "paragraph", text: "Materials on the site may include text, photos, logos, and documents belonging to the foundation or others. The availability of materials for reading or downloading does not by itself grant permission to reuse, modify, or republish them." },
      { kind: "paragraph", text: "Check the source and permission notes on the relevant materials. If permission for reuse is unclear, contact the foundation first. Do not use the foundation's logo or identity in a way that implies endorsement or collaboration that has not been agreed." },
      { kind: "heading", id: "akurasi", text: "Information and corrections" },
      { kind: "paragraph", text: "Programme and publication information may change. Check the date and context of the source, and confirm important information through official channels before taking action. If you find an error, report the page and section that need review to the foundation." },
      { kind: "paragraph", text: "Figures, account numbers, QR images, or materials labelled as examples in this mockup are not payment instructions. Do not make transfers based on example information." },
      { kind: "heading", id: "dukungan", text: "Donations, volunteering, and partnerships" },
      { kind: "paragraph", text: "Support plans, volunteer participation, or partnerships must be confirmed directly with the foundation. Programme availability, acceptance of support, use of funds, and related requirements follow the applicable official explanations or agreements, not assumptions based on the site's appearance." },
      { kind: "heading", id: "tautan", text: "Links to other services" },
      { kind: "paragraph", text: "Links to social media, maps, email, or other services take you to third-party services. Review the terms and privacy policies of those services. The presence of a link does not mean that all content or practices of that service are controlled by the foundation." },
      { kind: "heading", id: "privasi", text: "Privacy and communication" },
      { kind: "paragraph", text: "Read the draft Privacy Policy to learn how the contact form behaves in this version of the site and what data management information still needs to be confirmed. For questions about the use of the site or permission for materials, contact admin@nuranidunia.or.id." },
      { kind: "heading", id: "pembaruan", text: "Review of the terms" },
      { kind: "paragraph", text: "This draft does not yet have an effective date. The foundation must approve the content, establish how changes will be notified, and review liability provisions, applicable law, and dispute resolution before publishing an official version. This draft does not limit visitors' rights granted by law." },
    ],
    rail: {
      title: "About this draft",
      facts: [
        { term: "Status", detail: "Not yet approved" },
        { term: "Effective date", detail: "Not yet set" },
      ],
      note: "Sample text for reviewing content and layout, not an official policy or legal advice.",
      links: {
        contact: "Contact the foundation",
        email: "Send an email",
        privacy: "Read the privacy policy",
        terms: "Read the terms of use",
      },
    },
  },
  es: {
    draftNotice:
      "Borrador para revisión — aún no es una política oficial de Yayasan Nurani Dunia. El contenido debe revisarse y aprobarse antes de publicar el sitio.",
    privacyBody: [
      { kind: "lead", text: "Esta página explica la información que debe tener en cuenta al comunicarse con la fundación a través de este sitio. Las prácticas de gestión de datos que aún no se han verificado están marcadas para su revisión." },
      { kind: "heading", id: "cakupan", text: "Alcance" },
      { kind: "paragraph", text: "Este borrador abarca el uso del sitio informativo de Yayasan Nurani Dunia. Los servicios de terceros que abra a través de enlaces, incluidas las aplicaciones de correo electrónico, WhatsApp y las redes sociales, tienen sus propias condiciones de privacidad." },
      { kind: "heading", id: "informasi", text: "Información que usted proporciona" },
      { kind: "paragraph", text: "El formulario de contacto solicita nombre, dirección de correo electrónico, tema y mensaje. En esta versión del sitio, el formulario prepara un mensaje en su aplicación de correo electrónico; el mensaje solo se envía cuando usted lo envía desde esa aplicación. Rellenar el formulario no envía ningún mensaje al servidor de la fundación." },
      { kind: "paragraph", text: "Los mensajes que envíe por correo electrónico u otros canales pueden contener datos personales que usted incluya. Evite enviar contraseñas, PIN, códigos OTP, datos completos de cuentas, documentos de identidad o datos sensibles innecesarios." },
      { kind: "heading", id: "penggunaan", text: "Finalidades del uso de la información" },
      { kind: "paragraph", text: "La información de los mensajes puede ser necesaria para entender su consulta, dar seguimiento a la comunicación o tratar programas, alianzas y apoyo. Las finalidades reales del tratamiento, la base jurídica aplicable y las partes responsables deben ser confirmadas por la fundación antes de publicar una política oficial." },
      { kind: "heading", id: "teknologi", text: "Cookies, analítica y registros técnicos" },
      { kind: "paragraph", text: "Los detalles sobre cookies, herramientas de analítica, registros de acceso al servidor, direcciones IP y proveedores de infraestructura aún no se han verificado para el entorno de producción. Esta página no afirma que el sitio esté libre de rastreo o registros técnicos." },
      { kind: "paragraph", text: "Antes de la publicación, la fundación debe revisar qué servicios están activos, qué datos se recopilan, con qué finalidad se usan, cuánto tiempo se conservan y qué opciones de consentimiento o configuración deben estar disponibles para los visitantes." },
      { kind: "heading", id: "penyimpanan", text: "Conservación, acceso y destinatarios de los datos" },
      { kind: "paragraph", text: "El plazo de conservación de los mensajes, los procedimientos de eliminación, las restricciones de acceso, las medidas de seguridad, los destinatarios de los datos y la posible transferencia internacional aún no se han confirmado. La política oficial debe explicar estos aspectos con base en prácticas reales, incluido el papel de los proveedores de correo electrónico y servicios de comunicación." },
      { kind: "heading", id: "permintaan", text: "Consultas y solicitudes relacionadas con los datos" },
      { kind: "paragraph", text: "Para consultas sobre información que haya enviado anteriormente, comuníquese con admin@nuranidunia.or.id a través de los canales de contacto de la fundación. Explique el contexto de su solicitud sin incluir datos sensibles innecesarios." },
      { kind: "paragraph", text: "Las solicitudes de acceso, rectificación o eliminación deben atenderse conforme a la normativa aplicable. El proceso de verificación, los plazos de respuesta y las posibles excepciones deben establecerse en la política oficial; este borrador no promete resultados ni plazos concretos." },
      { kind: "heading", id: "pembaruan", text: "Revisión y actualizaciones" },
      { kind: "paragraph", text: "Este borrador aún no tiene fecha de entrada en vigor. La fundación debe revisar el cumplimiento legal y operativo, completar la información no verificada y fijar una fecha de entrada en vigor y un mecanismo de notificación de cambios antes de publicar una política oficial." },
    ],
    termsBody: [
      { kind: "lead", text: "Este sitio presenta información sobre Yayasan Nurani Dunia, sus programas, zonas de trabajo y publicaciones. Este borrador resume las condiciones de uso propuestas para su revisión antes de entrar en vigor." },
      { kind: "heading", id: "cakupan", text: "Alcance del sitio" },
      { kind: "paragraph", text: "La información del sitio ayuda a los visitantes a conocer las actividades de la fundación y encontrar canales de comunicación. El contenido de las páginas no sustituye un acuerdo escrito sobre alianzas, voluntariado, donaciones o ejecución de programas." },
      { kind: "paragraph", text: "Este borrador aún no constituye un acuerdo oficial y no declara que usted haya aceptado las condiciones por el mero hecho de acceder a estas páginas. El mecanismo para su entrada en vigor debe revisarse antes de la publicación." },
      { kind: "heading", id: "penggunaan", text: "Uso responsable" },
      { kind: "paragraph", text: "Utilice el sitio y los canales de contacto con fines lícitos. No suplante a la fundación ni a terceros, no envíe mensajes dañinos, no intente obtener acceso sin autorización ni interfiera con la disponibilidad y la seguridad del sitio." },
      { kind: "paragraph", text: "Al comunicarse con la fundación, proporcione información veraz y pertinente. No comparta datos personales de otras personas sin la autorización o el consentimiento necesarios." },
      { kind: "heading", id: "materi", text: "Materiales, fotos y publicaciones" },
      { kind: "paragraph", text: "Los materiales del sitio pueden incluir textos, fotos, logotipos y documentos de la fundación o de terceros. La disponibilidad de materiales para su lectura o descarga no concede por sí sola permiso para reutilizarlos, modificarlos o publicarlos de nuevo." },
      { kind: "paragraph", text: "Revise las notas sobre la fuente y los permisos de los materiales correspondientes. Si el permiso de reutilización no está claro, comuníquese primero con la fundación. No utilice el logotipo o la identidad de la fundación de modo que sugiera un respaldo o una colaboración no acordados." },
      { kind: "heading", id: "akurasi", text: "Información y correcciones" },
      { kind: "paragraph", text: "La información sobre programas y publicaciones puede cambiar. Compruebe la fecha y el contexto de la fuente y confirme la información importante a través de los canales oficiales antes de actuar. Si detecta un error, indique a la fundación la página y la sección que deben revisarse." },
      { kind: "paragraph", text: "Las cifras, cuentas, imágenes QR o materiales etiquetados como ejemplos en esta maqueta no son instrucciones de pago. No realice transferencias basándose en información de ejemplo." },
      { kind: "heading", id: "dukungan", text: "Donaciones, voluntariado y alianzas" },
      { kind: "paragraph", text: "Los planes de apoyo, la participación como voluntario o las alianzas deben confirmarse directamente con la fundación. La disponibilidad de programas, la aceptación de apoyo, el uso de fondos y los requisitos correspondientes se rigen por las explicaciones o acuerdos oficiales aplicables, no por suposiciones basadas en la apariencia del sitio." },
      { kind: "heading", id: "tautan", text: "Enlaces a otros servicios" },
      { kind: "paragraph", text: "Los enlaces a redes sociales, mapas, correo electrónico u otros servicios le llevan a servicios de terceros. Revise las condiciones y políticas de privacidad de dichos servicios. La presencia de un enlace no significa que todo el contenido o las prácticas de ese servicio estén controlados por la fundación." },
      { kind: "heading", id: "privasi", text: "Privacidad y comunicación" },
      { kind: "paragraph", text: "Lea el borrador de la Política de Privacidad para conocer el comportamiento del formulario de contacto en esta versión del sitio y la información sobre gestión de datos que aún debe confirmarse. Para consultas sobre el uso del sitio o permisos de materiales, escriba a admin@nuranidunia.or.id." },
      { kind: "heading", id: "pembaruan", text: "Revisión de las condiciones" },
      { kind: "paragraph", text: "Este borrador aún no tiene fecha de entrada en vigor. La fundación debe aprobar el contenido, establecer cómo se notificarán los cambios y revisar las disposiciones de responsabilidad, la legislación aplicable y la resolución de conflictos antes de publicar una versión oficial. Este borrador no limita los derechos de los visitantes conferidos por la ley." },
    ],
    rail: {
      title: "Acerca de este borrador",
      facts: [
        { term: "Estado", detail: "Aún no aprobado" },
        { term: "Fecha de entrada en vigor", detail: "Aún no establecida" },
      ],
      note: "Texto de ejemplo para revisar el contenido y el diseño, no es una política oficial ni asesoramiento jurídico.",
      links: {
        contact: "Contactar con la fundación",
        email: "Enviar correo electrónico",
        privacy: "Leer la política de privacidad",
        terms: "Leer las condiciones de uso",
      },
    },
  },
  zh: {
    draftNotice:
      "审阅草案——尚非 Yayasan Nurani Dunia 的正式政策。网站发布前，内容须经审查并批准。",
    privacyBody: [
      { kind: "lead", text: "本页说明您通过本网站联系基金会时需要考虑的信息。尚未核实的数据管理做法已标明待审阅。" },
      { kind: "heading", id: "cakupan", text: "适用范围" },
      { kind: "paragraph", text: "本草稿涵盖 Yayasan Nurani Dunia 信息网站的使用。您通过链接打开的任何第三方服务（包括电子邮件应用、WhatsApp 和社交媒体）均适用各自的隐私条款。" },
      { kind: "heading", id: "informasi", text: "您提供的信息" },
      { kind: "paragraph", text: "联系表单要求填写姓名、电子邮箱地址、主题和留言。在本版本网站中，表单会在您的电子邮件应用中准备好邮件；只有当您在该应用中发送后，邮件才会被发出。仅填写表单不会向基金会服务器发送任何消息。" },
      { kind: "paragraph", text: "您通过电子邮件或其他渠道发送的消息可能包含您自行提供的个人数据。请避免发送密码、PIN 码、一次性验证码 (OTP)、完整账户信息、身份证件或并非必要的敏感数据。" },
      { kind: "heading", id: "penggunaan", text: "信息的使用目的" },
      { kind: "paragraph", text: "消息中的信息可能用于理解您的疑问、跟进沟通，或讨论项目、合作与支持事宜。实际处理目的、适用的处理依据以及责任方须由基金会在发布正式政策前予以确认。" },
      { kind: "heading", id: "teknologi", text: "Cookie、分析工具与技术记录" },
      { kind: "paragraph", text: "有关 Cookie、分析工具、服务器访问日志、IP 地址和基础设施提供商的说明尚未针对生产环境进行核实。本页并未声明本网站不存在追踪或技术记录。" },
      { kind: "paragraph", text: "发布前，基金会须核查哪些服务处于启用状态、收集哪些数据、使用目的、保存期限，以及须向访客提供的同意选项或设置。" },
      { kind: "heading", id: "penyimpanan", text: "存储、访问与数据接收方" },
      { kind: "paragraph", text: "消息保存期限、删除程序、访问限制、安全措施、数据接收方以及可能的跨境处理尚未确认。正式政策须依据实际做法说明上述事项，包括电子邮件和通信服务提供商的作用。" },
      { kind: "heading", id: "permintaan", text: "与数据有关的咨询和请求" },
      { kind: "paragraph", text: "如对您此前发送的信息有疑问，请通过基金会的联系渠道联系 admin@nuranidunia.or.id。请说明请求的背景，但不要包含并非必要的敏感数据。" },
      { kind: "paragraph", text: "访问、更正或删除请求须依照适用规定处理。核实流程、答复时限及可能的例外情形须在正式政策中规定；本草稿不承诺任何特定结果或期限。" },
      { kind: "heading", id: "pembaruan", text: "审阅与更新" },
      { kind: "paragraph", text: "本草稿尚无生效日期。基金会须审查法律与运营合规性、补全尚未核实的信息，并在发布正式政策前确定生效日期和变更通知机制。" },
    ],
    termsBody: [
      { kind: "lead", text: "本网站介绍 Yayasan Nurani Dunia 及其项目、工作区域和出版物。本草稿概述拟议的使用条款，供生效前审阅。" },
      { kind: "heading", id: "cakupan", text: "网站适用范围" },
      { kind: "paragraph", text: "网站信息帮助访客了解基金会的活动并找到沟通渠道。页面内容不能替代关于合作、志愿服务、捐赠或项目执行的书面协议。" },
      { kind: "paragraph", text: "本草稿尚非正式协议，也不表示您仅因访问本页即已同意相关条款。条款的生效机制须在发布前审阅。" },
      { kind: "heading", id: "penggunaan", text: "负责任地使用" },
      { kind: "paragraph", text: "请将本网站及联系渠道用于合法目的。不得冒充基金会或他人、发送有害消息、试图未经授权获取访问权限，或干扰网站的可用性和安全性。" },
      { kind: "paragraph", text: "联系基金会时，请提供真实且相关的信息。未经必要授权或同意，不得分享他人的个人数据。" },
      { kind: "heading", id: "materi", text: "材料、照片与出版物" },
      { kind: "paragraph", text: "网站上的材料可能包括属于基金会或他人的文字、照片、标识和文件。材料可供阅读或下载，本身并不代表允许重复使用、修改或重新发布。" },
      { kind: "paragraph", text: "请查看相关材料上的来源和许可说明。如重复使用许可不明确，请先联系基金会。不得以暗示未获约定的认可或合作的方式使用基金会的标识或名称。" },
      { kind: "heading", id: "akurasi", text: "信息与更正" },
      { kind: "paragraph", text: "项目及出版物信息可能发生变化。请核实来源的日期与背景，并在采取行动前通过官方渠道确认重要信息。如发现错误，请向基金会说明需核查的页面和部分。" },
      { kind: "paragraph", text: "本模型稿中以示例标注的数字、账户、二维码图片或材料并非付款指引。请勿依据示例信息进行转账。" },
      { kind: "heading", id: "dukungan", text: "捐赠、志愿服务与合作" },
      { kind: "paragraph", text: "支持计划、志愿者参与或合作事宜须直接与基金会确认。项目的可用性、是否接受支持、资金用途及相关要求，以适用的官方说明或协议为准，而非对网站展示内容的推测。" },
      { kind: "heading", id: "tautan", text: "指向其他服务的链接" },
      { kind: "paragraph", text: "指向社交媒体、地图、电子邮件或其他服务的链接会将您带至第三方服务。请查看这些服务的条款和隐私政策。存在链接并不意味着该服务的全部内容或做法均由基金会控制。" },
      { kind: "heading", id: "privasi", text: "隐私与沟通" },
      { kind: "paragraph", text: "请阅读《隐私政策》草案，了解本版本网站联系表单的行为以及仍有待确认的数据管理信息。如对网站使用或材料许可有疑问，请联系 admin@nuranidunia.or.id。" },
      { kind: "heading", id: "pembaruan", text: "条款审阅" },
      { kind: "paragraph", text: "本草稿尚无生效日期。基金会须批准内容、确定变更通知方式，并在发布正式版本前审阅责任条款、适用法律和争议解决方式。本草稿不限制法律赋予访客的权利。" },
    ],
    rail: {
      title: "关于本草稿",
      facts: [
        { term: "状态", detail: "尚未批准" },
        { term: "生效日期", detail: "尚未确定" },
      ],
      note: "用于审阅内容和版式的示例文本，并非正式政策或法律建议。",
      links: {
        contact: "联系基金会",
        email: "发送电子邮件",
        privacy: "阅读隐私政策",
        terms: "阅读使用条款",
      },
    },
  },
};
