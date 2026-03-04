export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/80 backdrop-blur-xl border-b border-edge">
      <div className="max-w-[1080px] mx-auto px-6 flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-2 text-lg font-bold text-fg no-underline">
          <svg className="w-7 h-7 text-accent" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
          </svg>
          PaperScout
          <span className="text-[11px] font-medium text-accent bg-accent-soft px-2 py-0.5 rounded-full leading-none">
            Beta
          </span>
        </a>
        <div className="flex items-center gap-5">
          <a
            href="https://github.com"
            className="text-sm text-muted no-underline hover:text-fg transition-colors"
          >
            GitHub
          </a>
          <a
            href="#get-started"
            className="text-sm font-medium text-white bg-accent px-4 py-2 rounded-lg no-underline hover:opacity-85 transition-opacity"
          >
            Get Started
          </a>
        </div>
      </div>
    </nav>
  );
}
