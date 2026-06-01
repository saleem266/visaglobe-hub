import json

from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

DEFAULT_CORS = [
    "http://localhost:3000",
    "http://localhost:3001",
    "http://localhost:3002",
    "http://localhost:3003",
    "http://localhost:3004",
    "http://localhost:3005",
]


class Settings(BaseSettings):
    DATABASE_URL: str = "sqlite+aiosqlite:///./visaglobe.db"
    API_PREFIX: str = "/api"
    CORS_ORIGINS: list[str] = DEFAULT_CORS

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    @field_validator("CORS_ORIGINS", mode="before")
    @classmethod
    def parse_cors_origins(cls, value: object) -> object:
        if isinstance(value, str):
            return json.loads(value)
        return value


settings = Settings()
