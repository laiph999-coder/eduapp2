# Math Exam Generator

Ứng dụng tạo đề thi Toán - Hàm số bậc hai & Bất phương trình bậc hai.

## Tech Stack

- **Backend**: Python + FastAPI
- **Frontend**: React + Material UI
- **Deployment**: Docker + Docker Compose

## Features

- Chọn chủ đề toán học (4 chủ đề)
- Chọn loại câu hỏi: Trắc nghiệm (MCQ), Đúng/Sai, Tự luận
- Chọn độ khó: Dễ, Trung bình, Khó
- Tạo đề thi ngẫu nhiên
- Kiểm tra đáp án trực tiếp
- Xem lời giải & giải thích

## Quick Start

### With Docker Compose (recommended)

```bash
docker-compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

### Manual Setup

#### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

#### Frontend
```bash
cd frontend
npm install
npm start
```

## Topics

1. **Khái niệm cơ bản về hàm số và đồ thị**
2. **Hàm số bậc 2, đồ thị hàm số bậc 2 và ứng dụng**
3. **Dấu của tam thức bậc hai và bất phương trình bậc hai**
4. **Phương trình quy về phương trình bậc hai**
