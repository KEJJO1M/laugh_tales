import { useEffect, useMemo, useRef, useState } from 'react';
import type { Story, StoryCategory } from './types/story';
import { fetchStories } from './services/api';
import LogoLoader from './components/LogoLoader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import StoryCard from './components/StoryCard';
import StoryModal from './components/StoryModal';
import Footer from './components/Footer';

const PAGE_SIZE = 12; // Number of stories shown per "Load More" click for speed

// Main app with order: Home => About => Stories => Footer
export default function App() {
  const [loading, setLoading] = useState(true);

  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('lt_theme');
    return saved ? saved === 'dark' : true;
  });

  const [stories, setStories] = useState<Story[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<StoryCategory>('All');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [modalData, setModalData] = useState<{
    story: Story;
    title: string;
    content: string;
  } | null>(null);

  // Scroll-reveal observer for the Stories section
  const storiesRef = useRef<HTMLElement | null>(null);
  const [storiesVisible, setStoriesVisible] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('lt_theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    fetchStories().then(setStories);
  }, []);

  // Reset pagination back to 12 whenever category or search changes
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [category, search]);

  // Triggers story pop-in animation when scrolling into #stories
  useEffect(() => {
    if (loading || !storiesRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setStoriesVisible(entry.isIntersecting),
      { threshold: 0.08 }
    );
    observer.observe(storiesRef.current);
    return () => observer.disconnect();
  }, [loading]);

  const filteredStories = useMemo(() => {
    const q = search.trim().toLowerCase();
    return stories.filter((story) => {
      const matchesCategory = category === 'All' || story.category === category;
      const matchesSearch =
        !q ||
        story.title.toLowerCase().includes(q) ||
        story.content.toLowerCase().includes(q) ||
        story.origin.toLowerCase().includes(q) ||
        story.era.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [stories, category, search]);

  const shownStories = filteredStories.slice(0, visibleCount);

  return (
    <div className="min-h-screen flex flex-col bg-white text-black dark:bg-black dark:text-white transition-colors duration-300 scroll-smooth">
      {/* Fast MJ hexagon logo preloader */}
      {loading && <LogoLoader onFinish={() => setLoading(false)} />}

      <div className={loading ? 'hidden' : 'animate-fade-in flex flex-col min-h-screen'}>
        <Navbar
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          search={search}
          onSearchChange={setSearch}
        />

        <main className="flex-1">
          {/* 1. HOME SECTION */}
          <Hero />

          {/* 2. ABOUT SECTION (now comes BEFORE Stories!) */}
          <section
            id="about"
            className="max-w-5xl mx-auto px-4 my-12 py-10 text-center rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950"
          >
            <h2 className="text-2xl sm:text-3xl font-bold">About Laugh Tales</h2>
            <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
              Laugh Tales is a free storytelling platform built to spread joy, laughter,
              and curiosity across the globe. Explore jokes from before Christ, newest
              funny tales, myths, legends, mysteries, facts, and real discoveries in
              over 180 languages — like, comment, and share with friends!
            </p>
          </section>

          {/* 3. STORIES SECTION (with scroll-reveal animation + pagination) */}
          <section id="stories" ref={storiesRef} className="pt-4">
            <h2 className="text-center text-2xl sm:text-3xl font-bold mb-2">
              Jokes, Myths, Legends &amp; Discoveries
            </h2>
            <p className="text-center text-xs text-neutral-500 mb-4">
              Showing {shownStories.length} of {filteredStories.length} stories
            </p>
            <CategoryFilter selected={category} onSelect={setCategory} />

            <div className="max-w-6xl mx-auto px-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {shownStories.map((story, idx) => (
                <div
                  key={`${story.id}-${storiesVisible ? 'show' : 'idle'}`}
                  style={{ animationDelay: `${Math.min((idx % PAGE_SIZE) * 60, 420)}ms` }}
                  className={storiesVisible ? 'animate-story-in' : 'opacity-0'}
                >
                  <StoryCard
                    story={story}
                    onOpenModal={(s, title, content) =>
                      setModalData({ story: s, title, content })
                    }
                  />
                </div>
              ))}
            </div>

            {/* Load More button so browsing 1,600+ stories stays fast */}
            {visibleCount < filteredStories.length && (
              <div className="mt-8 text-center">
                <button
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="px-6 py-2.5 text-sm font-semibold rounded-full bg-black text-white dark:bg-white dark:text-black hover:scale-105 transition"
                >
                  Load More Stories ({filteredStories.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </section>
        </main>

        {/* Footer with gradient numbers, social icons & copyright */}
        <Footer totalStories={stories.length || 1600} />
      </div>

      <StoryModal
        story={modalData?.story ?? null}
        displayTitle={modalData?.title ?? ''}
        displayContent={modalData?.content ?? ''}
        onClose={() => setModalData(null)}
      />
    </div>
  );
}