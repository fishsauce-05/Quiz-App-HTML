const vlud7 = [
    {
        "question": "Theo quan điểm của cơ học tương đối tính, câu nào sau đây phát biểu SAI?",
        "answers": [
            "Không gian là tương đối, phụ thuộc hệ qui chiếu quán tính.",
            "Thời gian là tương đối, phụ thuộc hệ qui chiếu quán tính.",
            "Khối lượng của vật chuyển động với vận tốc lớn cỡ vận tốc ánh sáng phụ thuộc vào chuyển động.",
            "Vận tốc ánh sáng trong chân không phụ thuộc hệ qui chiếu quán tính."
        ],
        "correct": 3,
        "explanation": "Theo tiên đề thứ hai của thuyết tương đối hẹp (tiên đề về sự bất biến của vận tốc ánh sáng), vận tốc ánh sáng trong chân không có cùng một giá trị $c$ trong mọi hệ quy chiếu quán tính, không phụ thuộc vào phương truyền hay vận tốc của nguồn sáng."
    },
    {
        "question": "Theo quan điểm của cơ học tương đối tính, câu nào sau đây phát biểu SAI?",
        "answers": [
            "Khi vật chuyển động với vận tốc lớn chiều dài của nó bị co ngắn theo phương chuyển động.",
            "Khái niệm đồng thời phụ thuộc hệ qui chiếu quán tính.",
            "Quan hệ nhân quả phụ thuộc hệ qui chiếu quán tính.",
            "Khoảng thời gian có tính tương đối, nó phụ thuộc vào chuyển động."
        ],
        "correct": 2,
        "explanation": "Trong thuyết tương đối, tính đồng thời là tương đối (sự kiện xảy ra đồng thời ở hệ này có thể không đồng thời ở hệ khác), nhưng quan hệ nhân quả là tuyệt đối. Nếu sự kiện A là nguyên nhân sinh ra sự kiện B, thì trong mọi hệ quy chiếu, A luôn xảy ra trước B."
    },
    {
        "question": "Câu nào phát biểu ĐÚNG ?",
        "answers": [
            "Khi vật chuyển động với vận tốc lớn, chiều dài của nó bị dài ra theo phương vuông góc với phương chuyển động.",
            "Khi vật chuyển động với vận tốc lớn, chiều dài của nó bị dài ra theo phương chuyển động.",
            "Khi vật chuyển động với vận tốc lớn, chiều dài của nó bị co ngắn theo phương vuông góc với phương chuyển động.",
            "Khi vật chuyển động với vận tốc lớn, chiều dài của nó bị co ngắn theo phương chuyển động."
        ],
        "correct": 3,
        "explanation": "Theo hiệu ứng co độ dài (Lorentz contraction): Kích thước của vật chuyển động bị co ngắn lại dọc theo phương chuyển động theo hệ thức $l = l_0 \\sqrt{1 - \\frac{v^2}{c^2}}$, trong khi các kích thước vuông góc với phương chuyển động giữ nguyên không đổi."
    },
    {
        "question": "Theo quan điểm của cơ học tương đối, câu nào phát biểu ĐÚNG ?",
        "answers": [
            "Khoảng thời gian $\\Delta t$ của một quá trình đo trong hệ K đứng yên bao giờ cũng nhỏ hơn khoảng thời gian $\\Delta t_0$ (thời gian riêng) đo trong hệ K' chuyển động cùng với vật.",
            "Khoảng thời gian xảy ra một quá trình không phụ thuộc chuyển động.",
            "Khoảng thời gian $\\Delta t$ của một quá trình đo trong hệ K đứng yên bao giờ cũng lớn hơn khoảng thời gian $\\Delta t_0$ (thời gian riêng) đo trong hệ K' chuyển động cùng với vật.",
            "Khoảng thời gian xảy ra một quá trình không phụ thuộc hệ qui chiếu."
        ],
        "correct": 2,
        "explanation": "Hiện tượng giãn thời gian: Thời gian đo trong hệ quy chiếu đứng yên luôn lớn hơn thời gian riêng đo trong hệ quy chiếu chuyển động cùng với quá trình đó. Công thức: $\\Delta t = \\frac{\\Delta t_0}{\\sqrt{1 - \\frac{v^2}{c^2}}}$ (vì $\\sqrt{1 - \\frac{v^2}{c^2}} < 1$ nên $\\Delta t > \\Delta t_0$)."
    },
    {
        "question": "Hệ thức Einstein có dạng",
        "answers": [
            "$E = mc$",
            "$E = mv$",
            "$E = mv^2$",
            "$E = mc^2$"
        ],
        "correct": 3,
        "explanation": "Hệ thức nổi tiếng của Einstein về mối liên hệ giữa năng lượng và khối lượng tương đối tính là $E = mc^2$."
    },
    {
        "question": "Công thức nào ĐÚNG mô tả khối lượng tương đối tính?",
        "answers": [
            "$m = \\frac{m_0}{\\sqrt{1 - \\frac{v^2}{c^2}}}$",
            "$m = m_0 \\sqrt{1 - \\frac{v^2}{c^2}}$",
            "$m = \\frac{m_0}{1 - \\frac{v^2}{c^2}}$",
            "$m = m_0 \\left(1 - \\frac{v^2}{c^2}\\right)$"
        ],
        "correct": 0,
        "explanation": "Theo cơ học tương đối tính, khối lượng $m$ của một vật chuyển động với vận tốc $v$ sẽ tăng lên so với khối lượng nghỉ $m_0$ của nó theo công thức: $m = \\frac{m_0}{\\sqrt{1 - \\frac{v^2}{c^2}}}$."
    },
    {
        "question": "Công thức tính động năng của hạt theo cơ học tương đối tính có dạng:",
        "answers": [
            "$W_d = \\frac{1}{2}mv^2$",
            "$W_d = (m - m_0)c^2$",
            "$W_d = mc^2 - \\frac{1}{2}mv^2$",
            "$W_d = m_0 c^2$"
        ],
        "correct": 1,
        "explanation": "Động năng tương đối tính bằng năng lượng toàn phần trừ đi năng lượng nghỉ: $W_d = E - E_0 = mc^2 - m_0c^2 = (m - m_0)c^2$. Công thức $W_d = \\frac{1}{2}mv^2$ chỉ đúng trong cơ học cổ điển."
    },
    {
        "question": "Công thức tính động lượng của hạt theo cơ học tương đối tính có dạng:",
        "answers": [
            "$p = m_0 v$",
            "$p = \\frac{m_0 v}{\\sqrt{1 - \\frac{v^2}{c^2}}}$",
            "$p = m_0 c$",
            "$p = \\frac{m_0 v}{1 - \\frac{v^2}{c^2}}$"
        ],
        "correct": 1,
        "explanation": "Động lượng tương đối tính được tính bằng khối lượng tương đối tính nhân với vận tốc: $p = mv = \\frac{m_0}{\\sqrt{1 - \\frac{v^2}{c^2}}} \\cdot v$."
    }
];