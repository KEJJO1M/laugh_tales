import type { StoryCategory } from '../types/story';

// Ordered list of filter buttons shown above the story grid
const CATEGORIES: StoryCategory[] = [
  'All',
  'Joke',
  'Funny Story',
  'Myth',
  'Legend',
  'Mystery',
  'Fact',
  'Traditional Tale',
  'Discovery',
];

interface CategoryFilterProps {
  selected: StoryCategory;
  onSelect: (category: StoryCategory) => void;
}

// Horizontal row of category filter pills
export default function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 pb-6 flex flex-wrap justify-center gap-2">
      {CATEGORIES.map((category) => {
        const isActive = selected === category;
        return (
          <button
            key={category}
            onClick={() => onSelect(category)}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-full border transition ${
              isActive
                ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                : 'border-neutral-300 dark:border-neutral-700 hover:border-black dark:hover:border-white'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}