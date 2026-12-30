// =========================================================
// Reusable JavaScript helpers for Laugh Tales
// =========================================================

// Safely reads JSON data from browser localStorage
export function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

// Safely saves JSON data to browser localStorage
export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors silently
  }
}

// Builds ready-to-share links for friends (WhatsApp, X/Twitter, Facebook)
export function buildShareLinks(title, content) {
  const url = encodeURIComponent(window.location.href);
  const text = encodeURIComponent(`${title} — ${content.slice(0, 140)}...`);

  return {
    whatsapp: `https://wa.me/?text=${text}%20${url}`,
    twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
  };
}