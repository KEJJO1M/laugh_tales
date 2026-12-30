from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from database import get_connection
from models import StoryCreate, CommentCreate

# Initialize the FastAPI server
app = FastAPI(title="Laugh Tales API", version="1.0.0")

# Allow React (5173) and Vue (5174) frontends to call this API freely
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# Simple health check route
@app.get("/")
def root():
    return {"message": "Laugh Tales Python API is running!", "credit": "KEJJO2026"}


# Fetch all stories ordered newest first
@app.get("/stories")
def list_stories():
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute("SELECT * FROM stories ORDER BY id ASC;")
            return cur.fetchall()


# Add a new story to PostgreSQL
@app.post("/stories")
def create_story(story: StoryCreate):
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                """
                INSERT INTO stories (title, category, era, origin, content)
                VALUES (%s, %s, %s, %s, %s)
                RETURNING *;
                """,
                (story.title, story.category, story.era, story.origin, story.content),
            )
            new_story = cur.fetchone()
            conn.commit()
            return new_story


# Increase the like counter on a specific story
@app.post("/stories/{story_id}/like")
def like_story(story_id: int):
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                "UPDATE stories SET likes = likes + 1 WHERE id = %s RETURNING likes;",
                (story_id,),
            )
            row = cur.fetchone()
            if not row:
                raise HTTPException(status_code=404, detail="Story not found")
            conn.commit()
            return row


# List comments for a single story
@app.get("/stories/{story_id}/comments")
def list_comments(story_id: int):
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                "SELECT * FROM comments WHERE story_id = %s ORDER BY created_at DESC;",
                (story_id,),
            )
            return cur.fetchall()


# Post a new comment below a story
@app.post("/stories/{story_id}/comments")
def add_comment(story_id: int, comment: CommentCreate):
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                """
                INSERT INTO comments (story_id, author_name, body)
                VALUES (%s, %s, %s)
                RETURNING *;
                """,
                (story_id, comment.author_name, comment.body),
            )
            row = cur.fetchone()
            conn.commit()
            return row