export default function Problem() {
  return (
    <section className="bg-surface border-y border-edge py-24">
      <div className="max-w-[680px] mx-auto px-6">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          Why I built this
        </h2>
        <p className="text-muted text-base leading-relaxed mb-4">
          arXiv publishes hundreds of papers every day. I was spending 30+
          minutes scanning titles just to find the 3&ndash;5 that were actually
          relevant to my work. Email alerts are category-level! They
          don&rsquo;t really understand what you specifically care about.
        </p>
        <p className="text-muted text-base leading-relaxed">
          So I made PaperScout. It uses AI to rank new papers against my
          interests, picks the top 5, and drops them into Telegram where I
          already spend my time. If something looks interesting, I reply and get a
          full summary. No new apps, no dashboards - just Telegram.
        </p>
      </div>
    </section>
  );
}
