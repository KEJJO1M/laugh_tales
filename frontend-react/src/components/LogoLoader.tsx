import { useEffect, useState } from 'react';

// Change loading duration here (1000 ms = 1 second)
const FADE_START_MS = 950;
const LOAD_DONE_MS = 1350;

interface LogoLoaderProps {
  onFinish: () => void;
}

// Clean intro loader: ONLY the animated MJ hexagon logo (no extra words)
export default function LogoLoader({ onFinish }: LogoLoaderProps) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), FADE_START_MS);
    const doneTimer = setTimeout(onFinish, LOAD_DONE_MS);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onFinish]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black transition-opacity duration-400 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Pure MJ hexagon SVG drawing itself on black */}
      <svg viewBox="0 0 400 400" className="w-44 h-44 sm:w-56 sm:h-56" fill="none">
        <polygon
          pathLength={1}
          points="200,45 334,122 334,278 200,355 66,278 66,122"
          stroke="#FFFFFF"
          strokeWidth="16"
          strokeLinejoin="miter"
          className="mj-draw-hex"
        />
        <path
          pathLength={1}
          d="M116 258 L116 142 L166 218 L216 142 L216 226"
          stroke="#FFFFFF"
          strokeWidth="26"
          strokeLinecap="square"
          strokeLinejoin="miter"
          className="mj-draw-m"
        />
        <path
          pathLength={1}
          d="M210 144 L276 144 L276 228 C276 270 236 286 202 276 C188 272 178 264 172 254"
          stroke="#FFFFFF"
          strokeWidth="26"
          strokeLinecap="square"
          strokeLinejoin="miter"
          className="mj-draw-j"
        />
      </svg>
    </div>
  );
}