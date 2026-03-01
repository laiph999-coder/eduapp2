from sqlalchemy import Column, Integer, String, Text, JSON
from database import Base


class Topic(Base):
    __tablename__ = "topics"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(255), nullable=False, unique=True)
    description = Column(Text, nullable=True)
    icon = Column(String(50), nullable=True)


class Question(Base):
    __tablename__ = "questions"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    topic_id = Column(Integer, nullable=False, index=True)
    question_type = Column(String(20), nullable=False, index=True)  # mcq, true_false, essay
    difficulty = Column(String(20), nullable=False, index=True)  # easy, medium, hard
    content = Column(Text, nullable=False)
    options = Column(JSON, nullable=True)  # For MCQ: list of {label, text}; For T/F: list of {label, statement}
    correct_answer = Column(JSON, nullable=True)  # MCQ: "A"; T/F: {"a": true, "b": false, ...}; Essay: solution text
    explanation = Column(Text, nullable=True)
    image_url = Column(String(500), nullable=True)
