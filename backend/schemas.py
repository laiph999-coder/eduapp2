from pydantic import BaseModel
from typing import Optional, Any


class TopicOut(BaseModel):
    id: int
    name: str
    description: Optional[str] = None
    icon: Optional[str] = None

    class Config:
        from_attributes = True


class QuestionOut(BaseModel):
    id: int
    topic_id: int
    question_type: str
    difficulty: str
    content: str
    options: Optional[Any] = None
    correct_answer: Optional[Any] = None
    explanation: Optional[str] = None
    image_url: Optional[str] = None

    class Config:
        from_attributes = True


class QuestionFilter(BaseModel):
    topic_id: Optional[int] = None
    question_type: Optional[str] = None
    difficulty: Optional[str] = None
    count: int = 5


class ExamGenerateRequest(BaseModel):
    topic_id: Optional[int] = None
    question_type: Optional[str] = None
    difficulty: Optional[str] = None
    count: int = 5


class ProblemSpec(BaseModel):
    topic_id: Optional[int] = None
    question_type: Optional[str] = None
    difficulty: Optional[str] = None


class CustomExamRequest(BaseModel):
    problems: list[ProblemSpec]


class QuestionBriefOut(BaseModel):
    id: int
    topic_id: int
    question_type: str
    difficulty: str
    content: str
    options: Optional[Any] = None
    image_url: Optional[str] = None

    class Config:
        from_attributes = True


class ExamOut(BaseModel):
    questions: list[QuestionOut]
    total: int
    filters_applied: dict


class CustomExamOut(BaseModel):
    questions: list[QuestionBriefOut]
    total: int
