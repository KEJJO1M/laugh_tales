import { useEffect, useState } from 'react';

// =========================================================
// CHANGE TYPING SPEED HERE (located in src/components/Hero.tsx)
// Smaller number = faster typing  |  Larger number = slower
// =========================================================
const TYPING_SPEED_MS = 28;
const QUOTE_TEXT = 'laughing and happiness increase the life times';

// Real free photo of a group of friends laughing together with a tablet (Pexels)
// Your chosen Home photo (replaces the previous one)
const REAL_GROUP_PHOTO = '/laugh-tales-friends.png';
// Home section: clean non-bold monospace typing quote + real group photo
export default function Hero() {
  const [typedQuote, setTypedQuote] = useState('');

  // Types out the quote quickly letter by letter, pauses, then repeats
  useEffect(() => {
    let index = 0;
    let timer: ReturnType<typeof setTimeout>;

    const typeNext = () => {
      if (index <= QUOTE_TEXT.length) {
        setTypedQuote(QUOTE_TEXT.slice(0, index));
        index++;
        timer = setTimeout(typeNext, TYPING_SPEED_MS);
      } else {
        timer = setTimeout(() => {
          index = 0;
          typeNext();
        }, 3000);
      }
    };

    typeNext();
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="home"
      className="max-w-6xl mx-auto px-4 pt-10 pb-8 grid gap-8 md:grid-cols-2 items-center"
    >
      {/* Left side: Heading + clean non-bold monospace typing quote */}
      <div className="space-y-5">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
          Welcome to Laugh Tales
        </h1>

        {/* Regular (NOT bold) monospace typing quote — matches your reference style */}
                {/* Non-bold monospace typing quote wrapped inside quotation marks */}
        <p className="font-mono font-normal text-lg sm:text-2xl tracking-wide leading-relaxed min-h-[3.5rem] text-neutral-800 dark:text-neutral-200">
          &ldquo;{typedQuote}
          <span className="typing-cursor" aria-hidden="true" />
          &rdquo;
        </p>
        <a
          href="#stories"
          className="inline-block px-5 py-2.5 text-sm font-semibold rounded-full bg-black text-white dark:bg-white dark:text-black hover:scale-105 transition"
        >
          Read Stories ↓
        </a>
      </div>

      {/* Right side: Real photograph (NO text overlay on top of the image) */}
      <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
          src={REAL_GROUP_PHOTO}
          alt="Friends laughing joyfully together"
          className="w-full h-72 sm:h-96 object-cover object-top"
        />
      </div>
    </section>
  );
}