# Portfólio de Enzo Guerreiro

Site em [www.enzoguerreiro.com.br](https://www.enzoguerreiro.com.br), em português (`/`) e inglês (`/en`): vídeo, motion, design e fotografia.

Feito com Next.js (App Router), React, Tailwind CSS e Framer Motion. Vídeos e fotos ficam no Cloudinary. A hospedagem é na Vercel, que publica a branch `master`.

## Rodar

```bash
npm install
npm run dev
```

O site abre em `http://localhost:3000`.

## Conferir antes de publicar

```bash
npm test
npm run lint
npm run build
```

## Onde mudar cada coisa

| O quê | Onde |
|---|---|
| Projetos e cases | `src/data/projects.ts` |
| Textos do site | `src/data/ui-copy.ts` |
| Captações de foto | `src/data/photos.ts` |
| Contatos e redes | `src/lib/contact.ts` e `src/components/Contact.tsx` |
| Currículos em PDF | `public/` |
| Endereços antigos de projetos | `next.config.ts` |

Para mostrar um projeto na home, use `homePlacement` em `src/data/projects.ts`. Todos aparecem em `/projetos`.

`npm run sync:photos` atualiza a lista de fotos a partir do Cloudinary. Ele lê as credenciais de `.env.local`, que não vai para o repositório.
