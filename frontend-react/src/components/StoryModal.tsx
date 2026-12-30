import type { Story } from '../types/story';

interface StoryModalProps {
  story: Story | null;
  displayTitle: string;
  displayContent: string;
  onClose: () => void;
}

// Distraction-free reading popup when a user clicks "Read in full view"
export default function StoryModal({
  story,
  displayTitle,
  displayContent,
  onClose,
}: StoryModalProps) {
  if (!story) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 p-4"
      onClick={onClose}
    >
      {/* Stop click from bubbling so clicking inside the card keeps it open */}
      <div
        className="w-full max-w-xl rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-black p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-wider px-2 py-0.5 rounded bg-black text-white dark:bg-white dark:text-black">
              {story.category}
            </span>
            <p className="mt-1 text-xs text-neutral-500">
              {story.era} • {story.origin}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-sm px-2.5 py-1 rounded-full border border-neutral-400 dark:border-neutral-600"
            aria-label="Close story modal"
          >
            ✕
          </button>
        </div>

        <h2 className="mt-4 text-2xl font-bold">{displayTitle}</h2>
        <p className="mt-3 text-base leading-relaxed text-neutral-800 dark:text-neutral-200">
          {displayContent}
        </p>
      </div>
    </div>
  );
}