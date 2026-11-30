import manifest from "./photos.generated.json" with { type: "json" };
import type { Language } from "./projects";

export interface Photo {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: Record<Language, string>;
}

/** Profile mentioned in the title. The handle must appear in it, in both languages. */
export interface PhotoCredit {
  handle: string;
  url: string;
}

export interface PhotoShoot {
  slug: string;
  title: Record<Language, string>;
  credit?: PhotoCredit;
  cover: Photo;
  photos: readonly Photo[];
  /** Photos shown in the scroll sequence. Two photos in one step form a diptych. */
  steps: readonly (readonly Photo[])[];
}

type Folder = keyof typeof manifest;
type AltText = readonly [pt: string, en: string];

interface ShootDefinition {
  slug: Exclude<Folder, "diversos">;
  title: Record<Language, string>;
  credit?: PhotoCredit;
  /** Cover first. An array inside the list is a diptych. */
  selection: readonly (string | readonly [string, string])[];
}

const CLOUD_BASE = "https://res.cloudinary.com/amh1rowo/image/upload";

const sitaUse: PhotoCredit = { handle: "@sita_use", url: "https://www.instagram.com/sita_use/" };
const borogodoModels: PhotoCredit = { handle: "@borogodomodels", url: "https://www.instagram.com/borogodomodels/" };

const definitions: readonly ShootDefinition[] = [
  {
    slug: "colecao-nova-sita",
    title: { pt: "Nova Coleção @sita_use", en: "New Collection @sita_use" },
    credit: sitaUse,
    selection: [
      "fundo_azul_1",
      "artistico_1",
      ["fundo_vermleho", "fundo_branco_sentada_1"],
      "sentadas_vestido_4",
      "sentadas_vestido_1",
      "beira_da_piscina_4",
      "beira_da_piscina_6",
      "moldura_2",
      ["fotos_piscina_1", "fotos_piscina_2"],
      ["detalhes", "beira_da_piscina_3"],
    ],
  },
  {
    slug: "atelie-sita",
    title: { pt: "Captação Ateliê @sita_use", en: "Atelier Shoot @sita_use" },
    credit: sitaUse,
    selection: [
      "rabiscos_2",
      "sita_costurando",
      "linha_esticada",
      "sita_indo_costurar_3",
      "unhas_com_linha",
      "maquina_de_costura",
      "sita_indo_costurar_2",
      "rabiscos_1",
      "assinatura",
    ],
  },
  {
    slug: "marca-sita",
    title: { pt: "Cobertura Evento: da matéria ao movimento", en: "Event Coverage: da matéria ao movimento" },
    selection: [
      "roupas_sita_2",
      "roupas_sita_3",
      ["roupas_sita_outdoor_1", "roupas_sita_outdoor_2"],
      "roupas_sita_1",
      ["roupas_sita_outdoor_3", "cafe_e_marca_sita"],
      "cartoes_sita",
      "desfile_sita_cadeiras_2",
      "desfile_sita_cadeiras_1",
    ],
  },
  {
    slug: "cafe",
    title: { pt: "Ativação Sorso Caffè", en: "Sorso Caffè Activation" },
    selection: [
      "iced_latte_6",
      "cafe_influencer_2",
      "maquina_cafe_2",
      "cafe_espaço_3",
      ["fazendo_cafe", "colocando_gelo"],
      "iced_latte_4",
      ["cafe_influencer_1", "cafe_influencer_3"],
      "cafe_influencer_4",
      ["maquina_cafe_1", "iced_latte_1"],
      "brownie_2",
    ],
  },
  {
    slug: "modelos",
    title: { pt: "Ensaio @borogodomodels", en: "Shoot @borogodomodels" },
    credit: borogodoModels,
    selection: [
      "3_juntas_2",
      "modelo_2_6",
      ["modelo_1_3", "modelo_1_4"],
      "modelo_1_1",
      ["modelo_2_4", "modelo_2_5"],
      "modelo_3_6",
      ["modelo_2_1", "modelo_3_5"],
      "modelo_1_2",
      "modelo_3_1",
      "modelo_3_4",
      "3_juntas_1",
    ],
  },
  {
    slug: "pedido-de-casamento",
    title: { pt: "Pedido de casamento", en: "Marriage proposal" },
    selection: [
      "Cópia_de_DSC05844",
      "Cópia_de_DSC05725",
      "Cópia_de_DSC05520",
      ["Cópia_de_DSC05682", "Cópia_de_DSC05815"],
      "Cópia_de_DSC05887",
      "Cópia_de_DSC05919",
      ["Cópia_de_DSC05969", "Cópia_de_DSC05962"],
      "Cópia_de_DSC05973",
      "Cópia_de_DSC05773",
      "Cópia_de_DSC05798",
      "Cópia_de_DSC05791",
      "Cópia_de_DSC05792",
    ],
  },
  {
    slug: "festa-infantil",
    title: { pt: "Festa infantil", en: "Children’s party" },
    selection: [
      "Cópia_de_DSC04946",
      "Cópia_de_DSC04897",
      "Cópia_de_DSC04628",
      "menina_de_costas",
      "Cópia_de_DSC04441",
      "Cópia_de__MG_9944",
      "Cópia_de__MG_0172",
      "Cópia_de__MG_0048",
      "Cópia_de__MG_9957",
      "Cópia_de_DSC05100",
      "Cópia_de__MG_0343",
    ],
  },
];

