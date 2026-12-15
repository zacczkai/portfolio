const LINK = "mt-4 inline-flex min-h-11 items-center underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-projetor";

/** Bilingual: an unknown address does not say which language the visitor reads. */
export default function NotFoundContent() {
  return (
    <main id="conteudo" tabIndex={-1} className="outline-none flex min-h-svh flex-col justify-center gap-12 bg-sala px-5 py-20 text-projetor sm:px-8 lg:px-16">
      <div lang="pt">
        <h1 className="type-display text-[clamp(2.5rem,6vw,6rem)]">Página não encontrada</h1>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" className={LINK}>Voltar ao início</a>
      </div>
      <div lang="en">
        <p className="type-display text-[clamp(2.5rem,6vw,6rem)]">Page not found</p>
        <a href="/en" className={LINK}>Back to the home page</a>
      </div>
    </main>
  );
}
