export default function Steps() {
  return (
    <section className="py-24">
      <div className="max-w-[1080px] mx-auto px-6">
        <h2 className="text-2xl font-bold tracking-tight text-center mb-3">
          How it works
        </h2>
        <p className="text-center text-muted text-base mb-14">
          The whole loop, from setup to daily reading
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <StepCard
            num="01"
            title="Tell it your interests"
            description={
              <>
                Describe what you work on in plain language.{" "}
                <code className="font-mono text-xs bg-surface-2 px-1.5 py-0.5 rounded text-green">
                  &quot;LLM agents, tool use, RLHF&quot;
                </code>
              </>
            }
          />
          <StepCard
            num="02"
            title="Get a daily digest"
            description="Each day you get 5 papers, ranked by relevance, sent as Telegram messages."
          />
          <StepCard
            num="03"
            title="Deep dive on any paper"
            description="Reply to a paper message and get a full summary -- authors, approach, key findings."
          />
          <StepCard
            num="04"
            title="Adjust over time"
            description={
              <>
                Say{" "}
                <code className="font-mono text-xs bg-surface-2 px-1.5 py-0.5 rounded text-green">
                  &quot;more like this&quot;
                </code>
                ,{" "}
                <code className="font-mono text-xs bg-surface-2 px-1.5 py-0.5 rounded text-green">
                  &quot;add NLP&quot;
                </code>
                , or{" "}
                <code className="font-mono text-xs bg-surface-2 px-1.5 py-0.5 rounded text-green">
                  &quot;follow Yann LeCun&quot;
                </code>{" "}
                to tweak your feed over time.
              </>
            }
          />
        </div>
      </div>
    </section>
  );
}

function StepCard({
  num,
  title,
  description,
}: {
  num: string;
  title: string;
  description: React.ReactNode;
}) {
  return (
    <div className="bg-surface border border-edge rounded-xl p-7 transition-colors hover:border-accent">
      <div className="font-mono text-xs font-medium text-accent bg-accent-soft w-7 h-7 flex items-center justify-center rounded-lg mb-4">
        {num}
      </div>
      <h3 className="text-base font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted leading-relaxed">{description}</p>
    </div>
  );
}
