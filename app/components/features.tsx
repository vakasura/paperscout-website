import { Search, MessageSquare, Terminal, Layers } from "./icons";

export default function Features() {
  return (
    <section className="bg-surface border-y border-edge py-24">
      <div className="max-w-[1080px] mx-auto px-6">
        <h2 className="text-2xl font-bold tracking-tight text-center mb-3">
          What it does
        </h2>
        <p className="text-center text-muted text-base mb-14">
          Nothing fancy, just the useful bits
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FeatureCard
            icon={<Search className="w-5 h-5 stroke-red-400" />}
            title="Ranked by what you care about"
            description="Papers scored against your interest profile by an LLM that reads every abstract, not just keyword filters."
          />
          <FeatureCard
            icon={<MessageSquare className="w-5 h-5 stroke-red-400" />}
            title="One-reply deep dives"
            description="Reply to any paper message to get a full summary. Authors, methodology, results, and why it matters."
          />
          <FeatureCard
            icon={<Terminal className="w-5 h-5 stroke-red-400" />}
            title="Just talk to it"
            description={`"add quantum computing", "follow [author]", "pause", "weekly". No config files or menus.`}
          />
          <FeatureCard
            icon={<Layers className="w-5 h-5 stroke-red-400" />}
            title="All of arXiv"
            description="Pulls from every arXiv category -- CS, physics, math, biology, economics. Not just one field."
          />
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-bg border border-edge rounded-xl p-7 flex gap-4 transition-colors hover:border-accent">
      <div className="w-[42px] h-[42px] bg-accent-soft rounded-[10px] flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div>
        <h3 className="text-base font-semibold mb-1.5">{title}</h3>
        <p className="text-sm text-muted leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
