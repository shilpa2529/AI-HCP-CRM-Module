from langchain_groq import ChatGroq

from app.config import settings

# Primary conversational / tool-calling model - fast, cheap, used for the
# turn-by-turn chat + tool routing loop.
# Model comes from GROQ_MODEL_PRIMARY (see config.py/.env for current default
# and why it's no longer gemma2-9b-it, which Groq deprecated).
primary_llm = ChatGroq(
    api_key=settings.groq_api_key,
    model=settings.groq_model_primary,
    temperature=0.2,
)

# Larger-context model, used when a step needs to reason over a longer
# transcript/voice-note or produce richer follow-up suggestions.
# Model comes from GROQ_MODEL_CONTEXT (see config.py/.env for current default
# and why it's no longer llama-3.3-70b-versatile, which Groq also deprecated).
context_llm = ChatGroq(
    api_key=settings.groq_api_key,
    model=settings.groq_model_context,
    temperature=0.3,
)
