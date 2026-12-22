export type Language = "pt" | "en";
export type ProjectDiscipline = "motion" | "design" | "product";
export type ProjectContext = "institutional" | "authorial";
export type HomeSection = "motion-featured" | "design-showcase";

export interface ProjectCopy {
  title: string;
  shortTitle: string;
  summary: string;
  description: readonly string[];
}

export interface ImageAsset {
  src: string;
  alt: Record<Language, string>;
  size?: { width: number; height: number };
}

export interface VideoPreviewWindow {
  start: number;
  duration: number;
}

export type ProjectMedia =
  /** "bleed": edge to edge. "screen": a screenshot over a plain background. Default: a 4:5 artwork. */
  | { kind: "image"; layout?: "bleed" | "screen"; background?: string; image: ImageAsset }
  /** "photos": pictures of printed pieces, each one with its own size. */
  | { kind: "gallery"; layout?: "photos"; images: readonly ImageAsset[] }
  | {
      kind: "video";
      sourceUrl: string;
      orientation: "landscape" | "portrait";
      aspectRatio: { width: number; height: number };
      preview: VideoPreviewWindow;
      posterAt?: number;
    };

export type CaseBlock =
  | {
      kind: "images";
      layout?: "circles";
      /** How a row behaves on phones. Default: more than two images stack. */
      phone?: "scroll";
      size?: "small";
      caption?: Record<Language, string>;
      images: readonly ImageAsset[];
    }
  | { kind: "colors"; groups: readonly { label: Record<Language, string>; colors: readonly string[] }[] };

export interface CaseSection {
  title: Record<Language, string>;
  body: Record<Language, readonly string[]>;
  blocks?: readonly CaseBlock[];
  link?: { slug: string; label: Record<Language, string> };
}

export interface Project {
  id: string;
  slug: string;
  discipline: ProjectDiscipline;
  context: ProjectContext;
  year: string;
  homePlacement?: { section: HomeSection; order: number };
  grade?: string;
  highlight?: Record<Language, string>;
  roles: readonly string[];
  tools: readonly string[];
  copy: Record<Language, ProjectCopy>;
  media: ProjectMedia;
  sections?: readonly CaseSection[];
}

export type VideoProject = Project & { media: Extract<ProjectMedia, { kind: "video" }> };

const image =(src: string, pt: string, en: string): ImageAsset => ({
  src,
  alt: { pt, en },
});

const sized = (src: string, size: NonNullable<ImageAsset["size"]>, pt: string, en: string): ImageAsset => ({
  ...image(src, pt, en),
  size,
});

const photo = (name: string, width: number, height: number, pt: string, en: string): ImageAsset => ({
  ...image(`/images/impressos/${name}.webp`, pt, en),
  size: { width, height },
});

type Paragraphs = Record<Language, readonly string[]>;

/** Social media pieces share one structure: where the topic came from, the design decisions, the copy. */
const designCase = ({ brief, decisions, copy }: { brief: Paragraphs; decisions: Paragraphs; copy: Paragraphs }): CaseSection[] => [
  { title: { pt: "Pauta", en: "Brief" }, body: brief },
  { title: { pt: "Decisões", en: "Decisions" }, body: decisions },
  { title: { pt: "Texto", en: "Copy" }, body: copy },
];

