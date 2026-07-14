from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    groq_api_key: str = "your_groq_api_key_here"
    # gemma2-9b-it (originally specified) and llama-3.3-70b-versatile were
    # both since deprecated by Groq. Defaults updated to their current
    # recommended replacements - see https://console.groq.com/docs/deprecations
    # and override via .env if Groq's lineup has moved on again by the time
    # you're reading this.
    groq_model_primary: str = "openai/gpt-oss-20b"
    groq_model_context: str = "openai/gpt-oss-120b"
    database_url: str = "postgresql+psycopg2://hcp_user:hcp_pass@localhost:5432/hcp_crm"
    frontend_origin: str = "http://localhost:5173"

    class Config:
        env_file = ".env"


settings = Settings()
