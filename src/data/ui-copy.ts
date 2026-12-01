import type { Language, Project, ProjectContext, ProjectDiscipline } from "./projects";

export const uiCopy = {
  pt: {
    nav: {
      institutional: "Institucional",
      personal: "Pessoal",
      about: "Trajetória",
      photos: "Fotografia",
      contact: "Contato",
      menu: "Menu principal",
      open: "Abrir menu",
      close: "Fechar menu",
    },
    hero: {
      title: "Imagens que carregam o ritmo da ideia.",
      description: "Sou estudante de Publicidade e Propaganda e trabalho com direção de arte, motion, edição e design. Tenho experiência em comunicação institucional e desenvolvimento de produtos digitais.",
      availability: "Brasília, DF. Disponível para projetos remotos ou presenciais.",
      contactCta: "Vamos conversar",
      downloadCv: "Baixar currículo (PDF)",
      photoAlt: "Retrato de Enzo Guerreiro",
      doorsLabel: "Projetos",
      institutional: {
        title: "Institucionais",
        description: "Vídeos, carrosséis e peças para a DF-Previcom.",
      },
      personal: {
        title: "Pessoais",
        description: "Experimentos autorais de edição, motion e som.",
      },
    },
    reel: {
      view: "Ver projeto",
      timeline: "Linha do tempo dos projetos",
      goTo: "Ir para",
    },
    institutional: {
      title: "Projetos institucionais",
      description: "Trabalhos do estágio de comunicação na DF-Previcom, a previdência complementar dos servidores públicos do Distrito Federal. O foco é clareza, design limpo e engajamento.",
      videoTitle: "Vídeo",
      open: "Ver projeto",
    },
    personal: {
      title: "Projetos pessoais",
      description: "Sem briefing: um espaço de experimentação com recortes da cultura pop para testar edição, color grading e sound design.",
      open: "Ver projeto",
    },
    design: {
      title: "Design",
      description: "Carrosséis e peças estáticas pensados para a experiência real do feed.",
      carouselLabel: "Carrossel editorial",
      slideUnit: "lâminas",
      staticTitle: "Peças estáticas, presença imediata.",
      open: "Abrir case",
    },
    about: {
      title: "Trajetória",
      skillsLabel: "Habilidades",
      educationLabel: "Formação Acadêmica",
      experienceLabel: "Experiência Profissional",
      experiences: [
        {
          period: "2026 — Presente",
          role: "Fundador",
          company: "Alpha Investimentos",
          description: "Desenvolvimento de ponta a ponta de produto digital fintech. Visão de negócios, ideação, branding, UX e aplicação prática de IA generativa em processos operacionais.",
        },
        {
          period: "2025 — Presente",
          role: "Estagiário de Comunicação",
          company: "DF-PREVICOM",
          description: "Planejamento mensal e anual, gestão de e-mail marketing, produção audiovisual para redes e suporte na captação de eventos corporativos.",
        },
        {
          period: "2024 — 2025",
          role: "Estagiário de Comunicação",
          company: "Infraero Aeroportos",
          description: "Gravação e edição de vídeos de endomarketing, videoaulas para universidade corporativa e criação de artes para comunicação interna.",
        },
        {
          period: "2023 — 2025",
          role: "Professor de Inglês",
          company: "Wizard by Pearson",
          description: "Planejamento e ministração de aulas de inglês presenciais e online.",
        },
      ],
      education: [
        {
          institution: "IDP",
          course: "Publicidade e Propaganda",
          status: "Cursando 6º semestre (Matutino)",
        },
        {
          institution: "UnB",
          course: "Estatística",
          status: "Cursado de 2021 a 2023",
        },
      ],
      skills: [
        {
          category: "Design & Audiovisual",
          items: "Photoshop, Illustrator, Premiere Pro, After Effects, Figma",
        },
        {
          category: "Inovação & Produtividade",
          items: "Aplicação prática de IA Generativa (ChatGPT, Claude) em fluxos de trabalho",
        },
        {
          category: "Marketing Estratégico",
          items: "RD Station, CRM, Pacote Office, Trello",
        },
        {
          category: "Idiomas",
          items: "Inglês Avançado/Fluente (C2), Português (Nativo)",
        },
      ],
    },
    contact: {
      label: "Contato",
      title: "Tem uma história que precisa ganhar movimento?",
      cta: "Vamos conversar",
      rights: "Todos os direitos reservados.",
    },
    photos: {
      title: "Fotografia",
      teaserTitle: "Também sou fotógrafo",
      teaserBody: "Coleções, marcas, retratos e celebrações.",
      teaserCta: "Veja meu portfólio de fotografia",
      scroll: "Role para abrir",
      count: "fotos",
      of: "de",
      and: "e",
      open: "Ver as fotos",
      openSequence: "Ver em sequência",
      enlarge: "Ampliar",
      photo: "Foto",
      index: "Captações",
      steps: "Fotos da sequência",
      loose: "Avulsas",
      backToSite: "Confira mais sobre o meu perfil",
      allPhotos: "Todas as captações",
      next: "Próxima captação",
      contact: "Vamos conversar",
      view: "Modo de ver",
      sequence: "Sequência",
      contactSheet: "Contato",
      close: "Fechar foto",
      previousPhoto: "Foto anterior",
      nextPhoto: "Próxima foto",
      zoomIn: "Ver em alta definição",
      zoomOut: "Sair da alta definição",
      zoomLoading: "Carregando em alta qualidade…",
      zoomReady: "Arraste para ver os detalhes",
      zoomHintClick: "Clique na foto e espere alguns segundos para carregar em alta qualidade",
      zoomHintTouch: "Toque na foto e espere alguns segundos para carregar em alta qualidade",
    },
    case: {
      back: "Voltar aos trabalhos",
      project: "Projeto",
      role: "Atuação",
      tools: "Ferramentas",
      fullVideo: "Reprodução completa do projeto",
      previous: "Anterior",
      next: "Próximo",
      unavailable: "A prévia não pôde ser carregada.",
      loadingVideo: "Carregando informações do vídeo…",
      videoError: "Não foi possível carregar o vídeo.",
      retry: "Tentar novamente",
      slide: "Slide",
      of: "de",
      previousSlide: "Slide anterior",
      nextSlide: "Próximo slide",
    },
  },
  en: {
    nav: {
      institutional: "Institutional",
      personal: "Personal",
      about: "Experience",
      photos: "Photography",
      contact: "Contact",
      menu: "Main menu",
      open: "Open menu",
      close: "Close menu",
    },
    hero: {
      title: "Images that carry the rhythm of an idea.",
      description: "I study Advertising and work with art direction, motion, editing and design. My experience covers institutional communications and digital product development.",
      availability: "Brasília, Brazil. Available for remote and on-site projects.",
      contactCta: "Let’s talk",
      downloadCv: "Download resume (PDF)",
      photoAlt: "Portrait of Enzo Guerreiro",
      doorsLabel: "Projects",
      institutional: {
        title: "Institutional",
        description: "Videos, carousels and artwork for DF-Previcom.",
      },
      personal: {
        title: "Personal",
        description: "Self-initiated studies in editing, motion and sound.",
      },
    },
    reel: {
      view: "View project",
      timeline: "Project timeline",
      goTo: "Go to",
    },
    institutional: {
      title: "Institutional work",
      description: "Work from my communications internship at DF-Previcom, the supplementary pension fund for public servants of Brazil’s Federal District. The focus is clarity, clean design and engagement.",
      videoTitle: "Video",
      open: "View project",
    },
    personal: {
      title: "Personal work",
      description: "No brief: a space to experiment with pop culture footage and push editing, color grading and sound design.",
      open: "View project",
    },
    design: {
      title: "Design",
      description: "Carousels and static pieces designed for the real feed experience.",
      carouselLabel: "Editorial carousel",
      slideUnit: "slides",
      staticTitle: "Static work, immediate presence.",
      open: "Open case",
    },
    about: {
      title: "Experience",
      skillsLabel: "Skills",
      educationLabel: "Academic Background",
      experienceLabel: "Professional Experience",
      experiences: [
        {
          period: "2026 — Present",
          role: "Founder",
          company: "Alpha Investimentos",
          description: "End-to-end development of a fintech digital product. Business vision, ideation, branding, visual identity, UX design and practical AI workflow automation.",
        },
        {
          period: "2025 — Present",
          role: "Communications Intern",
          company: "DF-PREVICOM",
          description: "Communication planning, email marketing, audiovisual social media content and corporate event support.",
        },
        {
          period: "2024 — 2025",
          role: "Communications Intern",
          company: "Infraero Aeroportos",
          description: "Filming and editing internal marketing videos, corporate e-learning and internal communication visual assets.",
        },
        {
          period: "2023 — 2025",
          role: "English Teacher",
          company: "Wizard by Pearson",
          description: "Planning and teaching in-person and online English classes.",
        },
      ],
      education: [
        {
          institution: "IDP",
          course: "Advertising and Marketing",
          status: "6th semester (Morning)",
        },
        {
          institution: "UnB",
          course: "Statistics",
          status: "Attended 2021 to 2023",
        },
      ],
      skills: [
        {
          category: "Design & Audiovisual",
          items: "Photoshop, Illustrator, Premiere Pro, After Effects, Figma",
        },
        {
          category: "Innovation & Productivity",
          items: "Practical use of Generative AI (ChatGPT, Claude) in creative workflows",
        },
        {
          category: "Strategic Marketing",
          items: "RD Station, CRM, Office Suite, Trello",
        },
        {
          category: "Languages",
          items: "Fluent English (C2), Native Portuguese",
        },
      ],
    },
    contact: {
      label: "Contact",
      title: "Have a story that needs to move?",
      cta: "Let’s talk",
      rights: "All rights reserved.",
    },
    photos: {
      title: "Photography",
      teaserTitle: "I’m also a photographer",
      teaserBody: "Collections, brands, portraits and celebrations.",
      teaserCta: "See my photography portfolio",
      scroll: "Scroll to open",
      count: "photos",
      of: "of",
      and: "and",
      open: "View the photos",
      openSequence: "View as sequence",
      enlarge: "Enlarge",
      photo: "Photo",
      index: "Shoots",
      steps: "Photos in the sequence",
      loose: "Singles",
      backToSite: "See more about my profile",
      allPhotos: "All shoots",
      next: "Next shoot",
      contact: "Let’s talk",
      view: "View mode",
      sequence: "Sequence",
      contactSheet: "Contact sheet",
      close: "Close photo",
      previousPhoto: "Previous photo",
      nextPhoto: "Next photo",
      zoomIn: "View in high definition",
      zoomOut: "Leave high definition",
      zoomLoading: "Loading high quality…",
      zoomReady: "Drag to see the details",
      zoomHintClick: "Click the photo and wait a few seconds to load it in high quality",
      zoomHintTouch: "Tap the photo and wait a few seconds to load it in high quality",
    },
    case: {
      back: "Back to work",
      project: "Project",
      role: "Role",
      tools: "Tools",
      fullVideo: "Full project playback",
      previous: "Previous",
      next: "Next",
      unavailable: "The preview could not be loaded.",
      loadingVideo: "Loading video information…",
      videoError: "The video could not be loaded.",
      retry: "Try again",
      slide: "Slide",
      of: "of",
      previousSlide: "Previous slide",
      nextSlide: "Next slide",
    },
  },
} satisfies Record<Language, object>;

export const disciplineLabels: Record<Language, Record<ProjectDiscipline, string>> = {
  pt: {
    motion: "Motion",
    design: "Design",
  },
  en: {
    motion: "Motion",
    design: "Design",
  },
};

export const contextLabels: Record<Language, Record<ProjectContext, string>> = {
  pt: { authorial: "autoral", institutional: "institucional" },
  en: { authorial: "original", institutional: "institutional" },
};

const roleLabels: Record<Language, Record<string, string>> = {
  pt: {},
  en: {
    "Direção de arte": "Art direction",
    "Edição": "Editing",
    "Animação 2D": "2D animation",
    "Composição": "Compositing",
    "Captação": "Filming",
    "Tratamento de imagem": "Image retouching",
    "Design editorial": "Editorial design",
    "Diagramação": "Layout design",
  },
};

export function localizeRole(language: Language, role: string) {
  return roleLabels[language][role] ?? role;
}

export function getProjectLabel(language: Language, project: Pick<Project, "discipline" | "context">) {
  return `${disciplineLabels[language][project.discipline]} ${contextLabels[language][project.context]}`;
}