export const projects: readonly Project[] = [
  {
    id: "id1",
    grade: "#82B2BD",
    slug: "nova-identidade-df-previcom",
    discipline: "design",
    context: "institutional",
    year: "2026",
    roles: ["Identidade visual", "Direção de arte", "Estratégia de conteúdo"],
    tools: ["Photoshop", "Canva", "Adobe Color"],
    copy: {
      pt: {
        title: "Nova identidade visual da DF-Previcom",
        shortTitle: "Nova identidade da DF-Previcom",
        summary: "Atualização da marca em 2026: cores, versão digital do logotipo, tipografia e redes sociais.",
        description: [
          "Propus a atualização da identidade da DF-Previcom e registrei tudo em uma proposta e no manual de marca, aprovados pela instituição.",
          "O símbolo e o logotipo já existiam e foram mantidos. Mudei o que fica em volta deles: a paleta, a versão para telas, as fontes dos posts e a organização do Instagram.",
        ],
      },
      en: {
        title: "DF-Previcom’s new visual identity",
        shortTitle: "DF-Previcom’s new identity",
        summary: "A 2026 brand update: colors, digital version of the logo, typography and social media.",
        description: [
          "I proposed the update of DF-Previcom’s identity and documented it in a proposal and in the brand manual, both approved by the institution.",
          "The symbol and the logo already existed and were kept. I changed what surrounds them: the palette, the version for screens, the typefaces used in posts and how Instagram is organized.",
        ],
      },
    },
    media: {
      kind: "image",
      layout: "bleed",
      image: sized("/images/identidade/marca-gradiente.webp", { width: 2504, height: 1040 }, "Logotipo branco da DF-Previcom sobre o gradiente azul da nova identidade", "White DF-Previcom logo on the blue gradient of the new identity"),
    },
    sections: [
      {
        title: { pt: "Versão digital", en: "Digital version" },
        body: {
          pt: ["Nas telas, o logotipo ganhou um gradiente de 45°, de #1F738B a #1F528C, sem mudar o desenho. A versão chapada continua no manual."],
          en: ["On screens, the logo gained a 45° gradient, from #1F738B to #1F528C, with no change to the drawing. The flat version is still in the manual."],
        },
        blocks: [
          { kind: "images", caption: { pt: "Versão chapada e versão digital.", en: "Flat version and digital version." }, images: [
            sized("/images/identidade/logo-anterior.webp", { width: 1600, height: 760 }, "Logotipo da DF-Previcom em azul chapado", "DF-Previcom logo in flat blue"),
            sized("/images/identidade/logo-digital.webp", { width: 1600, height: 760 }, "Logotipo da DF-Previcom em gradiente azul", "DF-Previcom logo in a blue gradient"),
          ] },
        ],
      },
      {
        title: { pt: "Cores", en: "Colors" },
        body: {
          pt: ["Coloquei a paleta antiga na roda cromática. A principal quase formava uma linha e os tons secundários se repetiam.", "Mantive os azuis. Em cada grupo secundário, tirei e troquei tons até sobrar contraste: cores próximas ao azul e ao verde de um lado, cores quentes para chamadas, prazos e fundos do outro.", "O critério para texto e fundo foi o nível AA da WCAG 2.1."],
          en: ["I placed the old palette on the color wheel. The main one almost formed a line and the secondary tones repeated each other.", "I kept the blues. In each secondary group, I removed and replaced tones until there was contrast: colors close to blue and green on one side, warm colors for calls to action, deadlines and backgrounds on the other.", "The criterion for text and background was WCAG 2.1 level AA."],
        },
        blocks: [
          { kind: "colors", groups: [
            { label: { pt: "Azuis", en: "Blues" }, colors: ["#1F738B", "#3A3535", "#2FA2B5", "#82B2BD", "#CBD6DA"] },
            { label: { pt: "Análogas", en: "Analogous" }, colors: ["#5426A6", "#1F528C", "#008956", "#A7E27D"] },
            { label: { pt: "Complementares", en: "Complementary" }, colors: ["#D4761A", "#FFE5DA", "#FFA68F", "#D8432C"] },
          ] },
        ],
      },
      {
        title: { pt: "Tipografia", en: "Typography" },
        body: {
          pt: ["Defini o papel de cada fonte nos posts: uma com serifa nos títulos, para dar elegância e peso institucional, e uma arredondada em números e textos curtos, para o assunto parecer menos pesado.", "Algumas fontes que sugeri foram recusadas. Ficaram Freight, nos títulos, e Sofia Soft, nos números. A escolha final não foi só minha; o motivo de cada uma, sim."],
          en: ["I defined the role of each typeface in the posts: a serif for titles, to bring elegance and institutional weight, and a rounded one for numbers and short texts, so the subject feels lighter.", "Some typefaces I suggested were turned down. Freight stayed for titles and Sofia Soft for numbers. The final choice was not mine alone; the reasoning behind each one was."],
        },
        blocks: [
          { kind: "images", caption: { pt: "Freight no título da capa. Sofia Soft no número do post.", en: "Freight in the cover title. Sofia Soft in the post’s number." }, images: [
            sized("/images/identidade/capa-quem-somos.webp", { width: 1416, height: 794 }, "Capa com o título Quem é a DF-PREVICOM? em fonte com serifa", "Cover with the title Quem é a DF-PREVICOM? set in a serif typeface"),
            sized("/images/identidade/post-irpf.webp", { width: 706, height: 880 }, "Post com o número 12% em fonte arredondada", "Post with the number 12% in a rounded typeface"),
          ] },
        ],
      },
      {
        title: { pt: "Três tipos de post", en: "Three kinds of post" },
        body: {
          pt: ["Informativo: cores lisas, ilustração e pouco texto, para planejamento financeiro, imposto de renda e conselhos.", "Conversão: gradientes, linhas e números grandes, para contribuições facultativas e mudança de alíquota.", "Cuidado: fotos de pessoas em molduras arredondadas, para a cobertura por invalidez e morte, que é um tema pesado."],
          en: ["Informative: flat colors, illustration and little text, for financial planning, income tax and the councils.", "Conversion: gradients, lines and large numbers, for voluntary contributions and rate changes.", "Care: photos of people in rounded frames, for disability and death coverage, which is a heavy subject."],
        },
        blocks: [
          { kind: "images", phone: "scroll", caption: { pt: "Simulações feitas para a proposta. As curtidas são do modelo de celular.", en: "Mockups made for the proposal. The likes belong to the phone template." }, images: [
            sized("/images/identidade/pilar-1.webp", { width: 900, height: 1688 }, "Post informativo sobre planejamento financeiro em um celular", "Informative post about financial planning on a phone"),
            sized("/images/identidade/pilar-2.webp", { width: 900, height: 1688 }, "Post de conversão sobre imposto de renda em um celular", "Conversion post about income tax on a phone"),
            sized("/images/identidade/pilar-3.webp", { width: 900, height: 1688 }, "Post de cuidado sobre cobertura adicional de risco em um celular", "Care post about additional risk coverage on a phone"),
          ] },
        ],
      },
      {
        title: { pt: "Redes sociais", en: "Social media" },
        body: {
          pt: ["Comparei o Instagram da DF-Previcom com o de três fundações. O perfil tinha quatro destaques desatualizados. Propus sete fixos, cada um com uma função, e desenhei as capas.", "A foto de perfil e as capas do YouTube, do LinkedIn e do Facebook seguem o mesmo gradiente, com a Catedral de Brasília ao fundo."],
          en: ["I compared DF-Previcom’s Instagram with those of three other funds. The profile had four outdated highlights. I proposed seven fixed ones, each with a purpose, and designed the covers.", "The profile picture and the YouTube, LinkedIn and Facebook covers share the same gradient, with Brasília’s Cathedral in the background."],
        },
        blocks: [
          { kind: "images", size: "small", caption: { pt: "Antes: Reuniões, 6 Anos, Palestras e Sobre nós.", en: "Before: meetings, 6 years, talks and about us." }, images: [
            sized("/images/identidade/destaques-antes.webp", { width: 1263, height: 327 }, "Quatro destaques antigos do Instagram da DF-Previcom", "Four old highlights on DF-Previcom’s Instagram"),
          ] },
          { kind: "images", layout: "circles", caption: { pt: "Depois: Quem Somos, Atendimento, Cobertura Adicional, Vamos Juntos, Investimentos, Conselhos e Eventos.", en: "After: about us, support, additional coverage, together, investments, councils and events." }, images: [
            sized("/images/identidade/destaque-1.webp", { width: 480, height: 480 }, "Capa do destaque Quem Somos", "Cover of the About us highlight"),
            sized("/images/identidade/destaque-2.webp", { width: 480, height: 480 }, "Capa do destaque Atendimento", "Cover of the Support highlight"),
            sized("/images/identidade/destaque-3.webp", { width: 480, height: 480 }, "Capa do destaque Cobertura Adicional", "Cover of the Additional coverage highlight"),
            sized("/images/identidade/destaque-4.webp", { width: 480, height: 480 }, "Capa do destaque Vamos Juntos", "Cover of the Together highlight"),
            sized("/images/identidade/destaque-5.webp", { width: 480, height: 480 }, "Capa do destaque Investimentos", "Cover of the Investments highlight"),
            sized("/images/identidade/destaque-6.webp", { width: 480, height: 480 }, "Capa do destaque Conselhos", "Cover of the Councils highlight"),
            sized("/images/identidade/destaque-7.webp", { width: 480, height: 480 }, "Capa do destaque Eventos", "Cover of the Events highlight"),
          ] },
          { kind: "images", images: [
            sized("/images/identidade/avatar.webp", { width: 700, height: 700 }, "Foto de perfil com o símbolo em gradiente", "Profile picture with the gradient symbol"),
            sized("/images/identidade/capa-youtube.webp", { width: 1600, height: 900 }, "Capa do YouTube com a Catedral de Brasília em marca-d’água", "YouTube cover with Brasília’s Cathedral as a watermark"),
          ] },
          { kind: "images", images: [
            sized("/images/identidade/capa-linkedin-empresa.webp", { width: 1512, height: 256 }, "Capa da página da DF-Previcom no LinkedIn", "Cover of DF-Previcom’s LinkedIn page"),
            sized("/images/identidade/capa-facebook.webp", { width: 820, height: 312 }, "Capa do Facebook da DF-Previcom", "DF-Previcom’s Facebook cover"),
          ] },
        ],
      },
      {
        title: { pt: "Aplicações", en: "Applications" },
        body: {
          pt: ["Modelo do Panorama de Investimentos, publicado todo mês, e capa e verso dos relatórios."],
          en: ["Template for the monthly Investment Overview, and front and back covers for reports."],
        },
        blocks: [
          { kind: "images", images: [
            sized("/images/identidade/panorama.webp", { width: 1080, height: 1350 }, "Capa do Panorama de Investimentos de setembro de 2026", "Cover of the September 2026 Investment Overview"),
            sized("/images/identidade/relatorio.webp", { width: 1860, height: 1200 }, "Capa e verso do Manual de Governança de Investimentos", "Front and back covers of the Investment Governance Manual"),
          ] },
        ],
        link: { slug: "impressos-e-brindes-df-previcom", label: { pt: "Ver impressos e brindes", en: "See print and merchandise" } },
      },
    ],
  },
  {
    id: "val1",
    grade: "#B8DFAC",
    slug: "valia-investimentos",
    discipline: "product",
    context: "authorial",
    year: "2026",
    roles: ["Produto", "Marca", "UX e interface"],
    tools: ["Claude", "ChatGPT", "React", "Django"],
    copy: {
      pt: {
        title: "Valia Investimentos",
        shortTitle: "Valia Investimentos",
        summary: "App que junta carteira da B3, rentabilidade, proventos e imposto de renda.",
        description: [
          "A Valia reúne posições, aportes, proventos, renda fixa, imposto de renda e análises de quem investe na bolsa brasileira. Os dados entram pelo extrato da B3 ou à mão.",
          "É um projeto pessoal. Cuido do produto, da marca e da interface. O código é escrito com IA, sob a minha direção, em React e Django.",
          "O app está em preparação para um beta público.",
        ],
      },
      en: {
        title: "Valia Investimentos",
        shortTitle: "Valia Investimentos",
        summary: "An app that brings together a Brazilian stock portfolio, returns, dividends and income tax.",
        description: [
          "Valia gathers positions, contributions, dividends, fixed income, income tax and analysis for people who invest in the Brazilian stock exchange (B3). Data comes in from the B3 statement or by hand.",
          "It is a personal project. I handle product, brand and interface. The code is written with AI, under my direction, in React and Django.",
          "The app is being prepared for a public beta.",
        ],
      },
    },
    media: {
      kind: "image",
      layout: "screen",
      background: "#E6EAE4",
      image: sized("/images/valia/inicio.webp", { width: 2400, height: 1500 }, "Tela inicial da Valia com patrimônio, rentabilidade e aportes, em dados fictícios", "Valia home screen with net worth, returns and contributions, in fictional data"),
    },
    sections: [
      {
        title: { pt: "Nome e marca", en: "Name and brand" },
        body: {
          pt: ["O app começou como Alpha. Depois foi Clareia, com um farol como imagem. Hoje é Valia, que fala de valor.", "O símbolo é um V feito de um traço reto e uma folha, para juntar valor e crescimento. O visual usa verdes e creme e evita a estética de aposta comum em apps de investimento."],
          en: ["The app started as Alpha. Then it was Clareia, with a lighthouse as its image. Today it is Valia, from the Portuguese word for value.", "The symbol is a V made of a straight stroke and a leaf, joining value and growth. The look uses greens and cream and avoids the betting aesthetic common in investment apps."],
        },
        blocks: [
          { kind: "images", caption: { pt: "Página de apresentação, com valores de exemplo.", en: "Landing page, with sample values." }, images: [
            sized("/images/valia/landing.webp", { width: 2000, height: 1250 }, "Página de apresentação da Valia", "Valia landing page"),
          ] },
          { kind: "colors", groups: [
            { label: { pt: "Marca", en: "Brand" }, colors: ["#E6EAE4", "#FFFEFA", "#588E64", "#29422F"] },
            { label: { pt: "Ganho, perda e constância", en: "Gain, loss and consistency" }, colors: ["#0D9488", "#F43F5E", "#A78BFA"] },
          ] },
        ],
      },
      {
        title: { pt: "Decisões de produto", en: "Product decisions" },
        body: {
          pt: ["Duas rentabilidades lado a lado. A TIR mostra quanto o dinheiro rendeu de fato. A TWR mede as escolhas, sem o efeito da data dos aportes. Cada uma vem com uma frase de ajuda.", "Só conta como recebido o provento confirmado. Previsão fica separada.", "Os textos descrevem e não recomendam compra ou venda.", "O extrato da B3 é lido só na memória, sem gravar o arquivo. Um modo de privacidade esconde os valores e deixa os percentuais."],
          en: ["Two returns side by side. IRR shows how much the money actually earned. TWR measures the choices, without the effect of contribution dates. Each comes with a line of help.", "Only confirmed dividends count as received. Forecasts stay separate.", "The texts describe and never recommend buying or selling.", "The B3 statement is read in memory only, with no file saved. A privacy mode hides amounts and keeps percentages."],
        },
        blocks: [
          { kind: "images", caption: { pt: "Tela do app com dados fictícios.", en: "App screen with fictional data." }, images: [
            sized("/images/valia/ativos.webp", { width: 2000, height: 1250 }, "Tabela de ativos da Valia", "Valia assets table"),
          ] },
        ],
      },
      {
        title: { pt: "Métricas explicadas", en: "Metrics explained" },
        body: {
          pt: ["Todas as métricas saem de um glossário só: o que é, se maior é melhor ou pior, como ler, fórmula e exemplo. A mesma explicação aparece em qualquer tela em que o número estiver."],
          en: ["Every metric comes from a single glossary: what it is, whether higher is better or worse, how to read it, formula and example. The same explanation appears on any screen that shows the number."],
        },
        blocks: [
          { kind: "images", images: [
            sized("/images/valia/metricas.webp", { width: 2000, height: 1250 }, "Glossário de métricas da Valia", "Valia metrics glossary"),
          ] },
        ],
      },
      {
        title: { pt: "Interface", en: "Interface" },
        body: {
          pt: ["O verde da marca não indica lucro. Ganho é verde-azulado, perda é rosa, e os dois sempre vêm com sinal ou rótulo, para não depender só da cor.", "Há tema claro e escuro, navegação por teclado e uma versão para celular."],
          en: ["The brand green does not mean profit. Gains are teal, losses are pink, and both always carry a sign or label, so nothing depends on color alone.", "There are light and dark themes, keyboard navigation and a mobile version."],
        },
        blocks: [
          { kind: "images", caption: { pt: "Telas do app com dados fictícios.", en: "App screens with fictional data." }, images: [
            sized("/images/valia/inicio-escuro.webp", { width: 2000, height: 1250 }, "Tela inicial da Valia no tema escuro", "Valia home screen in the dark theme"),
            sized("/images/valia/celular.webp", { width: 900, height: 1948 }, "Tela inicial da Valia no celular", "Valia home screen on a phone"),
          ] },
        ],
      },
    ],
  },
  {
    id: "pp1",
    grade: "#F2D61F",
    highlight: { pt: "57 mil visualizações", en: "57,000 views" },
    slug: "spider-verse",
    discipline: "motion",
    context: "authorial",
    year: "2024",
    homePlacement: { section: "motion-featured", order: 1 },
    roles: ["Direção de arte", "Edição", "Sound design"],
    tools: ["After Effects", "Photoshop", "FL Studio", "Magic Bullet Looks"],
    copy: {
      pt: {
        title: "Across the Spider-Verse",
        shortTitle: "Spider-Verse",
        summary: "Edição de “Across the Spider-Verse” com um mashup que produzi no FL Studio.",
        description: [
          "Quis levar para a edição o caos e a sobrecarga sensorial do filme, com cortes rápidos guiados pela música.",
          "O áudio é um mashup de “Metro Spider” e “Cut Me Up” que fiz no FL Studio. Usei masking, rotoscopia e motion tracking, com elementos feitos no Photoshop e letras animadas.",
          "Teve 57 mil visualizações, 9.700 curtidas e quase 1.000 salvamentos.",
        ],
      },
      en: {
        title: "Across the Spider-Verse",
        shortTitle: "Spider-Verse",
        summary: "An “Across the Spider-Verse” edit set to a mashup I made in FL Studio.",
        description: [
          "I wanted the edit to carry the film’s chaos and sensory overload, with fast cuts led by the music.",
          "The audio is a mashup of “Metro Spider” and “Cut Me Up” that I made in FL Studio. I used masking, rotoscoping and motion tracking, with Photoshop elements and animated lyrics.",
          "It got 57,000 views, 9,700 likes and almost 1,000 saves.",
        ],
      },
    },
    media: {
      kind: "video",
      sourceUrl: "https://res.cloudinary.com/amh1rowo/video/upload/q_auto,f_mp4/v1787687139/spiderverse.mp4",
      orientation: "landscape",
      aspectRatio: { width: 16, height: 9 },
      preview: { start: 27, duration: 4 },
    },
  },
  {
    id: "vid1",
    grade: "#6FC2CC",
    slug: "institucional-7-anos",
    discipline: "motion",
    context: "institutional",
    year: "2025",
    homePlacement: { section: "motion-featured", order: 2 },
    roles: ["Motion graphics", "Edição", "Direção de arte"],
    tools: ["After Effects", "Premiere Pro", "Photoshop"],
    copy: {
      pt: {
        title: "Vídeo de 7 anos da DF-Previcom",
        shortTitle: "7 anos da DF-Previcom",
        summary: "A história da DF-Previcom contada em uma linha do tempo animada.",
        description: [
          "O vídeo precisava resumir sete anos de história sem cansar quem assiste.",
          "Em vez de uma sequência de slides, montei uma linha do tempo que a câmera percorre em 3D, com elementos animados em shape layers.",
        ],
      },
      en: {
        title: "DF-Previcom 7-year video",
        shortTitle: "DF-Previcom, 7 years",
        summary: "DF-Previcom’s history told as an animated timeline.",
        description: [
          "The video had to sum up seven years of history without wearing the viewer out.",
          "Instead of a slideshow, I built a timeline that a 3D camera travels through, with elements animated as shape layers.",
        ],
      },
    },
    media: {
      kind: "video",
      sourceUrl: "https://res.cloudinary.com/amh1rowo/video/upload/q_auto,f_mp4/v1787689879/V%C3%ADdeo_Final_-_Max_Bitrate_1_1.mp4",
      orientation: "landscape",
      aspectRatio: { width: 16, height: 9 },
      preview: { start: 29, duration: 6 },
    },
  },
  {
    id: "pp2",
    grade: "#D86CCB",
    slug: "la-la-land",
    discipline: "motion",
    context: "authorial",
    year: "2024",
    homePlacement: { section: "motion-featured", order: 3 },
    roles: ["Edição", "Direção de arte", "Sound design"],
    tools: ["After Effects", "Photoshop", "Magic Bullet Looks"],
    copy: {
      pt: {
        title: "La La Land",
        shortTitle: "La La Land",
        summary: "Edição de “La La Land” com “Sparks”, do Coldplay, sobre arrependimento.",
        description: [
          "A edição fala de arrependimento e parte da música “Sparks”, do Coldplay.",
          "Usei difusão de luz e desfoque para dar um ar de sonho e memória sem descaracterizar a fotografia do filme.",
          "Com motion tracking e masking, as legendas passam por trás e pela frente dos elementos da cena.",
        ],
      },
      en: {
        title: "La La Land",
        shortTitle: "La La Land",
        summary: "A “La La Land” edit about regret, set to Coldplay’s “Sparks”.",
        description: [
          "The edit is about regret and starts from Coldplay’s “Sparks”.",
          "I used light diffusion and blur to make it feel like a dream or a memory without losing the film’s cinematography.",
          "With motion tracking and masking, the captions move behind and in front of things in the scene.",
        ],
      },
    },
    media: {
      kind: "video",
      sourceUrl: "https://res.cloudinary.com/amh1rowo/video/upload/q_auto,f_mp4/v1787687142/la_la_land.mp4",
      orientation: "landscape",
      aspectRatio: { width: 16, height: 9 },
      preview: { start: 31, duration: 6 },
    },
  },
  {
    id: "pp3",
    grade: "#E3C98F",
    highlight: { pt: "14,2 mil visualizações", en: "14,200 views" },
    slug: "naruto-manga-motion",
    discipline: "motion",
    context: "authorial",
    year: "2023",
    roles: ["Motion graphics", "Animação 2D", "Composição"],
    tools: ["Photoshop", "After Effects"],
    copy: {
      pt: {
        title: "Naruto, animação de mangá",
        shortTitle: "Naruto",
        summary: "Quatro quadros do mangá animados com profundidade.",
        description: [
          "Animei quatro quadros estáticos do mangá.",
          "Separei e reconstruí os planos no Photoshop e animei expressões, corpos e cabelos no After Effects.",
          "O parallax vem de câmeras 3D, Null Objects e mudanças de foco.",
          "Teve 14,2 mil visualizações.",
        ],
      },
      en: {
        title: "Naruto, manga animation",
        shortTitle: "Naruto",
        summary: "Four manga panels animated with depth.",
        description: [
          "I animated four static manga panels.",
          "I separated and rebuilt the layers in Photoshop, then animated expressions, bodies and hair in After Effects.",
          "The parallax comes from 3D cameras, null objects and focus changes.",
          "It got 14,200 views.",
        ],
      },
    },
    media: {
      kind: "video",
      sourceUrl: "https://res.cloudinary.com/amh1rowo/video/upload/q_auto,f_mp4/v1787686789/naruto.mp4",
      orientation: "portrait",
      aspectRatio: { width: 9, height: 16 },
      preview: { start: 0, duration: 5 },
    },
  },
  {
    id: "pp4",
    grade: "#E5534B",
    slug: "fight-club",
    discipline: "motion",
    context: "authorial",
    year: "2023",
    roles: ["Edição", "Color grading", "Motion tracking"],
    tools: ["After Effects", "Magic Bullet Looks"],
    copy: {
      pt: {
        title: "Clube da Luta",
        shortTitle: "Fight Club",
        summary: "Edição de “Clube da Luta” com “Creep”, sobre não corresponder às próprias expectativas.",
        description: [
          "A edição trata Tyler Durden como sintoma da cabeça do protagonista, alguém que não consegue ser o que esperava de si.",
          "Difusão, cor e luz deixam tudo meio irreal. No refrão de “Creep”, tracking e glitches quebram a imagem.",
          "Preferi planos longos e tensos a cortes rápidos.",
        ],
      },
      en: {
        title: "Fight Club",
        shortTitle: "Fight Club",
        summary: "A “Fight Club” edit set to “Creep”, about falling short of your own expectations.",
        description: [
          "The edit treats Tyler Durden as a symptom of the protagonist’s mind, someone who can’t be who he expected to be.",
          "Diffusion, color and light make it feel slightly unreal. In the chorus of “Creep”, tracking and glitches break the image.",
          "I chose long, tense shots over fast cuts.",
        ],
      },
    },
    media: {
      kind: "video",
      sourceUrl: "https://res.cloudinary.com/amh1rowo/video/upload/q_auto,f_mp4/v1787687152/creep_fight_club.mp4",
      orientation: "landscape",
      aspectRatio: { width: 16, height: 9 },
      preview: { start: 10, duration: 5 },
    },
  },
  {
    id: "vid2",
    grade: "#A1B8D5",
    slug: "workshop-df-previcom",
    discipline: "motion",
    context: "institutional",
    year: "2025",
    roles: ["Captação", "Edição", "Motion graphics"],
    tools: ["Premiere Pro", "After Effects"],
    copy: {
      pt: {
        title: "1º Workshop DF-Previcom",
        shortTitle: "Workshop DF-Previcom",
        summary: "Cobertura do primeiro workshop da DF-Previcom, da gravação à edição.",
        description: [
          "Vídeo curto para as redes sobre o primeiro workshop da organização.",
          "Gravei no local e fiz a montagem.",
          "Também criei e animei a primeira vinheta de encerramento da marca.",
        ],
      },
      en: {
        title: "1st DF-Previcom Workshop",
        shortTitle: "DF-Previcom Workshop",
        summary: "Coverage of DF-Previcom’s first workshop, from filming to editing.",
        description: [
          "A short social video about the organization’s first workshop.",
          "I filmed on site and edited it.",
          "I also designed and animated the brand’s first closing animation.",
        ],
      },
    },
    media: {
      kind: "video",
      sourceUrl: "https://res.cloudinary.com/amh1rowo/video/upload/q_auto,f_mp4/v1787688159/V%C3%ADdeo_-_Workshop_o_futuro_da_DF-PREVICOM.mp4",
      orientation: "portrait",
      aspectRatio: { width: 9, height: 16 },
      preview: { start: 0, duration: 6 },
    },
  },
  {
    id: "vid3",
    slug: "conselho-deliberativo",
    discipline: "motion",
    context: "institutional",
    year: "2025",
    roles: ["Edição", "Motion graphics", "Google Earth Studio"],
    tools: ["Google Earth Studio", "After Effects", "Premiere Pro"],
    copy: {
      pt: {
        title: "Reunião do Conselho Deliberativo",
        shortTitle: "Conselho Deliberativo",
        summary: "Vídeo sobre uma reunião do conselho, com abertura feita no Google Earth Studio.",
        description: [
          "Não havia imagens de apoio do local da reunião.",
          "Resolvi com o Google Earth Studio: a abertura desce do espaço até a sede e termina em uma órbita parecida com um voo de drone.",
        ],
      },
      en: {
        title: "Deliberative Council meeting",
        shortTitle: "Deliberative Council",
        summary: "A video about a council meeting, with an opening made in Google Earth Studio.",
        description: [
          "There was no supporting footage of the venue.",
          "I solved it with Google Earth Studio: the opening drops from space to the building and ends in an orbit that looks like a drone shot.",
        ],
      },
    },
    media: {
      kind: "video",
      sourceUrl: "https://res.cloudinary.com/amh1rowo/video/upload/q_auto,f_mp4/v1787689778/V%C3%ADdeo_-_CLDF_CD_Itinerante.mp4",
      posterAt: 4,
      orientation: "portrait",
      aspectRatio: { width: 9, height: 16 },
      preview: { start: 0, duration: 5 },
    },
  },
  {
    id: "dc1",
    slug: "post-halloween",
    discipline: "design",
    context: "institutional",
    year: "2025",
    homePlacement: { section: "design-showcase", order: 4 },
    roles: ["Direção de arte", "Design", "Copy"],
    tools: ["Photoshop", "Illustrator"],
    copy: {
      pt: {
        title: "Post de Halloween",
        shortTitle: "Halloween",
        summary: "Post de Halloween sobre o medo de não planejar a aposentadoria.",
        description: ["Post para o Halloween que usa a data para falar de previdência."],
      },
      en: {
        title: "Halloween post",
        shortTitle: "Halloween",
        summary: "A Halloween post about the fear of not planning for retirement.",
        description: ["A Halloween post that uses the date to talk about pensions."],
      },
    },
    media: {
      kind: "image",
      image: image("/images/halloween.png", "Post de Halloween da DF-Previcom: uma enquete de medos com a opção futuro sem reserva financeira marcada", "DF-Previcom Halloween post: a poll of fears with the option future without savings ticked"),
    },
    sections: designCase({
      brief: {
        pt: ["Datas comemorativas entravam no planejamento de comunicação que eu montava. No Halloween, a questão era falar de medo sem fugir do tema da fundação."],
        en: ["Holidays were part of the communication plan I put together. For Halloween, the question was how to talk about fear without leaving the fund’s subject behind."],
      },
      decisions: {
        pt: [
          "A peça imita uma enquete: fantasmas, monstros, sexta-feira 13 e, marcado, futuro sem reserva financeira. O monstro é a falta de planejamento.",
          "Textura cinza, aranha, teias e uma fonte de terror só no título. O resto do texto fica numa fonte simples, para ser lido de primeira.",
          "A opção marcada é a única sublinhada, para o olho cair nela.",
        ],
        en: [
          "The piece mimics a poll: ghosts, monsters, Friday the 13th and, ticked, a future without savings. The monster is the lack of planning.",
          "Gray texture, a spider, webs and a horror typeface only in the title. The rest of the text uses a plain typeface, so it reads at first glance.",
          "The ticked option is the only underlined one, so the eye lands on it.",
        ],
      },
      copy: {
        pt: ["Escrevi o texto. O título pergunta qual é o maior medo de quem lê, e a resposta certa já vem marcada."],
        en: ["I wrote the text. The title asks readers about their biggest fear, and the right answer is already ticked."],
      },
    }),
  },
  {
    id: "dc2",
    slug: "dia-do-servidor-publico",
    discipline: "design",
    context: "institutional",
    year: "2026",
    homePlacement: { section: "design-showcase", order: 5 },
    roles: ["Direção de arte", "Design", "Copy"],
    tools: ["Photoshop"],
    copy: {
      pt: {
        title: "Dia do Servidor Público",
        shortTitle: "Dia do Servidor Público",
        summary: "Post da DF-Previcom para o 28 de outubro.",
        description: ["Post para o Dia do Servidor Público, 28 de outubro, feito no Photoshop em 2026."],
      },
      en: {
        title: "Public Servant Day",
        shortTitle: "Public Servant Day",
        summary: "A DF-Previcom post for October 28.",
        description: ["A post for Brazil’s Public Servant Day, October 28, made in Photoshop in 2026."],
      },
    },
    media: {
      kind: "image",
      image: image("/images/dia-do-servidor-publico.webp", "Peça do Dia do Servidor Público com três servidores ilustrados", "Public Servant Day artwork with three illustrated public servants"),
    },
    sections: designCase({
      brief: {
        pt: ["Datas comemorativas entravam no planejamento de comunicação que eu montava. Esta pesa mais para a DF-Previcom, que é a previdência dos servidores do Distrito Federal."],
        en: ["Holidays were part of the communication plan I put together. This one matters more to DF-Previcom, the pension fund for public servants of the Federal District."],
      },
      decisions: {
        pt: [
          "Os cobogós verdes, atrás da ilustração, são uma marca de Brasília e representam os servidores da cidade.",
          "Os dois gradientes da peça sugerem movimento sem que um brigue com o outro.",
          "Apliquei texturas na composição. A ilustração é do Freepik.",
        ],
        en: [
          "The green cobogós (hollow blocks) behind the illustration are a Brasília landmark and stand for the city’s public servants.",
          "The two gradients in the piece suggest movement without competing with each other.",
          "I applied textures to the composition. The illustration is from Freepik.",
        ],
      },
      copy: {
        pt: ["Escrevi o texto. O selo “Uma homenagem a quem move o DF” diz para quem é a peça."],
        en: ["I wrote the text. The tag “A tribute to those who keep the Federal District moving” says who the piece is for."],
      },
    }),
  },
  {
    id: "dc3",
    slug: "post-dia-das-criancas",
    discipline: "design",
    context: "institutional",
    year: "2025",
    homePlacement: { section: "design-showcase", order: 6 },
    roles: ["Direção de arte", "Design", "Copy"],
    tools: ["Photoshop", "Illustrator"],
    copy: {
      pt: {
        title: "Post de Dia das Crianças",
        shortTitle: "Dia das Crianças",
        summary: "Post de Dia das Crianças sobre educação financeira.",
        description: ["Post para o Dia das Crianças, 12 de outubro, que usa a data para falar de educação financeira."],
      },
      en: {
        title: "Children’s Day post",
        shortTitle: "Children’s Day",
        summary: "A Children’s Day post about financial education.",
        description: ["A post for Brazil’s Children’s Day, October 12, that uses the date to talk about financial education."],
      },
    },
    media: {
      kind: "image",
      image: image("/images/post dia das crianças.png", "Post de Dia das Crianças com uma menina guardando moeda no cofrinho", "Children’s Day post with a girl putting a coin in a piggy bank"),
    },
    sections: designCase({
      brief: {
        pt: ["Datas comemorativas entravam no planejamento de comunicação que eu montava. Em vez de só dar parabéns, a peça puxa a data para a educação financeira, um dos temas da instituição."],
        en: ["Holidays were part of the communication plan I put together. Instead of a plain greeting, the piece pulls the date toward financial education, one of the institution’s themes."],
      },
      decisions: {
        pt: [
          "A foto de uma criança guardando moeda no cofrinho resume o assunto antes de qualquer texto. A foto é de banco de imagens.",
          "O título fica na área clara da foto, e a pergunta vai num balão verde, para ser lida rápido no feed.",
        ],
        en: [
          "A photo of a child putting a coin in a piggy bank sums up the subject before any text. The photo is from a stock library.",
          "The title sits on the light area of the photo, and the question goes in a green balloon, so it reads quickly in the feed.",
        ],
      },
      copy: {
        pt: ["Escrevi o texto. A pergunta “Você sabe como ensinar seus filhos?” fala com os adultos que seguem a DF-Previcom, não com as crianças."],
        en: ["I wrote the text. The question “Do you know how to teach your children?” speaks to the adults who follow DF-Previcom, not to the children."],
      },
    }),
  },
  {
    id: "car1",
    slug: "carrossel-conselho-deliberativo",
    discipline: "design",
    context: "institutional",
    year: "2025",
    homePlacement: { section: "design-showcase", order: 1 },
    roles: ["Direção de arte", "Design editorial", "Diagramação", "Copy"],
    tools: ["Photoshop", "Illustrator"],
    copy: {
      pt: {
        title: "Carrossel sobre o Conselho Deliberativo",
        shortTitle: "O que é o Conselho Deliberativo",
        summary: "Carrossel que explica o que é o Conselho Deliberativo e quem faz parte dele.",
        description: ["Carrossel de cinco lâminas sobre o Conselho Deliberativo da DF-Previcom: o que é, quem faz parte, o que é gestão paritária e o que ele decide."],
      },
      en: {
        title: "Deliberative Council carousel",
        shortTitle: "What the Council is",
        summary: "A carousel explaining what the Deliberative Council is and who sits on it.",
        description: ["A five-slide carousel about DF-Previcom’s Deliberative Council: what it is, who sits on it, what equal representation means and what it decides."],
      },
    },
    sections: designCase({
      brief: {
        pt: ["O tema entrou no planejamento de comunicação que eu montava. O conselho é o órgão máximo da fundação, e metade dele é eleita pelos próprios participantes, mas o assunto costuma vir em linguagem de estatuto."],
        en: ["The topic was part of the communication plan I put together. The council is the fund’s highest body, and half of it is elected by the members themselves, but the subject usually comes in the language of bylaws."],
      },
      decisions: {
        pt: [
          "Uma pergunta por lâmina, no título: o que é, quem faz parte, o que é gestão paritária e quais são as funções.",
          "Os números viram imagem: seis ícones de pessoas para os seis membros e um círculo dividido ao meio para a gestão paritária.",
          "As palavras-chave ficam em verde-claro no meio do texto, para quem só passa o olho.",
          "O fundo é contínuo, com formas que atravessam de uma lâmina para a outra. A ilustração da capa é de banco de imagens.",
        ],
        en: [
          "One question per slide, in the title: what it is, who sits on it, what equal representation means and what it does.",
          "The numbers become images: six people icons for the six members and a circle split in half for equal representation.",
          "Keywords are set in light green within the text, for people who only skim.",
          "The background is continuous, with shapes crossing from one slide to the next. The cover illustration is from a stock library.",
        ],
      },
      copy: {
        pt: ["Escrevi os textos. Troquei termos de estatuto por frases curtas, como “metade eleita diretamente por você e a outra metade indicada pelos patrocinadores”, e a última lâmina diz por que essa estrutura existe."],
        en: ["I wrote the texts. I swapped bylaw terms for short sentences, such as “half elected directly by you and the other half appointed by the sponsors”, and the last slide says why this structure exists."],
      },
    }),
    media: {
      kind: "gallery",
      images: [1, 2, 3, 4, 5].map((number) =>
        image(`/images/O-QUE-É-CD-PROJ_0${number}.png`, `Slide ${number} do carrossel sobre Conselho Deliberativo`, `Slide ${number} of the Deliberative Council carousel`),
      ),
    },
  },
  {
    id: "car2",
    slug: "carrossel-educacao-financeira",
    discipline: "design",
    context: "institutional",
    year: "2025",
    homePlacement: { section: "design-showcase", order: 2 },
    roles: ["Direção de arte", "Design editorial", "Diagramação", "Copy"],
    tools: ["Photoshop", "Illustrator"],
    copy: {
      pt: {
        title: "Carrossel de educação financeira",
        shortTitle: "Educação financeira",
        summary: "Carrossel contínuo, com uma linha que liga uma lâmina à outra.",
        description: ["Carrossel de cinco lâminas sobre planejamento financeiro, desenhado como uma imagem só."],
      },
      en: {
        title: "Financial education carousel",
        shortTitle: "Financial education",
        summary: "A continuous carousel, with a line linking one slide to the next.",
        description: ["A five-slide carousel about financial planning, designed as a single image."],
      },
    },
    sections: designCase({
      brief: {
        pt: ["Educação financeira é um tema fixo do planejamento de comunicação que eu montava. A ideia era mostrar o caminho do planejamento até a previdência, um passo por lâmina."],
        en: ["Financial education is a recurring topic in the communication plan I put together. The idea was to show the path from planning to a pension, one step per slide."],
      },
      decisions: {
        pt: [
          "Como o tema é denso, as cinco lâminas formam uma imagem contínua: a onda azul do topo e a linha da base passam por todas e levam até a chamada final.",
          "A mesma personagem aparece em cada etapa e muda de postura: pensativa no começo, guardando dinheiro no meio e confiante no fim, ao lado do saco de moedas.",
          "As ilustrações são de banco de imagens. A sequência e a composição são minhas.",
        ],
        en: [
          "The topic is dense, so the five slides form one continuous image: the blue wave at the top and the baseline run through all of them and lead to the final call to action.",
          "The same character appears at each step and changes posture: thoughtful at first, saving money in the middle and confident at the end, next to a bag of coins.",
          "The illustrations are from a stock library. The sequence and the composition are mine.",
        ],
      },
      copy: {
        pt: ["Escrevi os textos. Os títulos seguem uma ordem: planejamento, escolhas, pequenas atitudes, tempo e a pergunta final.", "A penúltima lâmina liga o assunto à DF-Previcom: quem poupa no plano ganha a força dos juros compostos e do aporte do GDF."],
        en: ["I wrote the texts. The titles follow an order: planning, choices, small habits, time and the final question.", "The second-to-last slide ties the subject to DF-Previcom: people who save in the plan get the strength of compound interest and of the Federal District government’s matching contribution."],
      },
    }),
    media: {
      kind: "gallery",
      images: [1, 2, 3, 4, 5].map((number) =>
        image(`/images/proj-educacao-financeira_0${number}.png`, `Slide ${number} do carrossel de educação financeira`, `Slide ${number} of the financial education carousel`),
      ),
    },
  },
  {
    id: "car3",
    slug: "carrossel-reserva-de-emergencia",
    discipline: "design",
    context: "institutional",
    year: "2025",
    homePlacement: { section: "design-showcase", order: 3 },
    roles: ["Direção de arte", "Design editorial", "Copy"],
    tools: ["Photoshop", "Illustrator"],
    copy: {
      pt: {
        title: "Carrossel sobre reserva de emergência",
        shortTitle: "Reserva de emergência",
        summary: "Carrossel que explica para que serve a reserva de emergência.",
        description: ["Carrossel de quatro lâminas sobre reserva de emergência, que termina ligando o assunto à previdência."],
      },
      en: {
        title: "Emergency fund carousel",
        shortTitle: "Emergency fund",
        summary: "A carousel explaining what an emergency fund is for.",
        description: ["A four-slide carousel about emergency funds that ends by tying the subject to a pension."],
      },
    },
    sections: designCase({
      brief: {
        pt: ["O tema entrou no planejamento de comunicação que eu montava. Reserva de emergência interessa a qualquer pessoa, não só a quem já está no plano, e abre caminho para falar de previdência."],
        en: ["The topic was part of the communication plan I put together. An emergency fund matters to anyone, not only to plan members, and it opens the way to talk about pensions."],
      },
      decisions: {
        pt: [
          "A personagem com guarda-chuva atravessa as duas primeiras lâminas: a capa mostra só a ponta do guarda-chuva e puxa para a próxima.",
          "O guarda-chuva representa a proteção. A reserva cobre os imprevistos; a previdência, o longo prazo.",
          "Exemplos e aplicações ficam em pílulas: salmão para os imprevistos, verde para onde guardar o dinheiro.",
          "Cada lâmina tem o número da página e uma seta, para quem não percebe que o post continua. As ilustrações são de banco de imagens.",
        ],
        en: [
          "The character with the umbrella crosses the first two slides: the cover shows only the tip of the umbrella and pulls you to the next one.",
          "The umbrella stands for protection. The fund covers the unexpected; the pension, the long term.",
          "Examples and investments sit in pills: salmon for the unexpected, green for where to keep the money.",
          "Each slide has a page number and an arrow, for people who miss that the post goes on. The illustrations are from a stock library.",
        ],
      },
      copy: {
        pt: ["Escrevi os textos. A terceira lâmina tira o foco do lucro e põe na liquidez: aplicações com resgate no mesmo dia (D+0) ou no seguinte (D+1).", "A última lâmina fecha em duas palavras, agora e futuro, e leva ao site da DF-Previcom."],
        en: ["I wrote the texts. The third slide moves the focus from profit to liquidity: investments that can be withdrawn the same day (D+0) or the next (D+1).", "The last slide closes on two words, now and future, and points to DF-Previcom’s website."],
      },
    }),
    media: {
      kind: "gallery",
      images: [1, 2, 3, 4].map((number) =>
        image(`/images/post---reserva-de-emergencia_0${number}.png`, `Slide ${number} do carrossel sobre reserva de emergência`, `Slide ${number} of the emergency fund carousel`),
      ),
    },
  },
  {
    id: "imp1",
    slug: "impressos-e-brindes-df-previcom",
    discipline: "design",
    context: "institutional",
    year: "2025–2026",
    roles: ["Design gráfico"],
    tools: [],
    copy: {
      pt: {
        title: "Impressos e brindes da DF-Previcom",
        shortTitle: "Impressos e brindes",
        summary: "Ecobags, sacolas, banners e backdrop que fiz para a DF-Previcom.",
        description: [
          "Peças usadas em eventos e no atendimento aos servidores do Distrito Federal.",
          "A ecobag reúne palavras ligadas à previdência, em verde, azul e rosa. A sacola usa a marca da instituição e os canais de contato.",
          "Os banners e o backdrop levam QR code ou telefone para quem quiser saber mais. Um dos banners foi feito para a Polícia Civil.",
        ],
      },
      en: {
        title: "DF-Previcom print and merchandise",
        shortTitle: "Print and merchandise",
        summary: "Tote bags, paper bags, banners and a backdrop I made for DF-Previcom.",
        description: [
          "Pieces used at events and to assist public servants of the Federal District.",
          "The tote bag gathers words related to pensions, in green, blue and pink. The paper bag carries the institution’s logo and contact channels.",
          "The banners and the backdrop have a QR code or phone number for anyone who wants to know more. One of the banners was made for the Civil Police.",
        ],
      },
    },
    media: {
      kind: "gallery",
      layout: "photos",
      images: [
        photo("ecobags", 1500, 1900, "Ecobags da DF-Previcom com palavras sobre previdência, expostas em uma mesa", "DF-Previcom tote bags printed with words about pensions, displayed on a table"),
        photo("backdrop", 899, 899, "Backdrop azul da DF-Previcom atrás de uma mesa de evento", "Blue DF-Previcom backdrop behind an event table"),
        photo("sacolas", 960, 1280, "Sacolas de papel brancas e verdes com a marca da DF-Previcom", "White and green paper bags with the DF-Previcom logo"),
        photo("banner-policia-civil", 900, 1480, "Banner da DF-Previcom voltado à Polícia Civil, com lista de benefícios e QR code", "DF-Previcom banner for the Civil Police, with a list of benefits and a QR code"),
        photo("banner-institucional", 560, 1440, "Banner da DF-Previcom com uma família na praia e o contato de atendimento", "DF-Previcom banner with a family on the beach and contact details"),
      ],
    },
  },
];