const altTexts: Record<string, AltText> = {
  fundo_azul_1: ["Modelo de regata azul diante de um quadro sobre parede azul", "Model in a blue top in front of a painting on a blue wall"],
  artistico_1: ["Modelo reclinada atrás de uma escultura escura, com pintura verde ao fundo", "Model leaning back behind a dark sculpture, green painting in the background"],
  fundo_vermleho: ["Modelo de blusa preta ao lado de uma tela vermelha", "Model in a black top beside a red canvas"],
  fundo_branco_sentada_1: ["Modelo de vestido florido sentada contra parede branca", "Model in a floral dress seated against a white wall"],
  sentadas_vestido_4: ["Duas modelos de vestido branco e azul sentadas à beira da piscina", "Two models in white and blue dresses seated by the pool"],
  sentadas_vestido_1: ["Duas modelos apoiadas uma na outra em um banco ao ar livre", "Two models leaning on each other on an outdoor bench"],
  beira_da_piscina_3: ["Duas modelos de óculos escuros abraçadas à beira da piscina", "Two models in sunglasses holding each other by the pool"],
  beira_da_piscina_4: ["Duas modelos de branco sentadas à mesa em frente à piscina", "Two models in white seated at a table in front of the pool"],
  beira_da_piscina_6: ["Modelo estende o braço sob o guarda-sol enquanto outra se senta ao lado", "Model reaching out under a parasol while another sits beside her"],
  moldura_2: ["Modelo deitada na borda da piscina, emoldurada por formas escuras", "Model lying on the pool edge, framed by dark shapes"],
  fotos_piscina_1: ["Modelo de branco em pé na borda da piscina", "Model in white standing on the pool edge"],
  fotos_piscina_2: ["Modelo deitada na borda da piscina, refletida na água", "Model lying on the pool edge, reflected in the water"],
  detalhes: ["Detalhe da cintura de uma peça clara", "Detail of the waist of a light garment"],
  rabiscos_2: ["Mãos desenham um croqui com tinta roxa", "Hands sketching a design in purple ink"],
  sita_costurando: ["Costureira corta tecido sobre a mesa do ateliê", "Dressmaker cutting fabric on the studio table"],
  linha_esticada: ["Costureira debruçada sobre a máquina de costura", "Dressmaker leaning over the sewing machine"],
  sita_indo_costurar_3: ["Costureira estende o braço até a máquina de costura", "Dressmaker reaching for the sewing machine"],
  unhas_com_linha: ["Cones de linha verde em primeiro plano e mãos trabalhando ao fundo", "Green thread cones in the foreground and hands working behind them"],
  maquina_de_costura: ["Máquina de costura perto da janela do ateliê", "Sewing machine near the studio window"],
  sita_indo_costurar_2: ["Máquina de costura vista por trás de um cone de linha desfocado", "Sewing machine seen past a blurred thread cone"],
  rabiscos_1: ["Fita métrica e cone de linha sobre papéis", "Measuring tape and thread cone on papers"],
  assinatura: ["Mão desenha um croqui ao lado de uma régua", "Hand drawing a sketch beside a ruler"],
  roupas_sita_2: ["Peças e etiquetas da marca vistas de cima, com biquínis coloridos", "Garments and brand tags from above, with colourful bikinis"],
  roupas_sita_3: ["Roupas dobradas com etiquetas azuis vistas de cima", "Folded clothes with blue tags seen from above"],
  roupas_sita_outdoor_1: ["Peças claras e vinho em uma arara ao ar livre", "Light and burgundy garments on an outdoor rack"],
  roupas_sita_outdoor_2: ["Detalhe de blusas penduradas na arara", "Detail of tops hanging on the rack"],
  roupas_sita_1: ["Sacola branca com a marca ao lado de roupas dobradas", "White branded bag beside folded clothes"],
  roupas_sita_outdoor_3: ["Duas mulheres sorriem atrás das roupas expostas", "Two women smiling behind the clothes on display"],
  cafe_e_marca_sita: ["Café gelado, sacolas da marca e peça turquesa sobre a mesa", "Iced coffee, branded bags and a turquoise garment on the table"],
  cartoes_sita: ["Cartões da marca em leque sobre mesa de madeira", "Brand cards fanned out on a wooden table"],
  desfile_sita_cadeiras_2: ["Programa impresso do desfile em primeiro plano", "Printed runway programme in close-up"],
  desfile_sita_cadeiras_1: ["Programa do desfile apoiado, com texto impresso", "Runway programme standing open, with printed text"],
  iced_latte_6: ["Copo de iced latte em camadas sobre o balcão", "Layered iced latte on the counter"],
  cafe_influencer_2: ["Mulher bebe café gelado de canudo", "Woman drinking iced coffee through a straw"],
  maquina_cafe_2: ["Máquina de espresso extrai café", "Espresso machine pulling a shot"],
  cafe_espaço_3: ["Mão segura um copo branco diante da máquina de café", "Hand holding a white cup in front of the coffee machine"],
  fazendo_cafe: ["Barista serve uma dose sobre o copo com gelo", "Barista pouring a shot over a cup of ice"],
  colocando_gelo: ["Barista coloca gelo no copo", "Barista adding ice to the cup"],
  iced_latte_4: ["Barista finaliza um iced latte no balcão", "Barista finishing an iced latte at the counter"],
  cafe_influencer_1: ["Mulher de vestido branco sorri com um café gelado", "Woman in a white dress smiling with an iced coffee"],
  cafe_influencer_3: ["Mulher de vestido bordado segura um café gelado no jardim", "Woman in an embroidered dress holding an iced coffee in the garden"],
  cafe_influencer_4: ["Mulher ergue o copo de café gelado e sorri", "Woman raising her iced coffee and smiling"],
  maquina_cafe_1: ["Detalhe da máquina de espresso", "Detail of the espresso machine"],
  iced_latte_1: ["Iced latte visto de cima sobre a bandeja", "Iced latte seen from above on the tray"],
  brownie_2: ["Brownies embalados sobre uma caixa no jardim", "Wrapped brownies on a box in the garden"],
  "3_juntas_2": ["Três modelos de vestido lado a lado diante de painel metálico", "Three models in dresses side by side in front of a metallic panel"],
  "3_juntas_1": ["Três modelos de corpo inteiro diante de painel metálico", "Full-length view of three models in front of a metallic panel"],
  modelo_2_6: ["Modelo de vestido rosa encostada no painel metálico, entre folhagens", "Model in a pink dress against the metallic panel, among foliage"],
  modelo_1_3: ["Modelo de vestido claro em pé diante do painel", "Model in a light dress standing in front of the panel"],
  modelo_1_4: ["Modelo de vestido claro de perfil, com o joelho dobrado", "Model in a light dress in profile, knee bent"],
  modelo_1_1: ["Modelo de vestido claro entre folhas verdes", "Model in a light dress among green leaves"],
  modelo_1_2: ["Modelo de vestido claro de perfil olha para a câmera", "Model in a light dress in profile looking at the camera"],
  modelo_2_4: ["Modelo de vestido rosa posa diante do painel", "Model in a pink dress posing in front of the panel"],
  modelo_2_5: ["Modelo de vestido rosa com a mão no cabelo", "Model in a pink dress with a hand in her hair"],
  modelo_2_1: ["Modelo de vestido rosa de pé, perto da câmera", "Model in a pink dress standing close to the camera"],
  modelo_3_6: ["Modelo de vestido preto floral com a mão no rosto", "Model in a black floral dress with a hand to her face"],
  modelo_3_5: ["Modelo de vestido preto floral de corpo inteiro", "Full-length view of a model in a black floral dress"],
  modelo_3_1: ["Modelo de vestido preto floral diante do painel", "Model in a black floral dress in front of the panel"],
  modelo_3_4: ["Modelo de vestido preto floral olha para o lado", "Model in a black floral dress looking aside"],
  "Cópia_de_DSC05844": ["Homem ajoelhado pede a mão da namorada no gramado", "Man kneeling on the lawn, proposing to his girlfriend"],
  "Cópia_de_DSC05725": ["Casal conversa em cadeiras diante de uma fachada de vidro", "Couple talking on chairs in front of a glass façade"],
  "Cópia_de_DSC05520": ["Homem ergue a namorada em um abraço na rua", "Man lifting his girlfriend in a hug on the street"],
  "Cópia_de_DSC05682": ["Casal de mãos dadas sob uma árvore", "Couple holding hands under a tree"],
  "Cópia_de_DSC05815": ["Mulher em primeiro plano e o namorado ajoelhado atrás", "Woman in the foreground with her boyfriend kneeling behind"],
  "Cópia_de_DSC05887": ["Casal se abraça no gramado", "Couple hugging on the lawn"],
  "Cópia_de_DSC05919": ["Casal abraçado de olhos baixos", "Couple embracing with eyes lowered"],
  "Cópia_de_DSC05969": ["Casal mostra a aliança", "Couple showing the ring"],
  "Cópia_de_DSC05962": ["Casal sorri abraçado depois do pedido", "Couple smiling and embracing after the proposal"],
  "Cópia_de_DSC05973": ["Casal se beija de mãos unidas ao entardecer", "Couple kissing with joined hands at dusk"],
  "Cópia_de_DSC05773": ["Casal abraçado entre colunas", "Couple embracing between columns"],
  "Cópia_de_DSC05798": ["Casal se olha de perto com o céu nublado ao fundo", "Couple looking at each other under a cloudy sky"],
  "Cópia_de_DSC05791": ["Mulher apoia a cabeça no peito do namorado", "Woman resting her head on her boyfriend’s chest"],
  "Cópia_de_DSC05792": ["Casal sorri para a câmera ao entardecer", "Couple smiling at the camera at dusk"],
  "Cópia_de_DSC04946": ["Menina de costas caminha na luz do fim da tarde", "Girl seen from behind walking in late afternoon light"],
  "Cópia_de_DSC04897": ["Crianças e recreadores brincam de braços erguidos entre bambolês", "Children and entertainers playing with raised arms among hoops"],
  "Cópia_de_DSC04628": ["Adulto observa uma bolha de sabão gigante", "Adult watching a giant soap bubble"],
  menina_de_costas: ["Menina de costas em um jardim", "Girl seen from behind in a garden"],
  "Cópia_de_DSC04441": ["Criança desce um escorregador inflável de tigre", "Child going down an inflatable tiger slide"],
  "Cópia_de__MG_9944": ["Menina de cabelo longo olha para baixo durante a brincadeira", "Long-haired girl looking down while playing"],
  "Cópia_de__MG_0172": ["Criança fantasiada de super-herói mostra a pintura no braço", "Child in a superhero costume showing the painting on their arm"],
  "Cópia_de__MG_0048": ["Braço de criança com pintura, ao lado da paleta de cores", "Child’s painted arm beside the colour palette"],
  "Cópia_de__MG_9957": ["Menina de costas brinca com bolhas de sabão", "Girl seen from behind playing with soap bubbles"],
  "Cópia_de_DSC05100": ["Criança com mechas coloridas no cabelo, de costas", "Child with coloured hair strands, seen from behind"],
  "Cópia_de__MG_0343": ["Convidados de costas e bolhas de sabão no parque", "Guests seen from behind and soap bubbles in the park"],
};

