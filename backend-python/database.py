import os
import psycopg2
from psycopg2.extras import RealDictCursor
from dotenv import load_dotenv

# Load database credentials from the root .env file
load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))


def get_connection():
    """Creates and returns a PostgreSQL connection using RealDictCursor."""
    return psycopg2.connect(
        host=os.getenv("DB_HOST", "localhost"),
        port=os.getenv("DB_PORT", "5432"),
        dbname=os.getenv("DB_NAME", "laugh_tales"),
        user=os.getenv("DB_USER", "postgres"),
        password=os.getenv("DB_PASSWORD", ""),
        cursor_factory=RealDictCursor,
    )