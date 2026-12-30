-- =========================================================
-- Laugh Tales PostgreSQL Database Schema
-- Stores stories, likes, comments, and contact messages
-- =========================================================

-- Main table for all stories, jokes, myths, facts, and discoveries
CREATE TABLE IF NOT EXISTS stories (
    id SERIAL PRIMARY KEY,                 -- Unique ID for each story
    title VARCHAR(200) NOT NULL,           -- Story headline
    category VARCHAR(50) NOT NULL,         -- e.g., Joke, Myth, Mystery, Fact
    era VARCHAR(80) NOT NULL,              -- e.g., 1900 BCE, 600 BCE, Modern
    origin VARCHAR(100) NOT NULL,          -- Country or ancient civilization
    content TEXT NOT NULL,                 -- Full story text
    likes INTEGER DEFAULT 0,               -- Total likes count
    created_at TIMESTAMP DEFAULT NOW()     -- When the story was added
);

-- Table for reader comments below each story
CREATE TABLE IF NOT EXISTS comments (
    id SERIAL PRIMARY KEY,                 -- Unique ID for each comment
    story_id INTEGER REFERENCES stories(id) ON DELETE CASCADE,
    author_name VARCHAR(80) NOT NULL,      -- Reader's name or nickname
    body TEXT NOT NULL,                    -- Comment text
    created_at TIMESTAMP DEFAULT NOW()     -- When the comment was posted
);

-- Table for contact or feedback messages sent via PHP
CREATE TABLE IF NOT EXISTS contact_messages (
    id SERIAL PRIMARY KEY,
    sender_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);