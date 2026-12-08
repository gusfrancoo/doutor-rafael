/**
 * Conteúdo provisório para revisão da composição.
 * Substitua os textos e confirme os dados profissionais antes da publicação.
 */
export const site = {
  name: "Dr. Rafael Guimarães",
  role: "Médico",
  title: "Dr. Rafael Guimarães | Apresentação profissional",
  description:
    "Conheça a apresentação, a trajetória e as informações de atendimento de Dr. Rafael Guimarães.",
  registration: "",
  photos: {
    presentation: {
      src: "/images/dr-rafael-guimaraes-apresentacao",
      alt: "Dr. Rafael Guimarães de jaleco e estetoscópio.",
      width: 800,
      height: 1200,
    },
    about: {
      src: "/images/dr-rafael-guimaraes-sobre",
      alt: "Dr. Rafael Guimarães sorrindo, sentado e usando terno azul.",
      width: 800,
      height: 1200,
    },
  },
  contact: {
    // Destinos ilustrativos para a prévia. Trocar pelos canais oficiais antes de publicar.
    // WhatsApp: código do país + DDD + número, somente dígitos.
    whatsappNumber: "5500000000000",
    whatsappMessage:
      "Olá! Gostaria de informações sobre o agendamento de uma consulta com o Dr. Rafael Guimarães.",
    socialLinks: [
      { label: "Instagram", href: "https://www.instagram.com/" },
      { label: "LinkedIn", href: "https://www.linkedin.com/" },
    ],
  },
  navigation: [
    { label: "Sobre o médico", href: "#sobre" },
    { label: "Atendimento", href: "#atendimento" },
    { label: "Dúvidas", href: "#duvidas" },
  ],
  hero: {
    eyebrow: "Saúde, escuta e cuidado",
    title: "Um olhar atento.\nUm cuidado seu.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent vitae justo ac sapien dignissim, com espaço para a sua história.",
  },
  about: {
    title: "Antes de tudo,\numa conversa.",
    paragraphs: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus euismod, sapien sed dignissim consequat, neque justo tincidunt neque, vitae volutpat lorem purus vel erat.",
      "Aliquam erat volutpat. Praesent at felis vitae erat posuere consequat. Integer vitae justo sed sapien pellentesque dignissim, a cada etapa do cuidado.",
    ],
    credentials: [
      { label: "Formação", value: "Lorem ipsum dolor sit amet." },
      { label: "Trajetória", value: "Lorem ipsum dolor sit amet." },
    ],
  },
  careAreas: [
    {
      title: "Sua saúde, por inteiro",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque vitae justo ac sapien dignissim.",
    },
    {
      title: "Rotina e bem-estar",
      description:
        "Praesent at felis vitae erat posuere consequat. Aliquam erat volutpat, sed tempus lorem.",
    },
    {
      title: "Cuidado ao longo do tempo",
      description:
        "Integer vitae justo sed sapien pellentesque dignissim. Vivamus euismod, sapien sed consequat.",
    },
  ],
  steps: [
    {
      title: "Conhecer sua história",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus sed justo at sapien dignissim.",
    },
    {
      title: "Entender o seu momento",
      description:
        "Praesent vitae erat posuere consequat. Aliquam erat volutpat, sed tempus lorem ipsum.",
    },
    {
      title: "Construir os próximos passos",
      description:
        "Integer vitae justo sed sapien pellentesque. Donec consequat, lorem a dignissim posuere.",
    },
  ],
  appointment: [
    { label: "Modalidade", value: "Lorem ipsum dolor sit amet." },
    { label: "Local de atendimento", value: "Lorem ipsum dolor sit amet." },
    { label: "Disponibilidade", value: "Lorem ipsum dolor sit amet." },
  ],
  questions: [
    "Como funciona a primeira consulta?",
    "Onde serão realizados os atendimentos?",
    "Como posso consultar a disponibilidade?",
    "Preciso levar exames anteriores?",
    "Como funciona o acompanhamento?",
  ].map((question) => ({
    question,
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent vitae justo ac sapien dignissim.",
  })),
} as const;

export const whatsappUrl = `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(site.contact.whatsappMessage)}`;

export const socialLinks = [
  ...site.contact.socialLinks,
  { label: "WhatsApp", href: whatsappUrl },
];
