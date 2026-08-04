const vlud9 = [
    {
        "question": "Câu nào phát biểu SAI khi nói về năng lượng của electron trong nguyên tử hiđrô?",
        "answers": [
            "Càng ra xa hạt nhân nguyên tử hiđrô, năng lượng của electron càng giảm.",
            "Năng lượng của electron trong nguyên tử hiđrô lấy những giá trị gián đoạn.",
            "Năng lượng của electron trong nguyên tử hiđrô bị lượng tử hóa.",
            "Bước sóng ngắn nhất mà nguyên tử hiđrô có thể phát ra ứng với sự nhảy của electron từ mức $E_\\infty$ ($n = \\infty$) về mức $E_1$ ($n=1$)."
        ],
        "correct": 0,
        "explanation": "Năng lượng của electron trong nguyên tử hiđrô tính theo công thức $E_n = -\\frac{13.6}{n^2}$ eV. Khi $n$ tăng (càng ra xa hạt nhân), giá trị âm của $E_n$ nhỏ dần và tiến tới 0, tức là năng lượng của electron càng tăng lên chứ không phải giảm."
    },
    {
        "question": "Năng lượng ion hóa của nguyên tử hiđrô là...",
        "answers": [
            "Năng lượng được giải phóng khi electron chuyển từ mức $E_\\infty$ ($n = \\infty$) về mức $E_1$ ($n=1$).",
            "Năng lượng tối thiểu cần thiết để đưa electron từ mức cơ bản $E_1$ ($n=1$) đến mức $E_\\infty$ ($n = \\infty$).",
            "Năng lượng ứng với trạng thái $n = \\infty$.",
            "Năng lượng ứng với trạng thái cơ bản $n = 1$."
        ],
        "correct": 1,
        "explanation": "Năng lượng ion hóa là năng lượng tối thiểu cần cung cấp để bứt hoàn toàn electron ra khỏi nguyên tử đang ở trạng thái cơ bản (chuyển electron từ $n = 1$ ra xa vô cực $n = \\infty$)."
    },
    {
        "question": "Trong quang phổ của nguyên tử Hiđrô, dãy Lyman ứng với sự chuyển của electron từ các quỹ đạo cao về quỹ đạo:",
        "answers": [
            "N",
            "L",
            "M",
            "K"
        ],
        "correct": 3,
        "explanation": "Dãy Lyman nằm trong vùng tử ngoại, được tạo thành khi electron chuyển từ các quỹ đạo kích thích (có mức năng lượng cao) về quỹ đạo dừng gần hạt nhân nhất là quỹ đạo K (trạng thái cơ bản, $n=1$)."
    },
    {
        "question": "Trong quang phổ của nguyên tử Hiđrô, dãy Balmer ứng với sự chuyển của electron từ các quỹ đạo cao về quỹ đạo:",
        "answers": [
            "N",
            "M",
            "L",
            "K"
        ],
        "correct": 2,
        "explanation": "Dãy Balmer (thuộc vùng ánh sáng nhìn thấy và một phần vùng tử ngoại) được tạo thành khi electron chuyển từ các quỹ đạo ngoài ($n > 2$) về quỹ đạo dừng L (trạng thái kích thích thứ nhất, $n=2$)."
    },
    {
        "question": "Câu nào ĐÚNG ? Khi chuyển từ quỹ đạo M về quỹ đạo L ...",
        "answers": [
            "Nguyên tử phát ra phôtôn có bước sóng cực ngắn thuộc dãy Lyman.",
            "Nguyên tử phát ra một vạch trong dãy Paschen.",
            "Nguyên tử phát ra một phôtôn có năng lượng $\\varepsilon = E_M - E_L$.",
            "Nguyên tử phát ra một vạch trong dãy Lyman."
        ],
        "correct": 2,
        "explanation": "Theo tiên đề Bohr về bức xạ và hấp thụ năng lượng, khi nguyên tử chuyển từ trạng thái dừng có năng lượng cao ($E_M$) xuống trạng thái dừng có năng lượng thấp ($E_L$), nó phát ra một phôtôn có năng lượng đúng bằng hiệu năng lượng: $\\varepsilon = E_M - E_L$. (Quá trình này bức xạ vạch màu đỏ $H_\\alpha$ thuộc dãy Balmer)."
    },
    {
        "question": "R là hằng số Rydberg, c là tốc độ ánh sáng, h là hằng số Planck, n là số lượng tử chính. Biểu thức năng lượng của electron trong nguyên tử hiđrô là:",
        "answers": [
            "$E_n = -\\frac{Rhc}{n^2}$",
            "$E_n = \\frac{Rhc}{n^2}$",
            "$E_n = -Rhc \\cdot n^2$",
            "$E_n = -\\frac{Rh}{n^2}$"
        ],
        "correct": 0,
        "explanation": "Biểu thức năng lượng của nguyên tử Hydro ở trạng thái dừng $n$ liên hệ với hằng số Rydberg (hệ số sóng $R \\approx 1.097 \\times 10^7 \\text{ m}^{-1}$) là $E_n = -\\frac{Rhc}{n^2}$."
    },
    {
        "question": "R là hằng số Rydberg, n và n' là số lượng tử chính (với n < n'). Công thức nào sau đây ĐÚNG khi xác định bước sóng bức xạ?",
        "answers": [
            "$\\frac{1}{\\lambda} = R \\left( \\frac{1}{n^2} - \\frac{1}{n'^2} \\right)$",
            "$\\frac{1}{\\lambda} = R \\left( \\frac{1}{n'^2} - \\frac{1}{n^2} \\right)$",
            "$\\lambda = R \\left( \\frac{1}{n^2} - \\frac{1}{n'^2} \\right)$",
            "$f = R \\left( \\frac{1}{n^2} - \\frac{1}{n'^2} \\right)$"
        ],
        "correct": 0,
        "explanation": "Công thức Rydberg tổng quát cho số sóng (nghịch đảo bước sóng) bức xạ ra khi electron chuyển từ mức cao ($n'$) về mức thấp ($n$) là $\\frac{1}{\\lambda} = R \\left( \\frac{1}{n^2} - \\frac{1}{n'^2} \\right)$."
    }
];