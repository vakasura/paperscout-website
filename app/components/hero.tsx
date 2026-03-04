import { Settings } from "./icons";
import GitHubStars from "./github-stars";

export default function Hero() {
  return (
    <section className="pt-40 pb-20 text-center">
      <div className="max-w-[1080px] mx-auto px-6">
        <div className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent bg-accent-soft px-3.5 py-1.5 rounded-full mb-7">
          An OpenClaw skill
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight max-w-[720px] mx-auto mb-5">
          A daily arXiv digest,{" "}
          <span className="text-accent">
            in your Telegram
          </span>
        </h1>
        <p className="text-lg text-muted max-w-[540px] mx-auto mb-4 leading-relaxed">
          PaperScout is a Telegram bot that fetches papers from arXiv, ranks them
          by your interests, and sends you a short daily digest. Reply to any
          paper for a deeper summary. It runs on{" "}
          <a href="https://openclaw.ai/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
            OpenClaw
          </a>
          .
        </p>
        <p className="text-sm text-muted mb-10">
          Still in beta! Things may not work perfectly yet.
        </p>
        <div className="flex flex-row items-center justify-center gap-3">
          <a
            href="#get-started"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-accent px-4 py-2 rounded-full no-underline transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(239,68,68,0.3)]"
          >
            <Settings className="w-4 h-4" />
            Set it up
          </a>
          <GitHubStars />
        </div>
      </div>
    </section>
  );
}
