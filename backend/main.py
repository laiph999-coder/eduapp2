from __future__ import annotations

from typing import Optional
from fastapi import FastAPI, Depends, Query, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from sqlalchemy import func
import random
import os

from database import engine, Base, get_db
from models import Topic, Question
from schemas import TopicOut, QuestionOut, ExamGenerateRequest, ExamOut, CustomExamRequest, CustomExamOut, QuestionBriefOut
from seed_data import seed_database

# Create tables and seed
Base.metadata.create_all(bind=engine)
seed_database()

app = FastAPI(
    title="Math Exam Generator",
    description="API for generating math exam questions on quadratic functions",
    version="1.0.0",
)

IMAGES_DIR = os.path.join(os.path.dirname(__file__), 'static', 'images')

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ─── Image serving ────────────────────────────────────────
@app.get("/api/images/{filename}")
def get_image(filename: str):
    filepath = os.path.join(IMAGES_DIR, filename)
    if not os.path.isfile(filepath):
        raise HTTPException(status_code=404, detail="Image not found")
    return FileResponse(filepath)


# ─── Topics ───────────────────────────────────────────────
@app.get("/api/topics", response_model=list[TopicOut])
def get_topics(db: Session = Depends(get_db)):
    return db.query(Topic).all()


@app.get("/api/topics/{topic_id}", response_model=TopicOut)
def get_topic(topic_id: int, db: Session = Depends(get_db)):
    topic = db.query(Topic).filter(Topic.id == topic_id).first()
    if not topic:
        raise HTTPException(status_code=404, detail="Topic not found")
    return topic


# ─── Question types & difficulties ───────────────────────
@app.get("/api/question-types")
def get_question_types():
    return [
        {"value": "mcq", "label": "Trắc nghiệm (MCQ)", "icon": "☑️"},
        {"value": "true_false", "label": "Đúng/Sai (True/False)", "icon": "✅"},
        {"value": "essay", "label": "Tự luận (Essay)", "icon": "✍️"},
    ]


@app.get("/api/difficulties")
def get_difficulties():
    return [
        {"value": "easy", "label": "Dễ", "color": "#4caf50"},
        {"value": "medium", "label": "Trung bình", "color": "#ff9800"},
        {"value": "hard", "label": "Khó", "color": "#f44336"},
    ]


# ─── Questions ────────────────────────────────────────────
@app.get("/api/questions", response_model=list[QuestionOut])
def get_questions(
    topic_id: Optional[int] = Query(None),
    question_type: Optional[str] = Query(None),
    difficulty: Optional[str] = Query(None),
    db: Session = Depends(get_db),
):
    query = db.query(Question)
    if topic_id:
        query = query.filter(Question.topic_id == topic_id)
    if question_type:
        query = query.filter(Question.question_type == question_type)
    if difficulty:
        query = query.filter(Question.difficulty == difficulty)
    return query.all()


@app.get("/api/questions/{question_id}", response_model=QuestionOut)
def get_question(question_id: int, db: Session = Depends(get_db)):
    q = db.query(Question).filter(Question.id == question_id).first()
    if not q:
        raise HTTPException(status_code=404, detail="Question not found")
    return q


# ─── Exam generation ─────────────────────────────────────
@app.post("/api/generate-exam", response_model=ExamOut)
def generate_exam(req: ExamGenerateRequest, db: Session = Depends(get_db)):
    query = db.query(Question)

    filters = {}
    if req.topic_id:
        query = query.filter(Question.topic_id == req.topic_id)
        filters["topic_id"] = req.topic_id
    if req.question_type:
        query = query.filter(Question.question_type == req.question_type)
        filters["question_type"] = req.question_type
    if req.difficulty:
        query = query.filter(Question.difficulty == req.difficulty)
        filters["difficulty"] = req.difficulty

    all_questions = query.all()
    count = min(req.count, len(all_questions))
    selected = random.sample(all_questions, count) if count > 0 else []

    return ExamOut(
        questions=selected,
        total=len(selected),
        filters_applied=filters,
    )


# ─── Custom exam generation (per-problem specs) ──────────
@app.post("/api/generate-exam-custom", response_model=CustomExamOut)
def generate_exam_custom(req: CustomExamRequest, db: Session = Depends(get_db)):
    selected = []
    used_ids = set()

    for spec in req.problems:
        query = db.query(Question)
        if spec.topic_id:
            query = query.filter(Question.topic_id == spec.topic_id)
        if spec.question_type:
            query = query.filter(Question.question_type == spec.question_type)
        if spec.difficulty:
            query = query.filter(Question.difficulty == spec.difficulty)

        # Exclude already selected questions
        if used_ids:
            query = query.filter(~Question.id.in_(used_ids))

        candidates = query.all()
        if candidates:
            pick = random.choice(candidates)
            selected.append(pick)
            used_ids.add(pick.id)
        else:
            # Fallback: allow duplicates if no unique match
            query2 = db.query(Question)
            if spec.topic_id:
                query2 = query2.filter(Question.topic_id == spec.topic_id)
            if spec.question_type:
                query2 = query2.filter(Question.question_type == spec.question_type)
            if spec.difficulty:
                query2 = query2.filter(Question.difficulty == spec.difficulty)
            candidates2 = query2.all()
            if candidates2:
                selected.append(random.choice(candidates2))
            else:
                # Last resort: pick any question
                any_q = db.query(Question).all()
                if any_q:
                    selected.append(random.choice(any_q))

    return CustomExamOut(questions=selected, total=len(selected))


# ─── Stats ────────────────────────────────────────────────
@app.get("/api/stats")
def get_stats(db: Session = Depends(get_db)):
    total = db.query(Question).count()
    by_topic = (
        db.query(Question.topic_id, func.count(Question.id))
        .group_by(Question.topic_id)
        .all()
    )
    by_type = (
        db.query(Question.question_type, func.count(Question.id))
        .group_by(Question.question_type)
        .all()
    )
    by_difficulty = (
        db.query(Question.difficulty, func.count(Question.id))
        .group_by(Question.difficulty)
        .all()
    )
    return {
        "total_questions": total,
        "by_topic": {str(t): c for t, c in by_topic},
        "by_type": {t: c for t, c in by_type},
        "by_difficulty": {d: c for d, c in by_difficulty},
    }


# ─── Available counts (for UI badges) ────────────────────
@app.get("/api/available-counts")
def get_available_counts(
    topic_id: Optional[int] = Query(None),
    question_type: Optional[str] = Query(None),
    difficulty: Optional[str] = Query(None),
    db: Session = Depends(get_db),
):
    query = db.query(Question)
    if topic_id:
        query = query.filter(Question.topic_id == topic_id)
    if question_type:
        query = query.filter(Question.question_type == question_type)
    if difficulty:
        query = query.filter(Question.difficulty == difficulty)
    return {"count": query.count()}
