from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_prefix="SENTINELAI_", env_file=".env", extra="ignore")

    api_title: str = "SentinelAI API"
    api_version: str = "0.1.0"
    cors_allow_origins: str = "*"

    # Default to SQLite for local dev; set to Postgres in production.
    # Example Postgres URL: postgresql+psycopg://sentinelai:sentinelai@localhost:5432/sentinelai
    database_url: str = "sqlite:///./sentinelai.db"

    # RAG / Vector DB (Chroma)
    chroma_path: str = "./chroma"
    chroma_collection: str = "sentinelai_kb"


settings = Settings()
