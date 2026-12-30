interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  search: string;
  onSearchChange: (value: string) => void;
}

// Top navigation bar with updated order: Home => About => Stories
export default function Navbar({
  isDark,
  onToggleTheme,
  search,
  onSearchChange,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200 dark:border-neutral-800 bg-white/90 dark:bg-black/90 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Brand name + mini MJ hexagon mark */}
        <a href="#home" className="flex items-center gap-2 font-bold text-lg tracking-wide">
          <svg viewBox="0 0 100 100" className="w-8 h-8" fill="none" aria-hidden="true">
            <polygon points="50,6 90,28 90,72 50,94 10,72 10,28" stroke="currentColor" strokeWidth="6" />
            <text x="50" y="60" textAnchor="middle" fill="currentColor" fontSize="34" fontWeight="bold">
              MJ
            </text>
          </svg>
          <span>Laugh Tales</span>
        </a>

        {/* Navigation links in your requested order: Home => About => Stories */}
        <nav className="flex items-center gap-5 text-sm font-medium">
          <a href="#home" className="hover:underline">Home</a>
          <a href="#about" className="hover:underline">About</a>
          <a href="#stories" className="hover:underline">Stories</a>
        </nav>

        {/* Search input */}
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search 1,600+ stories..."
          className="flex-1 min-w-[150px] max-w-[220px] px-3 py-1.5 text-xs rounded-full border border-neutral-300 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-900 outline-none"
        />

        {/* Night (Black) / Light (White) toggle */}
        <button
          onClick={onToggleTheme}
          className="px-3 py-1.5 text-xs font-medium rounded-full border border-black dark:border-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition"
        >
          {isDark ? '☀ Light' : '☾ Night'}
        </button>
      </div>
    </header>
  );
}