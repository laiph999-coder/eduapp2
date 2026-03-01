"""Seed data extracted from the exam PDF document."""

from database import SessionLocal, engine, Base
from models import Topic, Question


def seed_database():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    # Check if already seeded
    if db.query(Topic).count() > 0:
        print("Database already seeded.")
        db.close()
        return

    # ===================== TOPICS =====================
    topics = [
        Topic(
            id=1,
            name="Khái niệm cơ bản về hàm số và đồ thị",
            description="Các khái niệm cơ bản về hàm số, tập xác định, tập giá trị và đồ thị hàm số",
            icon="📐",
        ),
        Topic(
            id=2,
            name="Hàm số bậc 2, đồ thị hàm số bậc 2 và ứng dụng",
            description="Hàm số bậc hai y = ax² + bx + c, parabol, đỉnh, trục đối xứng, tính đơn điệu, cực trị và ứng dụng",
            icon="📈",
        ),
        Topic(
            id=3,
            name="Dấu của tam thức bậc hai và bất phương trình bậc hai",
            description="Xét dấu tam thức bậc hai, giải bất phương trình bậc hai một ẩn và ứng dụng thực tiễn",
            icon="🔢",
        ),
        Topic(
            id=4,
            name="Phương trình quy về phương trình bậc hai",
            description="Các bài toán phương trình quy về bậc hai, bài toán thực tế ứng dụng phương trình bậc hai",
            icon="🧮",
        ),
    ]
    db.add_all(topics)
    db.flush()

    # ===================== QUESTIONS =====================
    questions = [
        # ==========================================================
        # TOPIC 1: Khái niệm cơ bản về hàm số và đồ thị
        # ==========================================================

        # --- MCQ - Medium (Câu 1-12) ---

        # Câu 1
        Question(
            topic_id=1,
            question_type="mcq",
            difficulty="medium",
            content="Trong các công thức dưới đây, công thức nào được xem là công thức của một hàm số y theo biến x?",
            options=[
                {"label": "A", "text": "x² + y² - 30 = 0"},
                {"label": "B", "text": "x² - 3y + 1 = 0"},
                {"label": "C", "text": "y = x²"},
                {"label": "D", "text": "(1 - y)(x + y) = x"},
            ],
            correct_answer="C",
            explanation="Chỉ có C xác định y duy nhất theo x: y = x². Các đáp án khác không xác định y duy nhất theo x.",
        ),
        # Câu 2
        Question(
            topic_id=1,
            question_type="mcq",
            difficulty="medium",
            content="Trong các hàm số sau, hàm số nào có tập xác định là ℝ?",
            options=[
                {"label": "A", "text": "y = x³ + 2x - 1"},
                {"label": "B", "text": "y = (x² + 2)/x"},
                {"label": "C", "text": "y = (x² + 2)/(3x)"},
                {"label": "D", "text": "y = (x² + 1)/(x - 1)"},
            ],
            correct_answer="A",
            explanation="y = x³ + 2x - 1 là hàm đa thức, xác định với mọi x ∈ ℝ. Các hàm còn lại có mẫu chứa x nên loại trừ một số giá trị.",
        ),
        # Câu 3
        Question(
            topic_id=1,
            question_type="mcq",
            difficulty="medium",
            content="Tập xác định của hàm số y = (x + 1)/(x - 1) là:",
            options=[
                {"label": "A", "text": "ℝ \\ {1}"},
                {"label": "B", "text": "ℝ \\ {-1}"},
                {"label": "C", "text": "ℝ \\ {1}"},
                {"label": "D", "text": "(1; +∞)"},
            ],
            correct_answer="A",
            explanation="Mẫu số x - 1 ≠ 0 ⟹ x ≠ 1. Vậy TXĐ: D = ℝ \\ {1}.",
        ),
        # Câu 4
        Question(
            topic_id=1,
            question_type="mcq",
            difficulty="medium",
            content="Tập xác định của hàm số y = (x² + 2)/(x - 3)² là:",
            options=[
                {"label": "A", "text": "(-∞; 3)"},
                {"label": "B", "text": "(3; +∞)"},
                {"label": "C", "text": "ℝ \\ {3}"},
                {"label": "D", "text": "ℝ"},
            ],
            correct_answer="C",
            explanation="Mẫu số (x - 3)² ≠ 0 ⟹ x ≠ 3. Vậy TXĐ: D = ℝ \\ {3}.",
        ),
        # Câu 5
        Question(
            topic_id=1,
            question_type="mcq",
            difficulty="medium",
            content="Tập xác định của hàm số y = (x² - 3)/(x² - 5x - 6) là:",
            options=[
                {"label": "A", "text": "D = ℝ \\ {-1; 6}"},
                {"label": "B", "text": "D = ℝ \\ {-1; 6}"},
                {"label": "C", "text": "D = {-1; 6}"},
                {"label": "D", "text": "D = {-1; 6}"},
            ],
            correct_answer="A",
            explanation="Mẫu số x² - 5x - 6 = (x + 1)(x - 6) ≠ 0 ⟹ x ≠ -1 và x ≠ 6. Vậy D = ℝ \\ {-1; 6}.",
        ),
        # Câu 6
        Question(
            topic_id=1,
            question_type="mcq",
            difficulty="medium",
            content="Tập xác định D của hàm số y = √(3x - 1) là:",
            options=[
                {"label": "A", "text": "D = (0; +∞)"},
                {"label": "B", "text": "D = [0; +∞)"},
                {"label": "C", "text": "D = [1/3; +∞)"},
                {"label": "D", "text": "D = (1/3; +∞)"},
            ],
            correct_answer="C",
            explanation="3x - 1 ≥ 0 ⟹ x ≥ 1/3. Vậy D = [1/3; +∞).",
        ),
        # Câu 7
        Question(
            topic_id=1,
            question_type="mcq",
            difficulty="medium",
            content="Tập xác định của hàm số y = (3x + 4)/√(x - 1) là:",
            options=[
                {"label": "A", "text": "ℝ \\ {1}"},
                {"label": "B", "text": "ℝ"},
                {"label": "C", "text": "(1; +∞)"},
                {"label": "D", "text": "[1; +∞)"},
            ],
            correct_answer="C",
            explanation="√(x - 1) ở mẫu nên cần x - 1 > 0 ⟹ x > 1. Vậy D = (1; +∞).",
        ),
        # Câu 8
        Question(
            topic_id=1,
            question_type="mcq",
            difficulty="medium",
            content="Tìm tập xác định D của hàm số y = √(x + 3) + √(x - 2).",
            options=[
                {"label": "A", "text": "D = [-3; +∞)"},
                {"label": "B", "text": "D = [-2; +∞)"},
                {"label": "C", "text": "D = ℝ"},
                {"label": "D", "text": "D = [2; +∞)"},
            ],
            correct_answer="D",
            explanation="Cần x + 3 ≥ 0 và x - 2 ≥ 0, tức x ≥ -3 và x ≥ 2. Giao hai điều kiện: x ≥ 2. Vậy D = [2; +∞).",
        ),
        # Câu 9
        Question(
            topic_id=1,
            question_type="mcq",
            difficulty="medium",
            content="Trong các hàm số sau, hàm số nào nghịch biến trên ℝ?",
            options=[
                {"label": "A", "text": "y = x"},
                {"label": "B", "text": "y = -2x"},
                {"label": "C", "text": "y = x²"},
                {"label": "D", "text": "y = x/2"},
            ],
            correct_answer="B",
            explanation="y = -2x có hệ số góc âm (-2 < 0) nên nghịch biến trên ℝ.",
        ),
        # Câu 10
        Question(
            topic_id=1,
            question_type="mcq",
            difficulty="medium",
            content="Cho hàm số y = f(x) có đồ thị là đường cong trong hình bên. Hàm số đã cho đồng biến trên khoảng nào dưới đây?",
            options=[
                {"label": "A", "text": "(-∞; 0)"},
                {"label": "B", "text": "(0; 1)"},
                {"label": "C", "text": "(1; +∞)"},
                {"label": "D", "text": "(-1; 0)"},
            ],
            correct_answer="D",
            explanation="Từ đồ thị, hàm số đồng biến (đi lên) trên khoảng (-1; 0).",
            image_url="/api/images/image50.png",
        ),
        # Câu 11
        Question(
            topic_id=1,
            question_type="mcq",
            difficulty="medium",
            content="Cho hàm số có đồ thị như hình bên dưới. Khẳng định nào sau đây là đúng?",
            options=[
                {"label": "A", "text": "Hàm số nghịch biến trên khoảng (0; 3)"},
                {"label": "B", "text": "Hàm số đồng biến trên khoảng (-∞; 1)"},
                {"label": "C", "text": "Hàm số nghịch biến trên khoảng (0; 2)"},
                {"label": "D", "text": "Hàm số đồng biến trên khoảng (-∞; 3)"},
            ],
            correct_answer="D",
            explanation="Từ đồ thị, hàm số đồng biến trên khoảng (-∞; 3).",
            image_url="/api/images/image55.png",
        ),
        # Câu 12
        Question(
            topic_id=1,
            question_type="mcq",
            difficulty="medium",
            content="Hàm số y = 1/x có:",
            options=[
                {"label": "A", "text": "Tập xác định là ℝ \\ {0} và tập giá trị là ℝ"},
                {"label": "B", "text": "Tập xác định là ℝ và tập giá trị là ℝ \\ {0}"},
                {"label": "C", "text": "Tập xác định và tập giá trị cùng là ℝ \\ {0}"},
                {"label": "D", "text": "Tập xác định và tập giá trị cùng là ℝ"},
            ],
            correct_answer="C",
            explanation="y = 1/x xác định khi x ≠ 0 nên TXĐ = ℝ \\ {0}. Tập giá trị cũng là ℝ \\ {0} vì y = 1/x ≠ 0.",
        ),

        # --- MCQ - Hard (Câu 13) ---

        # Câu 13
        Question(
            topic_id=1,
            question_type="mcq",
            difficulty="hard",
            content="Bảng giá cước gọi quốc tế của công ty viễn thông A được cho bởi bảng sau (xem hình). Ông An thực hiện cuộc gọi quốc tế 12 phút. Số tiền cước ông An phải trả là:",
            options=[
                {"label": "A", "text": "90000 đồng"},
                {"label": "B", "text": "72000 đồng"},
                {"label": "C", "text": "76000 đồng"},
                {"label": "D", "text": "70000 đồng"},
            ],
            correct_answer="C",
            explanation="Dựa vào bảng giá cước trong hình, tính tiền cước cho cuộc gọi 12 phút: 76000 đồng.",
            image_url="/api/images/image67.png",
        ),

        # ==========================================================
        # TOPIC 2: Hàm số bậc 2, đồ thị hàm số bậc 2 và ứng dụng
        # ==========================================================

        # --- MCQ - Easy (Câu 1-10) ---

        # Câu 1
        Question(
            topic_id=2,
            question_type="mcq",
            difficulty="easy",
            content="Cho hàm số bậc hai y = ax² + bx + c (a ≠ 0) có đồ thị (P). Đỉnh của (P) được xác định bởi công thức nào?",
            options=[
                {"label": "A", "text": "I(-b/(2a); -Δ/(4a))"},
                {"label": "B", "text": "I(-b/a; -Δ/a)"},
                {"label": "C", "text": "I(b/(2a); Δ/(4a))"},
                {"label": "D", "text": "I(-b/(2a); Δ/(4a))"},
            ],
            correct_answer="A",
            explanation="Đỉnh parabol y = ax² + bx + c có tọa độ I(-b/(2a); -Δ/(4a)) với Δ = b² - 4ac.",
        ),
        # Câu 2
        Question(
            topic_id=2,
            question_type="mcq",
            difficulty="easy",
            content="Cho parabol (P): y = 3x² - 2x + 1. Điểm nào sau đây là đỉnh của (P)?",
            options=[
                {"label": "A", "text": "I(0; 1)"},
                {"label": "B", "text": "I(1/3; 2/3)"},
                {"label": "C", "text": "I(-1/3; 2/3)"},
                {"label": "D", "text": "I(-1/3; 2/3)"},
            ],
            correct_answer="B",
            explanation="x_đỉnh = -(-2)/(2·3) = 2/6 = 1/3. y_đỉnh = 3·(1/9) - 2·(1/3) + 1 = 1/3 - 2/3 + 1 = 2/3. Đỉnh I(1/3; 2/3).",
        ),
        # Câu 3
        Question(
            topic_id=2,
            question_type="mcq",
            difficulty="easy",
            content="Trục đối xứng của đồ thị hàm số y = ax² + bx + c, (a ≠ 0) là đường thẳng nào dưới đây?",
            options=[
                {"label": "A", "text": "x = -b/(2a)"},
                {"label": "B", "text": "x = -c/(2a)"},
                {"label": "C", "text": "x = -Δ/(4a)"},
                {"label": "D", "text": "x = b/(2a)"},
            ],
            correct_answer="A",
            explanation="Trục đối xứng của parabol y = ax² + bx + c là đường thẳng x = -b/(2a).",
        ),
        # Câu 4
        Question(
            topic_id=2,
            question_type="mcq",
            difficulty="easy",
            content="Tọa độ đỉnh của parabol y = -2x² - 4x + 6 là:",
            options=[
                {"label": "A", "text": "I(-1; 8)"},
                {"label": "B", "text": "I(1; 0)"},
                {"label": "C", "text": "I(-2; 10)"},
                {"label": "D", "text": "I(-1; 6)"},
            ],
            correct_answer="A",
            explanation="x_đỉnh = -(-4)/(2·(-2)) = 4/(-4) = -1. y_đỉnh = -2·(1) - 4·(-1) + 6 = -2 + 4 + 6 = 8. Đỉnh I(-1; 8).",
        ),
        # Câu 5
        Question(
            topic_id=2,
            question_type="mcq",
            difficulty="easy",
            content="Parabol y = -x² + 2x + 3 có phương trình trục đối xứng là:",
            options=[
                {"label": "A", "text": "x = -1"},
                {"label": "B", "text": "x = 2"},
                {"label": "C", "text": "x = 1"},
                {"label": "D", "text": "x = -2"},
            ],
            correct_answer="C",
            explanation="Trục đối xứng: x = -2/(2·(-1)) = -2/(-2) = 1.",
        ),
        # Câu 6
        Question(
            topic_id=2,
            question_type="mcq",
            difficulty="easy",
            content="Hàm số y = -x² + 2x + 3 nghịch biến trên khoảng nào sau đây?",
            options=[
                {"label": "A", "text": "(1; +∞)"},
                {"label": "B", "text": "(-∞; 1)"},
                {"label": "C", "text": "(-1; +∞)"},
                {"label": "D", "text": "(-∞; -1)"},
            ],
            correct_answer="A",
            explanation="a = -1 < 0, trục đối xứng x = 1. Hàm số nghịch biến trên (1; +∞).",
        ),
        # Câu 7
        Question(
            topic_id=2,
            question_type="mcq",
            difficulty="easy",
            content="Cho hàm số y = f(x) có đồ thị như hình vẽ bên. Mệnh đề nào sau đây là mệnh đề đúng?",
            options=[
                {"label": "A", "text": "Hàm số đồng biến trên ℝ"},
                {"label": "B", "text": "Hàm số đồng biến trên (-∞; 1)"},
                {"label": "C", "text": "Hàm số đồng biến trên (1; +∞)"},
                {"label": "D", "text": "Hàm số nghịch biến trên ℝ"},
            ],
            correct_answer="B",
            explanation="Từ đồ thị, hàm số đồng biến trên khoảng (-∞; 1) và nghịch biến trên (1; +∞).",
            image_url="/api/images/image104.png",
        ),
        # Câu 8
        Question(
            topic_id=2,
            question_type="mcq",
            difficulty="easy",
            content="Hàm số y = -3x² + 6x - 1 đồng biến trên khoảng:",
            options=[
                {"label": "A", "text": "(-∞; 1)"},
                {"label": "B", "text": "(-∞; +∞)"},
                {"label": "C", "text": "(1; +∞)"},
                {"label": "D", "text": "ℝ \\ {1}"},
            ],
            correct_answer="A",
            explanation="x_đỉnh = -6/(2·(-3)) = 1. Vì a = -3 < 0, hàm số đồng biến trên (-∞; 1).",
        ),
        # Câu 9
        Question(
            topic_id=2,
            question_type="mcq",
            difficulty="easy",
            content="Tìm giá trị nhỏ nhất của hàm số y = x² - 4x + 1.",
            options=[
                {"label": "A", "text": "-3"},
                {"label": "B", "text": "1"},
                {"label": "C", "text": "3"},
                {"label": "D", "text": "13"},
            ],
            correct_answer="A",
            explanation="a = 1 > 0 nên hàm có GTNN. x_đỉnh = 4/2 = 2. y_min = 4 - 8 + 1 = -3.",
        ),
        # Câu 10
        Question(
            topic_id=2,
            question_type="mcq",
            difficulty="easy",
            content="Giá trị nhỏ nhất của hàm số y = 2x² + 3x - 2 là:",
            options=[
                {"label": "A", "text": "-3"},
                {"label": "B", "text": "-2"},
                {"label": "C", "text": "-21/8"},
                {"label": "D", "text": "-25/8"},
            ],
            correct_answer="D",
            explanation="Δ = 9 + 16 = 25. y_min = -Δ/(4a) = -25/8.",
        ),

        # --- True/False - Easy (Câu 1) ---

        # Câu 1
        Question(
            topic_id=2,
            question_type="true_false",
            difficulty="easy",
            content="Cho hàm số y = -x² + 2x - 5. Xét tính đúng sai của các khẳng định sau:",
            options=[
                {"label": "a", "statement": "Tập xác định: D = ℝ"},
                {"label": "b", "statement": "Đồ thị của hàm số là parabol có trục đối xứng là đường thẳng x = 1"},
                {"label": "c", "statement": "Hàm số đã cho đồng biến trên khoảng (-∞; 1) và nghịch biến trên khoảng (1; +∞)"},
                {"label": "d", "statement": "Giá trị nhỏ nhất của hàm số là y_max = -4 khi x = 1"},
            ],
            correct_answer={"a": True, "b": True, "c": True, "d": False},
            explanation="a) Đúng - hàm đa thức có TXĐ = ℝ; b) Đúng - x = -2/(2·(-1)) = 1; c) Đúng - a < 0 nên đồng biến trước đỉnh, nghịch biến sau đỉnh; d) Sai - vì a < 0 hàm có GTLN (không phải GTNN), y(1) = -1 + 2 - 5 = -4 là giá trị lớn nhất.",
        ),

        # --- True/False - Medium (Câu 2-4) ---

        # Câu 2
        Question(
            topic_id=2,
            question_type="true_false",
            difficulty="medium",
            content="Cho Parabol (P): y = ax² + bx + c (a ≠ 0) có đồ thị như hình vẽ.",
            options=[
                {"label": "a", "statement": "Parabol có hệ số a > 0"},
                {"label": "b", "statement": "Parabol có trục đối xứng x = 2 và có tọa độ đỉnh là I(2; -1)"},
                {"label": "c", "statement": "Hàm số đồng biến trên khoảng (2; +∞)"},
                {"label": "d", "statement": "Phương trình của Parabol là y = x² - 4x + 2"},
            ],
            correct_answer={"a": False, "b": True, "c": False, "d": False},
            explanation="a) Sai - đồ thị cho thấy parabol quay xuống nên a < 0; b) Đúng; c) Sai - a < 0 nên nghịch biến trên (2; +∞); d) Sai - không phù hợp với đồ thị.",
            image_url="/api/images/image132.png",
        ),
        # Câu 3
        Question(
            topic_id=2,
            question_type="true_false",
            difficulty="medium",
            content="Cho hàm số bậc hai (P): y = ax² + bx + c (a ≠ 0) có đồ thị là đường parabol có đỉnh I(1; -4) và cắt trục hoành tại 2 điểm A(-1; 0) và B(3; 0). Xét tính đúng sai:",
            options=[
                {"label": "a", "statement": "Parabol có trục đối xứng là x = 1"},
                {"label": "b", "statement": "Parabol có bề lõm quay lên trên"},
                {"label": "c", "statement": "Hàm số nghịch biến trên khoảng (-∞; 1) và đồng biến trên khoảng (1; +∞)"},
                {"label": "d", "statement": "Giá trị của 2a + b + c = 6"},
            ],
            correct_answer={"a": True, "b": True, "c": True, "d": False},
            explanation="a) Đúng - đỉnh có hoành độ 1; b) Đúng - đỉnh dưới Ox, cắt 2 điểm nên a > 0; c) Đúng - a > 0 nên nghịch biến trên (-∞; 1) và đồng biến trên (1; +∞); d) Sai - y = (x-1)² - 4 = x² - 2x - 3, a=1, b=-2, c=-3, 2a+b+c = 2-2-3 = -3 ≠ 6.",
        ),
        # Câu 4
        Question(
            topic_id=2,
            question_type="true_false",
            difficulty="medium",
            content="Cho hàm số bậc hai y = ax² + bx + c (a ≠ 0) có đồ thị như hình vẽ. Các mệnh đề sau đúng hay sai?",
            options=[
                {"label": "a", "statement": "Trục đối xứng của đồ thị là đường thẳng y = 2"},
                {"label": "b", "statement": "Trên khoảng (3; +∞), hàm số đồng biến"},
                {"label": "c", "statement": "Giá trị của hệ số c là 3"},
                {"label": "d", "statement": "Hàm số đã cho là y = x² - 4x + 3"},
            ],
            correct_answer={"a": False, "b": False, "c": True, "d": False},
            explanation="a) Sai - trục đối xứng là đường thẳng x = k, không phải y = 2; b) Sai - parabol quay xuống nên nghịch biến sau đỉnh; c) Đúng - c = f(0) = 3 từ đồ thị; d) Sai - y = x² - 4x + 3 có a > 0 (quay lên) nhưng đồ thị quay xuống.",
            image_url="/api/images/image147.png",
        ),

        # --- Essay - Hard (Câu 1-3) ---

        # Essay Câu 1
        Question(
            topic_id=2,
            question_type="essay",
            difficulty="hard",
            content="Cho hàm số bậc hai y = ax² + bx + c có đồ thị là parabol (P) như hình vẽ. Trong ba số a, b, c có bao nhiêu số dương?",
            correct_answer="Từ đồ thị: a < 0 (parabol quay xuống), c > 0 (cắt Oy ở phần dương), đỉnh nằm bên phải Oy nên -b/(2a) > 0, suy ra b > 0 (vì a < 0). Vậy có 2 số dương là b và c.",
            explanation="Phân tích dấu các hệ số từ đặc điểm hình học của parabol",
            image_url="/api/images/image154.png",
        ),
        # Essay Câu 2
        Question(
            topic_id=2,
            question_type="essay",
            difficulty="hard",
            content="Quỹ đạo của một vật được ném lên từ gốc O trong mặt phẳng tọa độ Oxy là một parabol có phương trình y = -3x²/1000 + x, trong đó x (mét) là khoảng cách theo phương ngang, y (mét) là độ cao. Tính khoảng cách từ điểm chạm đất sau khi bay của vật đến gốc O. (Làm tròn kết quả đến hàng đơn vị).",
            correct_answer="Vật chạm đất khi y = 0: -3x²/1000 + x = 0 ⟺ x(-3x/1000 + 1) = 0 ⟺ x = 0 hoặc x = 1000/3 ≈ 333 (m). Khoảng cách từ điểm chạm đất đến O là 333 m.",
            explanation="Giải phương trình y = 0 để tìm hoành độ điểm chạm đất (khác gốc O)",
            image_url="/api/images/image157.png",
        ),
        # Essay Câu 3
        Question(
            topic_id=2,
            question_type="essay",
            difficulty="hard",
            content="Hai bạn An và Bình trao đổi. An nói cổng Đại học Bách khoa Hà Nội có dạng parabol, khoảng cách giữa hai chân cổng là 8 m và chiều cao của cổng tính từ một điểm trên mặt đất cách chân cổng là 0,5 m là 2,93 m. An tính ra chiều cao cổng là 12 m. Bình nói kết quả An tính không chính xác. Hãy tính chiều cao thực.",
            correct_answer="Đặt hệ tọa độ có gốc ở giữa hai chân cổng. Parabol: y = ax² + c, đi qua (±4, 0) và (3.5, 2.93). Từ y(4) = 0: 16a + c = 0 ⟹ c = -16a. Từ y(3.5) = 2.93: 12.25a + c = 2.93 ⟹ 12.25a - 16a = 2.93 ⟹ -3.75a = 2.93 ⟹ a ≈ -0.781. c = -16·(-0.781) ≈ 12.5. Chiều cao cổng ≈ 12,5 m.",
            explanation="Thiết lập hệ tọa độ, lập phương trình parabol đi qua các điểm đã cho",
            image_url="/api/images/image162.png",
        ),

        # ==========================================================
        # TOPIC 3: Dấu của tam thức bậc hai và bất phương trình bậc hai
        # ==========================================================

        # --- MCQ - Medium (Câu 1-13) ---

        # Câu 1
        Question(
            topic_id=3,
            question_type="mcq",
            difficulty="medium",
            content="Cho tam thức bậc hai f(x) có bảng xét dấu như hình. Tập nghiệm của bất phương trình f(x) ≥ 0 là:",
            options=[
                {"label": "A", "text": "S = [-2; 3]"},
                {"label": "B", "text": "S = (-2; 3)"},
                {"label": "C", "text": "S = (-∞; -2) ∪ (3; +∞)"},
                {"label": "D", "text": "S = (-∞; -2] ∪ [3; +∞)"},
            ],
            correct_answer="D",
            explanation="Từ bảng xét dấu, f(x) ≥ 0 khi x ≤ -2 hoặc x ≥ 3. Vậy S = (-∞; -2] ∪ [3; +∞).",
            image_url="/api/images/image164.png",
        ),
        # Câu 2
        Question(
            topic_id=3,
            question_type="mcq",
            difficulty="medium",
            content="Cho tam thức bậc hai f(x) có bảng xét dấu như hình. Tập nghiệm của bất phương trình f(x) > 0 là:",
            options=[
                {"label": "A", "text": "S = ∅"},
                {"label": "B", "text": "S = ℝ \\ {-2}"},
                {"label": "C", "text": "S = (0; +∞)"},
                {"label": "D", "text": "S = ℝ \\ {0}"},
            ],
            correct_answer="B",
            explanation="Từ bảng xét dấu, f(x) ≥ 0 với mọi x và f(x) = 0 chỉ khi x = -2. Vậy f(x) > 0 khi x ≠ -2.",
            image_url="/api/images/image171.png",
        ),
        # Câu 3
        Question(
            topic_id=3,
            question_type="mcq",
            difficulty="medium",
            content="Cho đồ thị của hàm số bậc hai f(x) như hình vẽ. Nghiệm của bất phương trình f(x) ≤ 0 là:",
            options=[
                {"label": "A", "text": "x ∈ (-∞; 0) ∪ (2; +∞)"},
                {"label": "B", "text": "x ∈ (0; 2)"},
                {"label": "C", "text": "x ∈ ℝ"},
                {"label": "D", "text": "x ∈ (2; +∞)"},
            ],
            correct_answer="B",
            explanation="Từ đồ thị, parabol quay lên cắt Ox tại x = 0 và x = 2. f(x) ≤ 0 giữa hai nghiệm.",
            image_url="/api/images/image178.png",
        ),
        # Câu 4
        Question(
            topic_id=3,
            question_type="mcq",
            difficulty="medium",
            content="Cho đồ thị của hàm số bậc hai f(x) như hình vẽ. Nghiệm của bất phương trình f(x) ≤ 0 là:",
            options=[
                {"label": "A", "text": "x = 0"},
                {"label": "B", "text": "x ∈ (0; 2)"},
                {"label": "C", "text": "x ∈ ℝ"},
                {"label": "D", "text": "x ∈ (2; +∞)"},
            ],
            correct_answer="C",
            explanation="Từ đồ thị, f(x) ≤ 0 với mọi x ∈ ℝ.",
            image_url="/api/images/image185.png",
        ),
        # Câu 5
        Question(
            topic_id=3,
            question_type="mcq",
            difficulty="medium",
            content="Cho đồ thị của hàm số bậc hai f(x) như hình vẽ. Nghiệm của bất phương trình f(x) ≤ 0 là:",
            options=[
                {"label": "A", "text": "x = 0"},
                {"label": "B", "text": "x ∈ (0; 2)"},
                {"label": "C", "text": "x ∈ ℝ"},
                {"label": "D", "text": "x ∈ (2; +∞)"},
            ],
            correct_answer="C",
            explanation="Từ đồ thị, f(x) ≤ 0 với mọi x ∈ ℝ.",
            image_url="/api/images/image192.png",
        ),
        # Câu 6
        Question(
            topic_id=3,
            question_type="mcq",
            difficulty="medium",
            content="Cho hàm số f(x) = ax² + bx + c có đồ thị như hình bên. Tìm tập nghiệm của bất phương trình ax² + bx + c ≥ 0.",
            options=[
                {"label": "A", "text": "(-∞; 0) ∪ (2; +∞)"},
                {"label": "B", "text": "[0; 2]"},
                {"label": "C", "text": "(-∞; 0] ∪ [2; +∞)"},
                {"label": "D", "text": "(0; 2)"},
            ],
            correct_answer="C",
            explanation="Từ đồ thị, f(x) ≥ 0 khi x ≤ 0 hoặc x ≥ 2. Vậy tập nghiệm là (-∞; 0] ∪ [2; +∞).",
            image_url="/api/images/image198.png",
        ),
        # Câu 7
        Question(
            topic_id=3,
            question_type="mcq",
            difficulty="medium",
            content="Tập nghiệm của bất phương trình x² - 4x + 4 ≤ 0 là:",
            options=[
                {"label": "A", "text": "S = ∅"},
                {"label": "B", "text": "S = ℝ"},
                {"label": "C", "text": "S = {2}"},
                {"label": "D", "text": "S = ℝ \\ {2}"},
            ],
            correct_answer="C",
            explanation="x² - 4x + 4 = (x - 2)² ≥ 0. Dấu = xảy ra khi x = 2. Vậy (x - 2)² ≤ 0 chỉ khi x = 2.",
        ),
        # Câu 8
        Question(
            topic_id=3,
            question_type="mcq",
            difficulty="medium",
            content="Tập nghiệm của bất phương trình -x² + 4x + 5 > 0 là:",
            options=[
                {"label": "A", "text": "S = [-1; 5]"},
                {"label": "B", "text": "S = [-5; 1]"},
                {"label": "C", "text": "S = (-∞; -1) ∪ (5; +∞)"},
                {"label": "D", "text": "S = (-∞; -5) ∪ (1; +∞)"},
            ],
            correct_answer="A",
            explanation="-x² + 4x + 5 > 0 ⟺ x² - 4x - 5 < 0 ⟺ (x + 1)(x - 5) < 0 ⟺ -1 < x < 5.",
        ),
        # Câu 9
        Question(
            topic_id=3,
            question_type="mcq",
            difficulty="medium",
            content="Tập nghiệm của bất phương trình x² + 4x + 3 + 2022 > 0 là:",
            options=[
                {"label": "A", "text": "S = ∅"},
                {"label": "B", "text": "S = ℝ"},
                {"label": "C", "text": "S = {0}"},
                {"label": "D", "text": "S = ℝ \\ {2022}"},
            ],
            correct_answer="B",
            explanation="x² + 4x + 2025 = (x + 2)² + 2021 > 0 với mọi x ∈ ℝ. Vậy S = ℝ.",
        ),
        # Câu 10
        Question(
            topic_id=3,
            question_type="mcq",
            difficulty="medium",
            content="Số nghiệm nguyên của bất phương trình -2x² - 3x + 15 ≥ 0 là:",
            options=[
                {"label": "A", "text": "6"},
                {"label": "B", "text": "5"},
                {"label": "C", "text": "8"},
                {"label": "D", "text": "7"},
            ],
            correct_answer="A",
            explanation="Giải -2x² - 3x + 15 ≥ 0: Δ = 9 + 120 = 129, nghiệm x ∈ [(-3 - √129)/4; (-3 + √129)/4] ≈ [-3.59; 2.09]. Các nghiệm nguyên: -3, -2, -1, 0, 1, 2 (6 nghiệm).",
        ),
        # Câu 11
        Question(
            topic_id=3,
            question_type="mcq",
            difficulty="medium",
            content="Tập hợp T = (-1; 3) là tập nghiệm của bất phương trình nào dưới đây?",
            options=[
                {"label": "A", "text": "-x² + 2x + 3 > 0"},
                {"label": "B", "text": "-3x² - 2x + 1 > 0"},
                {"label": "C", "text": "x² + 2x - 3 > 0"},
                {"label": "D", "text": "-x² - 2x + 3 > 0"},
            ],
            correct_answer="A",
            explanation="-x² + 2x + 3 > 0 ⟺ x² - 2x - 3 < 0 ⟺ (x + 1)(x - 3) < 0 ⟺ -1 < x < 3.",
        ),
        # Câu 12
        Question(
            topic_id=3,
            question_type="mcq",
            difficulty="medium",
            content="Cho hình vẽ bên, biết f(x) = ax² + bx + c và Δ = b² - 4ac. Xác định dấu của a và Δ.",
            options=[
                {"label": "A", "text": "a > 0, Δ > 0"},
                {"label": "B", "text": "a > 0, Δ < 0"},
                {"label": "C", "text": "a < 0, Δ > 0"},
                {"label": "D", "text": "a < 0, Δ = 0"},
            ],
            correct_answer="A",
            explanation="Parabol quay lên ⟹ a > 0. Cắt trục Ox tại 2 điểm ⟹ Δ > 0.",
            image_url="/api/images/image230.png",
        ),
        # Câu 13
        Question(
            topic_id=3,
            question_type="mcq",
            difficulty="medium",
            content="Cho hình vẽ bên, biết f(x) = ax² + bx + c và Δ = b² - 4ac. Xác định dấu của a và Δ.",
            options=[
                {"label": "A", "text": "a > 0, Δ > 0"},
                {"label": "B", "text": "a > 0, Δ < 0"},
                {"label": "C", "text": "a < 0, Δ > 0"},
                {"label": "D", "text": "a < 0, Δ < 0"},
            ],
            correct_answer="D",
            explanation="Parabol quay xuống ⟹ a < 0. Không cắt trục Ox ⟹ Δ < 0.",
            image_url="/api/images/image239.png",
        ),

        # --- True/False - Hard (Câu 1-2) ---

        # Câu 1
        Question(
            topic_id=3,
            question_type="true_false",
            difficulty="hard",
            content="Một công ty Du lịch sinh thái thông báo giá tiền khi tham gia chuyến tham quan (xem hình): Nhóm 20 khách đầu tiên mỗi người 30 USD, từ người thứ 21 trở đi giảm 1 USD/người cho tất cả. Gọi x là số khách từ người thứ 21 trở đi.",
            options=[
                {"label": "a", "statement": "Số khách tham quan chuyến du lịch trên là 20 - x"},
                {"label": "b", "statement": "Giá vé của mỗi người là 30 - x"},
                {"label": "c", "statement": "Doanh thu của công ty được tính bởi công thức -x² + 10x + 600"},
                {"label": "d", "statement": "Biết chi phí chuyến tham quan là 400 USD. Nếu số khách từ người thứ 21 trở lên nhiều hơn 20 người thì công ty có lãi"},
            ],
            correct_answer={"a": False, "b": True, "c": True, "d": False},
            explanation="a) Sai - tổng số khách = 20 + x; b) Đúng - giảm x USD nên giá = 30 - x; c) Đúng - DT = (20+x)(30-x) = -x² + 10x + 600; d) Sai - Lãi = -x² + 10x + 200. Khi x > 20: f(20) = 0, f(21) < 0 nên lỗ.",
            image_url="/api/images/image248.png",
        ),
        # Câu 2
        Question(
            topic_id=3,
            question_type="true_false",
            difficulty="hard",
            content="Nhân viên công ty thiết kế A ước tính lợi nhuận y (đồng) khi kinh doanh x mặt hàng bàn ghế: f(x) = -x² + 375x - 33750. Xét tính đúng sai:",
            options=[
                {"label": "a", "statement": "Tam thức f(x) = -x² + 375x - 33750 có biệt thức Δ > 0"},
                {"label": "b", "statement": "Phương trình f(x) = 0 có hai nghiệm x = 150 và x = 225"},
                {"label": "c", "statement": "Bảng xét dấu của f(x) (xem hình)"},
                {"label": "d", "statement": "Công ty có lãi khi bán từ 150 sản phẩm đến 225 sản phẩm"},
            ],
            correct_answer={"a": True, "b": True, "c": True, "d": True},
            explanation="a) Đúng - Δ = 375² - 4·1·33750 = 140625 - 135000 = 5625 > 0; b) Đúng - x = (375 ± 75)/2 ⟹ x = 150, x = 225; c) Đúng; d) Đúng - a < 0 nên f(x) > 0 khi 150 < x < 225.",
            image_url="/api/images/image262.png",
        ),

        # --- Essay - Hard (Câu 3-4) ---

        # Câu 3
        Question(
            topic_id=3,
            question_type="essay",
            difficulty="hard",
            content="Một chiếc cổng hình parabol có chiều rộng 12 m và chiều cao 8 m. Giả sử một chiếc xe tải có chiều ngang 6 m đi vào vị trí chính giữa cổng. Hỏi chiều cao h của xe tải thỏa mãn điều kiện gì để có thể đi vào cổng mà không chạm tường?",
            correct_answer="Đặt hệ tọa độ: gốc ở giữa đáy cổng. Parabol: y = ax² + 8. Đi qua (±6, 0): 36a + 8 = 0 ⟹ a = -2/9. PT: y = -2x²/9 + 8. Xe rộng 6m ở giữa nên hai mép tại x = ±3. y(3) = -2·9/9 + 8 = -2 + 8 = 6. Vậy h < 6 m.",
            explanation="Lập phương trình parabol trong hệ tọa độ phù hợp, tính chiều cao tại vị trí mép xe",
        ),
        # Câu 4
        Question(
            topic_id=3,
            question_type="essay",
            difficulty="hard",
            content="Mặt cắt ngang của mặt đường có dạng parabol y = -0,006x² với gốc tọa độ ở tim đường. Với chiều rộng đường như thế nào thì tim đường cao hơn lề đường không quá 15 cm?",
            correct_answer="Tim đường tại x = 0: y(0) = 0. Lề đường tại x = ±d/2: y(d/2) = -0,006·(d/2)². Chênh lệch: 0,006·d²/4 ≤ 0,15. Suy ra d² ≤ 100, d ≤ 10 m. Vậy chiều rộng đường không quá 10 m.",
            explanation="Tính độ chênh lệch giữa tim đường và lề, lập bất phương trình",
            image_url="/api/images/image264.png",
        ),

        # ==========================================================
        # TOPIC 4: Phương trình quy về phương trình bậc hai
        # ==========================================================

        # --- Essay - Hard (Câu 1-2) ---

        # Câu 1
        Question(
            topic_id=4,
            question_type="essay",
            difficulty="hard",
            content="Một người đứng ở điểm A trên bờ sông rộng 300 m, chèo thuyền đến vị trí D, sau đó chạy bộ đến vị trí B cách C một khoảng 800 m. Vận tốc chèo thuyền là 6 km/h, vận tốc chạy bộ là 10 km/h. Tính khoảng cách từ C đến D, biết tổng thời gian từ A đến B là 7,2 phút.",
            correct_answer="Gọi CD = x (m), 0 < x < 800. AD = √(90000 + x²). DB = 800 - x. Thời gian: √(90000 + x²)/6000 + (800 - x)/10000 = 7.2/60 = 0.12 (giờ). Giải PT quy về bậc hai. Kết quả: CD = 400 m.",
            explanation="Thiết lập phương trình thời gian, quy về phương trình bậc hai bằng cách bình phương",
            image_url="/api/images/image277.png",
        ),
        # Câu 2
        Question(
            topic_id=4,
            question_type="essay",
            difficulty="hard",
            content="Ông Tư có khu đất trống dọc bờ sông. Ông bỏ ra 15 triệu đồng làm hàng rào hình chữ E phân làm hai mảnh vườn hình chữ nhật bằng nhau. Mặt hàng rào song song bờ sông: 60.000 đồng/m, ba mặt còn lại: 50.000 đồng/m. Để xây dựng được hàng rào hình chữ E thì giá trị x thỏa mãn a < x < b. Giá trị của b bằng bao nhiêu?",
            correct_answer="Gọi x là chiều dài song song bờ sông, y là chiều rộng. Chi phí: 2·60000·x + 3·50000·y = 15000000 ⟹ 4x + 5y = 500. Suy ra y = (500 - 4x)/5. ĐK: x > 0, y > 0 ⟹ 0 < x < 125. Vậy b = 125.",
            explanation="Lập phương trình chi phí, biểu diễn y theo x, giải điều kiện",
            image_url="/api/images/image284.png",
        ),
    ]

    db.add_all(questions)
    db.commit()
    print(f"Seeded {len(topics)} topics and {len(questions)} questions.")
    db.close()


if __name__ == "__main__":
    seed_database()
