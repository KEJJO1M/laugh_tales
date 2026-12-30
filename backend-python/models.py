from pydantic import BaseModel


# Schema for creating a new story
class StoryCreate(BaseModel):
    title: str
    category: str
    era: str
    origin: str
    content: str


# Schema for posting a comment below a story
class CommentCreate(BaseModel):
    author_name: str = "Guest Reader"
    body: str