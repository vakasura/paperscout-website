export default function Footer() {
  return (
    <footer className="border-t border-edge py-10">
      <div className="max-w-[1080px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[13px] text-muted">
          PaperScout. An{" "}
          <a href="https://openclaw.ai/" className="text-accent hover:underline no-underline">
            OpenClaw
          </a>{" "}
          skill.
        </p>
        <p className="text-[13px] text-muted">
          <a href="https://madeinca.ca/" className="text-accent hover:underline no-underline">Made in Canada</a>{" "}
          by <a href="https://www.linkedin.com/in/gaurav-ranganath/" className="text-accent hover:underline no-underline">Gaurav</a> (vakasura)
        </p>
        <div className="flex gap-6">
          <a href="https://github.com/vakasura" className="text-[13px] text-muted no-underline hover:text-fg transition-colors">
            GitHub
          </a>
          <a href="https://arxiv.org" className="text-[13px] text-muted no-underline hover:text-fg transition-colors">
            arXiv
          </a>
          <a href="https://openclaw.ai/" className="text-[13px] text-muted no-underline hover:text-fg transition-colors">
            OpenClaw
          </a>
        </div>
      </div>
    </footer>
  );
}
