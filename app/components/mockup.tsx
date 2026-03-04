export default function Mockup() {
  return (
    <section className="pb-24">
      <div className="max-w-[520px] mx-auto px-6">
        <div className="bg-surface border border-edge rounded-2xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.5)]">
          {/* Header */}
          <div className="flex items-center gap-2.5 px-4 py-3.5 bg-surface-2 border-b border-edge">
            <div className="w-9 h-9 bg-accent rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0">
              PS
            </div>
            <div>
              <div className="text-sm font-semibold">PaperScout</div>
              <div className="text-xs text-muted">online</div>
            </div>
          </div>

          {/* Messages */}
          <div className="p-4 flex flex-col gap-2.5">
            <div className="text-center text-xs text-muted py-1">Today</div>

            <BubbleUser>papers</BubbleUser>

            <BubbleBot>
              <div className="font-semibold">Papers &mdash; Feb 21</div>
            </BubbleBot>

            <BubbleBot>
              <div className="font-semibold">1. WLFM: A Well-Logs Foundation Model</div>
              <div className="text-muted">
                Foundation model for well-log interpretation &mdash; 78% lithology
                classification accuracy
              </div>
              <span className="text-xs text-muted">Qi et al.</span>
              <br />
              <span className="font-mono text-[11.5px] text-accent">
                arxiv.org/abs/2509.18152v1
              </span>
            </BubbleBot>

            <BubbleBot>
              <div className="font-semibold">
                2. Compact Bayesian Neural Networks
              </div>
              <div className="text-muted">
                MCMC-based pruning cuts network size 75% while keeping uncertainty
                estimates
              </div>
              <span className="text-xs text-muted">Deo et al.</span>
              <br />
              <span className="font-mono text-[11.5px] text-accent">
                arxiv.org/abs/2501.06962v1
              </span>
            </BubbleBot>

            <BubbleBot>
              <div className="font-semibold">
                3. ReAct Agents with Tool Retrieval
              </div>
              <div className="text-muted">
                Dynamic tool selection boosts agent task completion by 34%
              </div>
              <span className="text-xs text-muted">Chen et al.</span>
              <br />
              <span className="font-mono text-[11.5px] text-accent">
                arxiv.org/abs/2502.01830v1
              </span>
            </BubbleBot>

            <BubbleUser>Tell me more about paper 2</BubbleUser>

            <BubbleBot>
              <div className="font-semibold">
                Compact Bayesian Neural Networks via MCMC Pruning
              </div>
              <span className="text-xs text-muted">
                Deo, Patel, Singh &middot; cs.LG &middot; Feb 2025
              </span>
              <p className="mt-2">
                This paper introduces a pruning method based on MCMC sampling that
                reduces neural network parameters by 75% while preserving calibrated
                uncertainty estimates &mdash; critical for safety-sensitive
                applications.
              </p>
              <br />
              <span className="font-mono text-[11.5px] text-accent">
                arxiv.org/abs/2501.06962v1
              </span>
            </BubbleBot>
          </div>
        </div>
      </div>
    </section>
  );
}

function BubbleBot({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-[88%] self-start bg-surface-2 border border-edge rounded-xl rounded-bl-sm px-3.5 py-2.5 text-[13.5px] leading-relaxed">
      {children}
    </div>
  );
}

function BubbleUser({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-[88%] self-end bg-accent text-white rounded-xl rounded-br-sm px-3.5 py-2.5 text-[13.5px] leading-relaxed">
      {children}
    </div>
  );
}
