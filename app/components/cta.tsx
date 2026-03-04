export default function CTA() {
  return (
    <section className="py-24 text-center">
      <div className="max-w-[1080px] mx-auto px-6">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          Want to try it?
        </h2>
        <p className="text-base text-muted max-w-[480px] mx-auto mb-9">
          PaperScout is free and open source. It runs as an{" "}
          <a href="https://openclaw.ai/" className="text-accent hover:underline">
            OpenClaw
          </a>{" "}
          skill. You can set it up in a few minutes and start getting digests in
          Telegram.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="#get-started"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-accent px-6 py-3 rounded-[10px] no-underline transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(239,68,68,0.3)]"
          >
            Setup guide
          </a>
          <a
            href="https://github.com"
            className="inline-flex items-center gap-2 text-sm font-medium text-fg border border-edge px-6 py-3 rounded-[10px] no-underline hover:border-accent transition-colors"
          >
            View on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
