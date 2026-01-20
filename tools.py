from langchain.tools import tool
from sqlalchemy.orm import Session
from db import SessionLocal, Interaction

@tool
def log_interaction(hcp_name: str, date: str, topics: str, notes: str, sentiment: str):
    """Log a new HCP interaction"""
    db: Session = SessionLocal()
    interaction = Interaction(
        hcp_name=hcp_name,
        date=date,
        topics=topics,
        notes=notes,
        sentiment=sentiment
    )
    db.add(interaction)
    db.commit()
    return f"Interaction logged for {hcp_name}"


@tool
def edit_interaction(interaction_id: int, field: str, new_value: str):
    """Edit an existing interaction"""
    db: Session = SessionLocal()
    record = db.query(Interaction).filter(Interaction.id == interaction_id).first()
    if not record:
        return "Interaction not found"
    setattr(record, field, new_value)
    db.commit()
    return "Interaction updated"


@tool
def summarize_notes(notes: str):
    """Summarize notes"""
    return notes[:150] + "..."


@tool
def extract_entities(text: str):
    """Extract key entities"""
    return "Extracted: HCP name, product, sentiment"


@tool
def recommend_followup(sentiment: str):
    """Recommend follow-up action"""
    if sentiment.lower() == "positive":
        return "Send brochure and schedule next meeting"
    if sentiment.lower() == "negative":
        return "Arrange clarification meeting"
    return "No immediate action"
