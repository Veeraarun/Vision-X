import os

from dotenv import load_dotenv
from pydantic_settings import BaseSettings, SettingsConfigDict

load_dotenv()


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )
    project_name: str = "Vision-X"
    gemini_api_key: str | None = None


settings = Settings()
GEMINI_API_KEY = settings.gemini_api_key or os.getenv("GEMINI_API_KEY")