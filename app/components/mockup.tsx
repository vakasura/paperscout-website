import Image from "next/image";

export default function Mockup() {
  return (
    <section className="pb-24">
      <div className="max-w-[520px] mx-auto px-6">
        <div className="relative w-full" style={{ aspectRatio: "520/720" }}>
          <Image
            src="/mockup.webp"
            alt="PaperScout Telegram bot showing a daily arXiv paper digest with deep summaries"
            fill
            priority={true}
            sizes="(max-width: 768px) 100vw, 520px"
            className="rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.5)]"
          />
        </div>
      </div>
    </section>
  );
}
