// All allowed content categories on Laugh Tales
export type StoryCategory =
  | 'All'
  | 'Joke'
  | 'Funny Story'
  | 'Myth'
  | 'Legend'
  | 'Mystery'
  | 'Fact'
  | 'Traditional Tale'
  | 'Discovery';

// Structure of a single reader comment below a story
export interface StoryComment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

// Structure of a single story card item
export interface Story {
  id: number;
  title: string;
  category: Exclude<StoryCategory, 'All'>;
  era: string;       // Example: "1900 BCE (Before Christ)" or "1932 CE"
  origin: string;    // Country or ancient civilization
  content: string;   // Original story text in English
  likes: number;
}

// Structure of a language option in the per-story switcher
export interface LanguageOption {
  code: string;      // ISO 639-1 language code (e.g., "rw", "fr", "ar")
  name: string;      // Language name displayed to the user
}