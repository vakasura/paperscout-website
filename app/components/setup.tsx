export default function Setup() {
  return (
    <section id="get-started" className="bg-surface border-y border-edge py-24">
      <div className="max-w-[1080px] mx-auto px-6">
        <h2 className="text-3xl font-bold tracking-tight text-center mb-3">
          Get started
        </h2>
        <p className="text-center text-muted text-base mb-12">
          Six steps to your personalized research feed
        </p>
        <div className="max-w-[640px] mx-auto bg-bg border border-edge rounded-2xl p-8 sm:p-10">
          <div className="flex flex-col">
          <SetupStep num={1} title="Install OpenClaw" last={false}>
            <p className="text-sm text-muted leading-relaxed">
              Download and initialize the OpenClaw agent platform.
            </p>
          </SetupStep>

          <SetupStep num={2} title="Create a Telegram bot" last={false}>
            <p className="text-sm text-muted leading-relaxed">
              Message <strong className="text-fg">@BotFather</strong> on
              Telegram, run <code className="font-mono text-xs bg-surface-2 px-1.5 py-0.5 rounded text-green">/newbot</code>,
              and copy the bot token.
            </p>
          </SetupStep>

          <SetupStep num={3} title="Configure Telegram in OpenClaw" last={false}>
            <p className="text-sm text-muted leading-relaxed mb-2.5">
              Add your bot token to{" "}
              <code className="font-mono text-xs bg-surface-2 px-1.5 py-0.5 rounded text-fg">
                openclaw.json
              </code>
              :
            </p>
            <pre className="bg-surface border border-edge rounded-lg p-3 overflow-x-auto font-mono text-[12.5px] text-muted leading-relaxed">
{`{
  `}<span className="text-red-400">&quot;channels&quot;</span>{`: {
    `}<span className="text-red-400">&quot;telegram&quot;</span>{`: {
      `}<span className="text-red-400">&quot;enabled&quot;</span>{`: `}<span className="text-amber">true</span>{`,
      `}<span className="text-red-400">&quot;botToken&quot;</span>{`: `}<span className="text-green">&quot;YOUR_BOT_TOKEN&quot;</span>{`
    }
  }
}`}
            </pre>
          </SetupStep>

          <SetupStep num={4} title="Link the PaperScout skill" last={false}>
            <p className="text-sm text-muted leading-relaxed mb-2.5">
              Symlink the skill into OpenClaw&rsquo;s workspace:
            </p>
            <pre className="bg-surface border border-edge rounded-lg p-3 overflow-x-auto font-mono text-[12.5px] text-muted leading-relaxed">
{`ln -s /path/to/paperscout ~/.openclaw/workspace/skills/paperscout`}
            </pre>
          </SetupStep>

          <SetupStep num={5} title="Start OpenClaw" last={false}>
            <pre className="bg-surface border border-edge rounded-lg p-3 overflow-x-auto font-mono text-[12.5px] text-muted leading-relaxed">
{`openclaw start`}
            </pre>
          </SetupStep>

          <SetupStep num={6} title="Message your bot" last>
            <p className="text-sm text-muted leading-relaxed">
              Say <strong className="text-fg">&quot;papers&quot;</strong> and
              PaperScout walks you through setup - asks for your interests,
              then delivers your first digest.
            </p>
          </SetupStep>
          </div>
        </div>
      </div>
    </section>
  );
}

function SetupStep({
  num,
  title,
  last,
  children,
}: {
  num: number;
  title: string;
  last: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-5">
      <div className="flex flex-col items-center w-7 shrink-0">
        <div className="w-7 h-7 bg-accent-soft border-2 border-accent rounded-full flex items-center justify-center font-mono text-[11px] font-semibold text-accent shrink-0">
          {num}
        </div>
        {!last && <div className="w-0.5 flex-1 bg-border" />}
      </div>
      <div className={`min-w-0 ${last ? "" : "pb-9"}`}>
        <h3 className="text-[15px] font-semibold mb-1.5">{title}</h3>
        {children}
      </div>
    </div>
  );
}
