const vlud5 = [
    {
        question: "Ánh sáng tự nhiên có ...",
        answers: [
            "Vectơ cường độ từ trường H dao động đều đặn theo mọi phương vuông góc với tia sáng.",
            "Vectơ cường độ điện trường E chỉ dao động theo một phương xác định, vuông góc với tia sáng.",
            "Vectơ cường độ điện trường E dao động đều đặn theo mọi phương vuông góc với tia sáng.",
            "Vectơ cường độ từ trường H chỉ dao động theo một phương xác định, vuông góc với tia sáng."
        ],
        correct: 2,
        explanation: "Theo định nghĩa, ánh sáng tự nhiên là ánh sáng có vectơ cường độ điện trường E dao động đều đặn theo mọi phương vuông góc với tia sáng."
    },
    {
        question: "Ánh sáng phân cực toàn phần có ...",
        answers: [
            "Vectơ cường độ từ trường H dao động đều đặn theo mọi phương vuông góc với tia sáng.",
            "Vectơ cường độ điện trường E chỉ dao động theo một phương xác định, vuông góc với tia sáng.",
            "Vectơ cường độ từ trường H chỉ dao động theo một phương xác định, vuông góc với tia sáng.",
            "Vectơ cường độ điện trường E dao động đều đặn theo mọi phương vuông góc với tia sáng."
        ],
        correct: 1,
        explanation: "Ánh sáng phân cực toàn phần (phân cực thẳng) có vectơ cường độ điện trường E chỉ dao động theo một phương xác định và luôn vuông góc với tia sáng."
    },
    {
        question: "Câu nào phát biểu ĐÚNG ?",
        answers: [
            "Hiện tượng nhiễu xạ ánh sáng thể hiện ánh sáng là sóng dọc",
            "Hiện tượng nhiễu xạ ánh sáng thể hiện ánh sáng là sóng ngang",
            "Hiện tượng phân cực ánh sáng thể hiện ánh sáng là sóng dọc",
            "Hiện tượng phân cực ánh sáng thể hiện ánh sáng là sóng ngang"
        ],
        correct: 3,
        explanation: "Hiện tượng phân cực là đặc trưng riêng của sóng ngang. Việc ánh sáng có thể bị phân cực chứng tỏ ánh sáng là sóng ngang."
    },
    {
        question: "Khi cho ánh sáng tự nhiên truyền tới mặt phân cách giữa hai môi trường có chiết suất n1 và n2 dưới góc tới khác 0 thì",
        answers: [
            "Tia phản xạ là ánh sáng phân cực một phần, vectơ sáng có biên độ dao động mạnh nhất theo phương vuông góc với mặt phẳng tới.",
            "Tia phản xạ là ánh sáng phân cực toàn phần, vectơ sáng nằm trong mặt phẳng tới.",
            "Tia phản xạ là ánh sáng phân cực một phần, vectơ sáng có biên độ dao động mạnh nhất theo phương nằm trong mặt phẳng tới.",
            "Tia phản xạ là ánh sáng phân cực toàn phần, vectơ sáng vuông góc với mặt phẳng tới."
        ],
        correct: 0,
        explanation: "Trong trường hợp tổng quát (góc tới khác 0 và khác góc Brewster), tia phản xạ là ánh sáng phân cực một phần. Trong đó, thành phần vectơ E dao động vuông góc với mặt phẳng tới luôn chiếm ưu thế (có biên độ mạnh nhất)."
    },
    {
        question: "Khi cho ánh sáng tự nhiên truyền tới mặt phân cách giữa hai môi trường có chiết suất n1 và n2 dưới góc tới khác 0 thì",
        answers: [
            "Tia khúc xạ là ánh sáng phân cực một phần, vectơ sáng có biên độ dao động mạnh nhất theo phương nằm trong mặt phẳng tới.",
            "Tia khúc xạ là ánh sáng phân cực một phần, vectơ sáng có biên độ dao động mạnh nhất theo phương vuông góc với mặt phẳng tới.",
            "Tia khúc xạ là ánh sáng phân cực toàn phần, vectơ sáng nằm trong mặt phẳng tới.",
            "Tia khúc xạ là ánh sáng phân cực toàn phần, vectơ sáng vuông góc với mặt phẳng tới."
        ],
        correct: 0,
        explanation: "Tia khúc xạ luôn luôn là ánh sáng phân cực một phần. Thành phần vectơ E dao động trong mặt phẳng tới bị khúc xạ nhiều hơn, do đó nó chiếm ưu thế và có biên độ dao động mạnh nhất."
    },
    {
        question: "Khi cho ánh sáng tự nhiên truyền tới mặt phân cách giữa hai môi trường có chiết suất n1 và n2 dưới góc tới bằng góc tới Brewster thì",
        answers: [
            "Tia phản xạ là ánh sáng phân cực một phần, độ phân cực là cực đại.",
            "Tia khúc xạ là ánh sáng phân cực toàn phần.",
            "Tia khúc xạ là ánh ánh phân cực một phần, độ phân cực là cực tiểu.",
            "Tia phản xạ là ánh sáng phân cực toàn phần."
        ],
        correct: 3,
        explanation: "Tại góc tới Brewster, tia phản xạ trở thành ánh sáng phân cực toàn phần (chỉ còn dao động vuông góc với mặt phẳng tới), còn tia khúc xạ vẫn phân cực một phần nhưng độ phân cực đạt cực đại."
    },
    {
        question: "Hiện tượng phân cực ánh sáng chứng tỏ ...",
        answers: [
            "Ánh sáng là sóng ngang.",
            "Ánh sáng có tính chất gián đoạn",
            "Ánh sáng là sóng dọc",
            "Ánh sáng là một dao động điện từ"
        ],
        correct: 0,
        explanation: "Tính chất phân cực chỉ xảy ra ở sóng ngang. Sự phân cực của ánh sáng là minh chứng rõ ràng nhất cho thấy ánh sáng là sóng ngang."
    },
    {
        question: "Công thức của góc tới Brewster $i_B$ là",
        answers: [
            "$\\\\tan i_B = \\\\frac{n_2}{n_1}$",
            "$\\\\sin i_B = \\\\frac{n_2}{n_1}$",
            "$\\\\cos i_B = \\\\frac{n_1}{n_2}$",
            "$\\\\tan i_B = \\\\frac{n_1}{n_2}$"
        ],
        correct: 0,
        explanation: "Định luật Brewster phát biểu rằng khi tia phản xạ bị phân cực toàn phần, góc tới $i_B$ thoả mãn công thức $\\\\tan i_B = n_{21} = \\\\frac{n_2}{n_1}$."
    },
    {
        question: "Câu nào phát biểu SAI ?",
        answers: [
            "Mặt phẳng chứa tia sáng và vuông góc với phương dao động của vectơ cường độ điện trường là mặt phẳng phân cực.",
            "Ánh sáng phân cực một phần là ánh sáng có vectơ cường độ điện trường dao động theo mọi phương vuông góc với tia sáng nhưng có phương dao động mạnh, có phương dao động yếu.",
            "Mặt phẳng chứa tia sáng và phương dao động của vectơ cường độ điện trường là mặt phẳng dao động.",
            "Theo định luật Malus $I_2 = I_1\\\\cos \\\\alpha$. Trong đó $\\\\alpha$ là góc giữa hai quang trục của hai tinh thể tuamalin T1 và T2, I1 và I2 lần lượt là cường độ sáng sau T1 và T2."
        ],
        correct: 3,
        explanation: "Định luật Malus có công thức đúng là $I_2 = I_1 \\\\cos^2 \\\\alpha$. Ở đáp án D thiếu bình phương (chỉ ghi $\\\\cos \\\\alpha$) nên đây là phát biểu SAI."
    }
];