import { useEffect, useState } from 'react';
import { fetchRealVisitCount } from '../services/api';

interface FooterProps {
  totalStories: number;
}

// Social media icons — replace URLs with your real Laugh Tales pages
const SOCIAL_LINKS = [
  { name: 'Facebook', url: 'https://facebook.com', icon: 'f' },
  { name: 'Instagram', url: 'https://instagram.com', icon: 'IG' },
  { name: 'X', url: 'https://x.com', icon: '𝕏' },
  { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'in' },
  { name: 'Medium', url: 'https://medium.com', icon: '●●' },
  { name: 'Blog', url: '#stories', icon: 'BLOG' },
  { name: 'Pinterest', url: 'https://pinterest.com', icon: 'P' },
  { name: 'YouTube', url: 'https://youtube.com', icon: '▶' },
];

// Footer with real unique visitor count, Instagram + social icons, and copyright
export default function Footer({ totalStories }: FooterProps) {
  const [uniqueVisits, setUniqueVisits] = useState<number | null>(null);

  // Fetch real unique visitor count (does NOT jump on page refresh)
  useEffect(() => {
    fetchRealVisitCount().then(setUniqueVisits);
  }, []);

  const stats = [
    { number: uniqueVisits === null ? '—' : uniqueVisits.toLocaleString(), label: 'unique visitors' },
    { number: totalStories.toLocaleString(), label: 'stories available' },
    { number: '180+', label: 'world languages' },
    { number: '100%', label: 'free for everyone' },
  ];

  return (
    <footer className="mt-14 border-t border-neutral-200 dark:border-neutral-800 py-12 px-4">
      <div className="max-w-5xl mx-auto text-center space-y-10">
        {/* Clean gradient stats row showing real numbers */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((item) => (
            <div key={item.label}>
              <p className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-[#ff8a4c] to-[#ff4d6d] bg-clip-text text-transparent">
                {item.number}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Circular social media links including Instagram */}
        <div className="flex flex-wrap justify-center gap-3">
          {SOCIAL_LINKS.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target={s.url.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={s.name}
              title={s.name}
              className={`w-11 h-11 rounded-full flex items-center justify-center bg-[#48527a] hover:bg-gradient-to-r hover:from-[#ff8a4c] hover:to-[#ff4d6d] text-white font-bold transition hover:scale-110 ${
                s.icon === 'BLOG' ? 'text-[10px] tracking-tighter' : 'text-sm'
              }`}
            >
              {s.icon}
            </a>
          ))}
        </div>

        {/* Standard copyright + KEJJO2026 credit */}
        <div>
          <p className="text-sm font-bold tracking-[0.2em]">KEJJO2026</p>
          <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
            © {new Date().getFullYear()} Laugh Tales. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}