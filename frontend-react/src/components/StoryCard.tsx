import { useState, type FormEvent } from 'react';
import type { Story, StoryComment } from '../types/story';
import { WORLD_LANGUAGES } from '../data/languages';
import { translateText } from '../services/api';
import { buildShareLinks, readStorage, writeStorage } from '../utils/helpers';

interface StoryCardProps {
  story: Story;
  onOpenModal: (story: Story, title: string, content: string) => void;
}

// Single story card with language switcher, likes, comments, and friend share menu
export default function StoryCard({ story, onOpenModal }: StoryCardProps) {
  // Language translation state for this specific story
  const [lang, setLang] = useState('en');
  const [shownTitle, setShownTitle] = useState(story.title);
  const [shownContent, setShownContent] = useState(story.content);
  const [translating, setTranslating] = useState(false);
  const [langError, setLangError] = useState('');

  // Real likes starting from 0 (fresh storage keys reset any old test numbers)
  const likeKey = `lt_real_likes_${story.id}`;
  const likedKey = `lt_real_liked_${story.id}`;
  const [likes, setLikes] = useState<number>(() => readStorage(likeKey, story.likes));
  const [hasLiked, setHasLiked] = useState<boolean>(() => readStorage(likedKey, false));

  // Real comments starting from empty list
  const commentKey = `lt_real_comments_${story.id}`;
  const [comments, setComments] = useState<StoryComment[]>(() => readStorage(commentKey, []));
  const [showComments, setShowComments] = useState(false);
  const [author, setAuthor] = useState('');
  const [commentText, setCommentText] = useState('');

  // Share dropdown state
  const [showShare, setShowShare] = useState(false);
  const [copied, setCopied] = useState(false);

  // Translates title first, then content to avoid API rate limits
  const handleLanguageChange = async (newLang: string) => {
    setLang(newLang);
    setLangError('');

    if (newLang === 'en') {
      setShownTitle(story.title);
      setShownContent(story.content);
      return;
    }

    setTranslating(true);
    try {
      const newTitle = await translateText(story.title, newLang);
      const newContent = await translateText(story.content, newLang);
      setShownTitle(newTitle);
      setShownContent(newContent);
    } catch {
      // If all free translators fail, safely keep the English story
      setLangError('Could not translate right now. Showing English.');
      setShownTitle(story.title);
      setShownContent(story.content);
    } finally {
      setTranslating(false);
    }
  };

  // Toggles Like / Unlike for this story
  const handleLike = () => {
    const nextLiked = !hasLiked;
    const nextLikes = nextLiked ? likes + 1 : Math.max(0, likes - 1);
    setHasLiked(nextLiked);
    setLikes(nextLikes);
    writeStorage(likedKey, nextLiked);
    writeStorage(likeKey, nextLikes);
  };

  // Adds a new reader comment under this story
  const handleAddComment = (e: FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newComment: StoryComment = {
      id: Date.now().toString(),
      author: author.trim() || 'Guest Reader',
      text: commentText.trim(),
      createdAt: new Date().toLocaleDateString(),
    };

    const updated = [newComment, ...comments];
    setComments(updated);
    writeStorage(commentKey, updated);
    setCommentText('');
  };

  // Copies the story text so users can paste it anywhere for friends
  const handleCopy = async () => {
    await navigator.clipboard.writeText(
      `${shownTitle} (${story.era})\n\n${shownContent}\n\n— Read free on Laugh Tales`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const shareLinks = buildShareLinks(shownTitle, shownContent);

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:border-black dark:hover:border-white">
      {/* Top row: Category/Era metadata on left + Language switcher on right */}
      <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-neutral-200 dark:border-neutral-800">
        <div>
          <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-black text-white dark:bg-white dark:text-black">
            {story.category}
          </span>
          <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
            {story.era} • {story.origin}
          </p>
        </div>

        {/* Per-story language selector (all world languages) */}
        <label className="flex items-center gap-1 text-xs">
          <span aria-hidden="true">🌐</span>
          <select
            value={lang}
            onChange={(e) => handleLanguageChange(e.target.value)}
            aria-label={`Choose language for ${story.title}`}
            className="max-w-[140px] rounded-md border border-neutral-300 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-900 px-2 py-1 text-xs text-black dark:text-white outline-none"
          >
            {WORLD_LANGUAGES.map((item) => (
              <option key={item.code} value={item.code}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Main story title and body */}
      <div className="py-4 flex-1">
        <h2 className="text-lg font-bold leading-snug">{shownTitle}</h2>
        <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
          {translating ? 'Translating story...' : shownContent}
        </p>
        {langError && <p className="mt-2 text-xs text-red-500">{langError}</p>}

        <button
          onClick={() => onOpenModal(story, shownTitle, shownContent)}
          className="mt-3 text-xs font-semibold underline hover:opacity-70"
        >
          Read in full view
        </button>
      </div>

      {/* Action bar below story: Like, Comment, Share */}
      <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs font-medium">
        <button
          onClick={handleLike}
          className={`px-2.5 py-1 rounded-full border transition ${
            hasLiked
              ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
              : 'border-neutral-300 dark:border-neutral-700 hover:border-black dark:hover:border-white'
          }`}
        >
          {hasLiked ? '♥' : '♡'} Like ({likes})
        </button>

        <button
          onClick={() => setShowComments((prev) => !prev)}
          className="px-2.5 py-1 rounded-full border border-neutral-300 dark:border-neutral-700 hover:border-black dark:hover:border-white transition"
        >
          💬 Comment ({comments.length})
        </button>

        <button
          onClick={() => setShowShare((prev) => !prev)}
          className="px-2.5 py-1 rounded-full border border-neutral-300 dark:border-neutral-700 hover:border-black dark:hover:border-white transition"
        >
          ↗ Share
        </button>
      </div>

      {/* Friend share panel (WhatsApp, X, Facebook, Copy) */}
      {showShare && (
        <div className="mt-3 p-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 flex flex-wrap gap-2 text-xs">
          <a
            href={shareLinks.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="px-2.5 py-1 rounded border border-neutral-400 dark:border-neutral-600 hover:underline"
          >
            WhatsApp
          </a>
          <a
            href={shareLinks.twitter}
            target="_blank"
            rel="noreferrer"
            className="px-2.5 py-1 rounded border border-neutral-400 dark:border-neutral-600 hover:underline"
          >
            X / Twitter
          </a>
          <a
            href={shareLinks.facebook}
            target="_blank"
            rel="noreferrer"
            className="px-2.5 py-1 rounded border border-neutral-400 dark:border-neutral-600 hover:underline"
          >
            Facebook
          </a>
          <button
            onClick={handleCopy}
            className="px-2.5 py-1 rounded bg-black text-white dark:bg-white dark:text-black"
          >
            {copied ? 'Copied!' : 'Copy Story'}
          </button>
        </div>
      )}

      {/* Expandable comments section below the story */}
      {showComments && (
        <div className="mt-3 pt-3 border-t border-neutral-200 dark:border-neutral-800 space-y-3">
          <form onSubmit={handleAddComment} className="space-y-2">
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Your name (optional)"
              className="w-full px-2.5 py-1.5 text-xs rounded border border-neutral-300 dark:border-neutral-700 bg-transparent outline-none"
            />
            <div className="flex gap-2">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Write a comment..."
                className="flex-1 px-2.5 py-1.5 text-xs rounded border border-neutral-300 dark:border-neutral-700 bg-transparent outline-none"
              />
              <button
                type="submit"
                className="px-3 py-1.5 text-xs font-semibold rounded bg-black text-white dark:bg-white dark:text-black"
              >
                Post
              </button>
            </div>
          </form>

          {comments.length === 0 ? (
            <p className="text-xs text-neutral-500">No comments yet. Be the first!</p>
          ) : (
            <ul className="space-y-2 max-h-40 overflow-y-auto">
              {comments.map((c) => (
                <li
                  key={c.id}
                  className="text-xs p-2 rounded bg-neutral-100 dark:bg-neutral-900"
                >
                  <div className="flex justify-between font-semibold">
                    <span>{c.author}</span>
                    <span className="text-neutral-500 font-normal">{c.createdAt}</span>
                  </div>
                  <p className="mt-1 text-neutral-700 dark:text-neutral-300">{c.text}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </article>
  );
}