function buildPhotos(folder: Folder, title: Record<Language, string>): readonly Photo[] {
  const entries = manifest[folder];
  return entries.map((entry, index) => {
    const alt = altTexts[entry.id];
    return {
      id: entry.id,
      src: `${CLOUD_BASE}/v${entry.version}/${encodeURIComponent(entry.publicId)}`,
      width: entry.width,
      height: entry.height,
      alt: alt
        ? { pt: alt[0], en: alt[1] }
        : {
            pt: `${title.pt}, foto ${index + 1} de ${entries.length}`,
            en: `${title.en}, photo ${index + 1} of ${entries.length}`,
          },
    };
  });
}

function buildShoot({ slug, title, credit, selection }: ShootDefinition): PhotoShoot {
  const photos = buildPhotos(slug, title);
  const find = (id: string) => {
    const photo = photos.find((candidate) => candidate.id === id);
    if (!photo) throw new Error(`A foto ${id} não existe em ${slug}. Rode npm run sync:photos ou ajuste a seleção.`);
    return photo;
  };
  const steps = selection.map((step) => (typeof step === "string" ? [find(step)] : step.map(find)));
  return { slug, title, credit, photos, steps, cover: steps[0][0] };
}

export const photoShoots: readonly PhotoShoot[] = definitions.map(buildShoot);

/** Photos without a page of their own. They only appear in the general contact sheet. */
export const loosePhotos: readonly Photo[] = buildPhotos("diversos", { pt: "Avulsas", en: "Singles" });

export function getShootBySlug(slug: string) {
  return photoShoots.find((shoot) => shoot.slug === slug);
}

export function getNextShoot(slug: string) {
  const index = photoShoots.findIndex((shoot) => shoot.slug === slug);
  return index === -1 ? undefined : photoShoots[(index + 1) % photoShoots.length];
}