export const featuredProjects = projects
  .filter((project) => project.homePlacement?.section === "motion-featured")
  .sort((a, b) => (a.homePlacement?.order ?? 0) - (b.homePlacement?.order ?? 0));

export const institutionalProjects = projects.filter((project) => project.context === "institutional");
export const personalProjects = projects.filter((project) => project.context === "authorial");

const isVideo = (project: Project): project is VideoProject => project.media.kind === "video";

export const reelProjects: readonly VideoProject[] = [
  ...featuredProjects.filter((project) => project.context === "authorial"),
  ...personalProjects.filter((project) => !project.homePlacement),
]
  .filter(isVideo)
  .filter((project) => project.media.orientation === "landscape");

export const personalVerticals: readonly VideoProject[] = personalProjects
  .filter(isVideo)
  .filter((project) => project.media.orientation === "portrait");

export const institutionalVideos: readonly VideoProject[] = institutionalProjects.filter(isVideo);

export const designProjects = projects
  .filter((project) => project.homePlacement?.section === "design-showcase")
  .sort((a, b) => (a.homePlacement?.order ?? 0) - (b.homePlacement?.order ?? 0));

function getFeature(id: string) {
  const project = projects.find((candidate) => candidate.id === id);
  if (!project) throw new Error(`O projeto ${id} não existe.`);
  return project;
}

export const printProject = getFeature("imp1");
export const identityProject = getFeature("id1");
export const valiaProject = getFeature("val1");

export function getPosterTime(media: VideoProject["media"]) {
  return media.posterAt ?? media.preview.start;
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const current = getProjectBySlug(slug);
  if (!current) return undefined;
  const siblings = projects.filter((project) => project.context === current.context);
  const currentIndex = siblings.indexOf(current);
  return {
    previous: siblings[(currentIndex - 1 + siblings.length) % siblings.length],
    next: siblings[(currentIndex + 1) % siblings.length],
  };
}
