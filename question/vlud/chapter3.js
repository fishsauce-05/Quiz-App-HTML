const vlud3 = [
    {
        "question": "Phương trình sóng cơ học truyền theo chiều dương trục Ox có dạng nào sau đây?",
        "answers": [
            "$u = A \\cos(\\omega t - kx)$",
            "$u = A \\cos(\\omega t + kx)$",
            "$u = A \\cos(\\omega t - \\frac{2\\pi x}{\\lambda})$",
            "Cả đáp án A và C đều đúng."
        ],
        "correct": 3,
        "explanation": "Sóng cơ học truyền theo chiều dương có dạng $u = A \\cos(\\omega t - \\frac{2\\pi x}{\\lambda})$ hoặc $u = A \\cos(\\omega t - kx)$ với $k = \\frac{2\\pi}{\\lambda}$."
    },
    {
        "question": "Trong thí nghiệm giao thoa khe Young, công thức tính khoảng vân $i$ là gì? (Ký hiệu $a$: khoảng cách 2 khe, $D$: khoảng cách từ mặt phẳng chứa 2 khe đến màn, $\\lambda$: bước sóng)",
        "answers": [
            "$i = \\frac{\\lambda D}{a}$",
            "$i = \\frac{\\lambda a}{D}$",
            "$i = \\frac{a D}{\\lambda}$",
            "$i = \\frac{a}{\\lambda D}$"
        ],
        "correct": 0,
        "explanation": "Khoảng vân là khoảng cách giữa 2 vân sáng (hoặc 2 vân tối) liên tiếp trên màn. Công thức chuẩn để tính khoảng vân là $i = \\frac{\\lambda D}{a}$."
    },
    {
        "question": "Vị trí vân tối bậc $k$ trên màn trong giao thoa khe Young được xác định bởi công thức nào?",
        "answers": [
            "$y_k = k\\frac{\\lambda D}{a}$",
            "$y_k = (2k + 1)\\frac{\\lambda D}{2a}$",
            "$y_k = (k + 0.5)\\frac{\\lambda D}{a}$",
            "Cả đáp án B và C đều đúng."
        ],
        "correct": 3,
        "explanation": "Vị trí vân tối thoả mãn hiệu quang trình $L_2 - L_1 = (k + 0.5)\\lambda$. Thay vào công thức tọa độ ta được $y_k = (k + 0.5)\\frac{\\lambda D}{a}$, biến đổi tương đương sẽ bằng $(2k + 1)\\frac{\\lambda D}{2a}$."
    },
    {
        "question": "Điều kiện để có cực đại giao thoa (vân sáng) tại một điểm trên màn là hiệu quang trình $\\Delta L = L_2 - L_1$ thoả mãn:",
        "answers": [
            "$\\Delta L = k\\lambda$",
            "$\\Delta L = (2k+1)\\frac{\\lambda}{2}$",
            "$\\Delta L = k\\frac{\\lambda}{2}$",
            "$\\Delta L = (2k+1)\\lambda$"
        ],
        "correct": 0,
        "explanation": "Cực đại giao thoa xảy ra khi 2 sóng thành phần truyền đến điểm đó cùng pha với nhau, tức là hiệu quang trình phải bằng một số nguyên lần bước sóng: $\\Delta L = k\\lambda$ (với $k = 0, \\pm 1, \\pm 2, ...$)."
    },
    {
        "question": "Điều kiện để có cực tiểu giao thoa (vân tối) tại một điểm trên màn là hiệu quang trình $\\Delta L = L_2 - L_1$ thoả mãn:",
        "answers": [
            "$\\Delta L = k\\lambda$",
            "$\\Delta L = (2k+1)\\frac{\\lambda}{2}$",
            "$\\Delta L = k\\frac{\\lambda}{2}$",
            "$\\Delta L = (2k+1)\\lambda$"
        ],
        "correct": 1,
        "explanation": "Cực tiểu giao thoa xảy ra khi 2 sóng thành phần truyền đến ngược pha nhau, tương ứng hiệu quang trình bằng một số lẻ lần nửa bước sóng: $\\Delta L = (2k+1)\\frac{\\lambda}{2}$."
    },
    {
        "question": "Trong thí nghiệm khe Young, nếu chắn một trong hai khe bằng một bản mặt song song (bề dày $e$, chiết suất $n$), hệ vân giao thoa trên màn sẽ dịch chuyển một đoạn $\\Delta y$ bằng bao nhiêu?",
        "answers": [
            "$\\Delta y = \\frac{(n-1)eD}{a}$",
            "$\\Delta y = \\frac{neD}{a}$",
            "$\\Delta y = \\frac{(n-1)ea}{D}$",
            "$\\Delta y = \\frac{(n-1)D}{ea}$"
        ],
        "correct": 0,
        "explanation": "Quang trình tia sáng đi qua bản mỏng tăng thêm một lượng $\\Delta L = (n-1)e$. Do đó, toàn bộ hệ vân sẽ dịch chuyển về phía khe bị chắn bản mỏng một đoạn là $\\Delta y = \\frac{\\Delta L \\cdot D}{a} = \\frac{(n-1)eD}{a}$."
    }
];