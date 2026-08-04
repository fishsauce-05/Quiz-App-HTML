const vlud2 = [
    {
        "question": "Câu phát biểu nào sau đây là đúng?",
        "answers": [
            "Dòng điện biến thiên dễ dàng qua được cuộn cảm.",
            "Dòng điện một chiều không qua được cuộn cảm.",
            "Dòng điện biến thiên (cao tần) qua được tụ điện.",
            "Dòng điện một chiều qua được tụ điện."
        ],
        "correct": 2,
        "explanation": "Tụ điện không cho dòng điện một chiều đi qua nhưng cho dòng xoay chiều đi qua do quá trình nạp xả. Dung kháng $Z_C = \\frac{1}{\\omega C}$, tần số càng cao dung kháng càng nhỏ, dòng điện biến thiên (cao tần) dễ dàng đi qua."
    },
    {
        "question": "Câu phát biểu nào sau đây là đúng?",
        "answers": [
            "Lực Lorentz luôn luôn vuông góc với phương chuyển động của điện tích $q$.",
            "Công của lực Lorentz thực hiện trên hạt điện chuyển động phụ thuộc vào dạng của quãng đường di chuyển.",
            "Công của lực từ làm dịch chuyển một điện tích $q$ không phụ thuộc vào dạng đường đi, mà chỉ phụ thuộc vào điểm đầu và điểm cuối của đoạn đường dịch chuyển.",
            "Lực từ tác dụng lên hạt điện tích đứng yên."
        ],
        "correct": 0,
        "explanation": "Lực Lorentz có biểu thức $\\vec{F} = q[\\vec{v} \\times \\vec{B}]$, kết quả của tích có hướng là một vectơ luôn vuông góc với vận tốc $\\vec{v}$."
    },
    {
        "question": "Phát biểu nào sau đây là đúng về từ thông toàn phần gửi qua một mặt kín $S$ bất kỳ?",
        "answers": [
            "Bằng tổng các dòng điện.",
            "Bằng tổng đại số các dòng điện xuyên qua nó.",
            "Bằng tổng đại số các dòng điện gây ra từ trường.",
            "Thì bằng không."
        ],
        "correct": 3,
        "explanation": "Theo định lý Gauss đối với từ trường, từ thông qua một mặt kín bất kỳ luôn bằng không $\\oint_S \\vec{B} d\\vec{S} = 0$, thể hiện tính chất không có từ tích cô lập."
    },
    {
        "question": "Nguyên nhân nào dưới đây không sinh ra từ trường?",
        "answers": [
            "Nam châm.",
            "Điện trường biến đổi theo thời gian.",
            "Điện trường tĩnh.",
            "Dòng điện."
        ],
        "correct": 2,
        "explanation": "Điện trường tĩnh do các hạt mang điện đứng yên sinh ra, không biến thiên nên không sinh ra từ trường."
    },
    {
        "question": "Câu phát biểu nào sau đây là đúng?",
        "answers": [
            "Từ trường giữ vai trò truyền tương tác giữa các điện tích đứng yên.",
            "Đường sức từ trường là những đường cong hở.",
            "Từ trường không thể gây bởi các điện tích đứng yên trong hệ quy chiếu cố định.",
            "Từ trường là một môi trường giữa các dòng điện."
        ],
        "correct": 2,
        "explanation": "Các điện tích đứng yên trong một hệ quy chiếu chỉ sinh ra điện trường tĩnh, không sinh ra từ trường."
    },
    {
        "question": "Câu phát biểu nào sau đây là đúng?",
        "answers": [
            "Lực từ sinh công trên dòng điện dịch chuyển trong từ trường.",
            "Định luật III Newton không áp dụng được cho hai mạch điện kín.",
            "Định luật tác dụng và phản tác dụng (định luật III Newton) áp dụng được cho hai phần tử dòng điện bất kỳ.",
            "Hai dòng điện song song cùng chiều đẩy nhau; hai dòng điện song song ngược chiều thì hút nhau."
        ],
        "correct": 0,
        "explanation": "Khi một mạch điện mang dòng điện dịch chuyển trong từ trường, lực từ sẽ sinh công. Biểu thức công của lực từ là $dA = I d\\Phi$."
    },
    {
        "question": "Cho một khung dây kín chuyển động lại gần nam châm. Muốn có dòng điện cảm ứng trong cuộn dây điều kiện nào sau đây là không cần thiết?",
        "answers": [
            "Cả 3 điều kiện đều không cần thiết.",
            "Khung dây kín phải tiến đến gần cực Bắc của nam châm.",
            "Khung dây kín phải tiến đến gần cực Nam của nam châm.",
            "Nam châm phải có dạng hình chữ U."
        ],
        "correct": 3,
        "explanation": "Để sinh ra dòng điện cảm ứng chỉ cần có sự biến thiên từ thông qua khung dây. Hình dạng của nam châm không bắt buộc phải là hình chữ U."
    },
    {
        "question": "Một mạch kín chuyển động song song với đường sức từ của một từ trường đều. Dòng điện trong mạch:",
        "answers": [
            "Phụ thuộc vào diện tích của mạch.",
            "Bằng không.",
            "Phụ thuộc vào hình dáng của mạch.",
            "Phụ thuộc vào độ lớn của từ trường."
        ],
        "correct": 1,
        "explanation": "Khi di chuyển song song với đường sức từ, từ thông qua mạch luôn bằng 0 và không biến thiên, nên không sinh ra suất điện động và dòng điện cảm ứng bằng 0."
    },
    {
        "question": "Câu nào phát biểu sai?",
        "answers": [
            "Điện trường xoáy có các đường sức khép kín.",
            "Công của lực điện trường xoáy trong di chuyển điện tích đi một vòng kín khác không.",
            "Điện trường xoáy tương đương với điện trường tĩnh.",
            "Điện trường xoáy do từ trường biến đổi theo thời gian sinh ra."
        ],
        "correct": 2,
        "explanation": "Điện trường xoáy hoàn toàn khác điện trường tĩnh. Điện trường xoáy có đường sức khép kín và công dịch chuyển điện tích trên đường cong kín khác 0, trong khi điện trường tĩnh có công theo đường kín bằng 0."
    },
    {
        "question": "Từ trường có tính chất xoáy vì:",
        "answers": [
            "Từ trường biến đổi theo thời gian sinh ra điện trường xoáy.",
            "Các đường sức từ là các đường cong kín.",
            "Từ thông gửi qua một mặt kín bằng tổng đại số các cường độ dòng điện đi qua mặt kín đó.",
            "Công của từ lực làm di chuyển một mạch điện bằng tích của cường độ dòng điện và độ biến thiên từ thông."
        ],
        "correct": 1,
        "explanation": "Trường có tính chất xoáy (trường không có nguồn) là trường có các đường sức khép kín, không có điểm đầu và điểm cuối."
    },
    {
        "question": "Dòng điện Fucô là:",
        "answers": [
            "Dòng điện không đổi.",
            "Dòng điện xoay chiều.",
            "Dòng điện hỗ cảm.",
            "Dòng điện cảm ứng."
        ],
        "correct": 3,
        "explanation": "Dòng điện Fucô bản chất là dòng điện cảm ứng sinh ra trong khối vật dẫn khi vật dẫn chuyển động trong từ trường hoặc đặt trong từ trường biến thiên."
    },
    {
        "question": "Một dây dẫn có điện trở không đáng kể tạo thành mạch kín hình tròn chuyển động trong từ trường. Cường độ dòng điện cảm ứng không phụ thuộc vào:",
        "answers": [
            "Từ trường mạnh hay yếu.",
            "Đường kính dây dẫn.",
            "Đường kính vòng dây.",
            "Chiều dài của dây dẫn."
        ],
        "correct": 1,
        "explanation": "Do điện trở mạch được coi là 0 (siêu dẫn), dòng điện cảm ứng sinh ra chỉ nhằm mục đích duy trì từ thông tổng cộng qua mạch không đổi ($I = -\\Delta \\Phi / L$), không phụ thuộc vào điện trở hay đường kính tiết diện dây dẫn."
    },
    {
        "question": "Trong trường hợp nào sau đây không xuất hiện dòng điện cảm ứng?",
        "answers": [
            "Khung dây kín chuyển động vuông góc với một từ trường đều.",
            "Mạch không kín.",
            "Khung dây kín chuyển động song song với đường sức từ.",
            "Cả 3 trường hợp trên đều không xuất hiện dòng điện cảm ứng."
        ],
        "correct": 3,
        "explanation": "A và C không làm thay đổi từ thông qua khung, nên không có dòng. B hở mạch nên không có dòng. Do đó cả 3 đều không sinh ra dòng điện cảm ứng."
    },
    {
        "question": "Cách nào sau đây không thể tạo ra dòng điện xoay chiều?",
        "answers": [
            "Cho khung dây kín quay đều trong từ trường đều.",
            "Cho một đoạn dây dẫn quay đều trong từ trường đều.",
            "Cho từ trường biến đổi liên tục về độ lớn và chiều qua một khung dây.",
            "Cho từ trường quay đều quanh một khung dây kín nằm yên."
        ],
        "correct": 1,
        "explanation": "Một đoạn dây hở khi chuyển động sẽ xuất hiện suất điện động ở 2 đầu nhưng không tạo ra \"dòng điện\" vì không cấu thành mạch kín."
    },
    {
        "question": "Trường hợp nào sau đây ứng dụng hiện tượng cảm ứng điện từ?",
        "answers": [
            "Hiệu ứng bề mặt.",
            "Hiện tượng hỗ cảm.",
            "Cả 3 trường hợp trên đều đúng.",
            "Hiện tượng tự cảm."
        ],
        "correct": 2,
        "explanation": "Cả ba hiện tượng: tự cảm, hỗ cảm và hiệu ứng bề mặt (skin effect) đều là hệ quả của hiện tượng cảm ứng điện từ."
    },
    {
        "question": "Nguyên nhân sinh ra điện trường xoáy là:",
        "answers": [
            "Trường hấp dẫn.",
            "Từ trường không đổi.",
            "Điện trường tĩnh.",
            "Từ trường biến đổi theo thời gian."
        ],
        "correct": 3,
        "explanation": "Theo định luật cảm ứng điện từ Maxwell-Faraday, một từ trường biến thiên theo thời gian sẽ làm xuất hiện một điện trường xoáy."
    },
    {
        "question": "Định lý về dòng điện toàn phần (Ampe) có công thức: $\\oint_C \\vec{H} d\\vec{l} = \\sum_{k=1}^n I_k$ và được phát biểu đúng như sau:",
        "answers": [
            "Lưu số của vectơ cường độ từ trường dọc theo một vòng của đường cong kín (C) bất kỳ bằng tổng đại số các dòng điện.",
            "Lưu số của vectơ cường độ từ trường dọc theo một vòng của đường cong kín (C) bất kỳ bằng tổng các dòng điện.",
            "Lưu số của vectơ cường độ từ trường dọc theo một vòng của đường cong kín (C) bất kỳ bằng tổng đại số các dòng điện xuyên qua diện tích $S$ giới hạn bởi đường cong kín đó.",
            "Lưu số của vectơ cường độ từ trường dọc theo một vòng của đường cong kín (C) bất kỳ bằng tổng đại số các dòng điện xuyên qua diện tích $S$."
        ],
        "correct": 2,
        "explanation": "Định lý Ampere quy định lưu số cường độ từ trường dọc theo vòng kín bằng tổng đại số các dòng điện đi qua diện tích được giới hạn bởi chính vòng kín đó."
    },
    {
        "question": "Câu phát biểu nào sau đây là sai?",
        "answers": [
            "Từ trường không đổi không tác dụng lên hạt điện tích đứng yên.",
            "Công của lực từ làm dịch chuyển một điện tích $q$ không phụ thuộc vào dạng đường đi, mà chỉ phụ thuộc vào điểm đầu và điểm cuối của đoạn đường dịch chuyển.",
            "Lực Lorentz luôn vuông góc với phương chuyển động của điện tích $q$.",
            "Lực Lorentz không sinh công lên hạt điện chuyển động."
        ],
        "correct": 1,
        "explanation": "Lực từ không phải là trường thế, do đó công của lực từ sinh ra phụ thuộc vào đường đi của hạt hoặc dòng điện, chứ không chỉ phụ thuộc điểm đầu và điểm cuối."
    },
    {
        "question": "Cho một khung dây kín chuyển động lại gần nam châm. Muốn có dòng điện cảm ứng trong cuộn dây điều kiện nào sau đây là không cần thiết?",
        "answers": [
            "Nam châm phải có dạng hình chữ U.",
            "Cả 3 điều kiện đều không cần thiết.",
            "Khung dây kín phải tiến đến gần cực Bắc của nam châm.",
            "Khung dây kín phải tiến đến gần cực Nam của nam châm."
        ],
        "correct": 0,
        "explanation": "Chỉ cần có sự dịch chuyển tương đối giữa nam châm và khung dây để từ thông biến thiên. Hình dạng nam châm hay từ cực nào hướng tới đều không phải yếu tố quyết định bắt buộc duy nhất."
    },
    {
        "question": "Câu phát biểu nào sau đây là sai?",
        "answers": [
            "Phổ đường sức từ là những đường cong kín bao quanh các dòng điện.",
            "Từ trường gây bởi các điện tích chuyển động trong hệ quy chiếu ta xét.",
            "Từ trường không đổi gây bởi điện trường không đổi.",
            "Từ trường gây bởi các dòng điện và các nam châm."
        ],
        "correct": 2,
        "explanation": "Điện trường không đổi không biến thiên nên không thể sinh ra từ trường theo thuyết Maxwell."
    },
    {
        "question": "Nguyên nhân sinh ra suất điện động cảm ứng trong vòng dây dẫn là:",
        "answers": [
            "Bản chất của dây dẫn.",
            "Cả 3 nguyên nhân trên đều đúng.",
            "Từ trường biến đổi theo thời gian.",
            "Nhiệt độ của dây dẫn."
        ],
        "correct": 2,
        "explanation": "Sự biến thiên từ thông (do từ trường thay đổi theo thời gian hoặc thay đổi diện tích, góc) là nguyên nhân duy nhất sinh ra suất điện động cảm ứng (Định luật Faraday)."
    },
    {
        "question": "Trường hợp nào sau đây không xuất hiện dòng điện cảm ứng?",
        "answers": [
            "Khung dây kín chuyển động tịnh tiến trong từ trường đều, mặt phẳng khung dây luôn song song với đường sức từ.",
            "Khung dây kín tiến đến gần một nam châm hình chữ U.",
            "Khung dây kín chuyển động quay trong từ trường đều.",
            "Khung dây kín tiến đến gần một nam châm thẳng."
        ],
        "correct": 0,
        "explanation": "Khi chuyển động tịnh tiến và song song với đường sức từ, từ thông qua khung dây luôn bằng 0 (không đổi) nên không xuất hiện suất điện động cảm ứng."
    },
    {
        "question": "Câu nào phát biểu sai?",
        "answers": [
            "Dòng điện dịch cùng độ lớn với dòng điện dẫn trong mạch.",
            "Dòng điện dịch tương đương với điện trường biến đổi theo thời gian về phương diện sinh ra từ trường.",
            "Dòng điện dịch là dòng các hạt điện chuyển động có hướng.",
            "Dòng điện dịch cùng chiều với dòng điện dẫn trong mạch."
        ],
        "correct": 2,
        "explanation": "Dòng điện dịch có bản chất là sự biến thiên của điện trường theo thời gian, không phải là sự chuyển động của các hạt mang điện như dòng điện dẫn."
    },
    {
        "question": "Câu phát biểu nào sau đây là đúng?",
        "answers": [
            "Phổ đường sức của từ trường đều là những đường tròn đồng tâm, có tâm nằm trên dòng điện.",
            "Từ trường không đổi làm xuất hiện điện trường xoáy.",
            "Từ trường biến thiên tuần hoàn làm xuất hiện điện trường tĩnh.",
            "Từ trường biến thiên theo thời gian $t$ làm xuất hiện điện trường xoáy."
        ],
        "correct": 3,
        "explanation": "Theo phương trình Maxwell-Faraday, từ trường biến thiên sinh ra điện trường xoáy."
    },
    {
        "question": "Câu phát biểu nào sau đây là sai?",
        "answers": [
            "Ánh sáng là sóng điện từ, ánh sáng thấy được có bước sóng $\\lambda$ từ $0,76 \\mu m$ đến $0,4 \\mu m$.",
            "Sóng điện từ có thể tồn tại ngay khi không có điện tích ($\\rho = 0$) và dòng điện ($\\vec{j} = 0$).",
            "Sóng điện từ không phản xạ, khúc xạ, … được như ánh sáng.",
            "Về hình thức phương trình toán học, dạng phương trình sóng điện từ và sóng cơ giống nhau, nhưng về bản chất hai loại sóng đó khác nhau."
        ],
        "correct": 2,
        "explanation": "Ánh sáng là một dạng sóng điện từ. Sóng điện từ có đầy đủ các tính chất của sóng như phản xạ, khúc xạ, giao thoa, nhiễu xạ."
    },
    {
        "question": "Câu phát biểu nào sau đây là sai?",
        "answers": [
            "Từ trường không đổi và điện trường không đổi có thể chuyển hoá cho nhau.",
            "Từ trường biến thiên theo thời gian $t$ và điện trường biến thiên theo $t$ có thể chuyển hoá cho nhau.",
            "Trường điện từ là sự hợp nhất giữa điện trường và từ trường biến thiên theo $t$ và lan truyền dưới dạng sóng điện từ.",
            "Sóng điện từ lan truyền trong chân không và trong môi trường với vận tốc khác nhau."
        ],
        "correct": 0,
        "explanation": "Từ trường và điện trường không đổi không có mối liên hệ sinh ra nhau. Chỉ có từ trường và điện trường biến thiên mới tạo ra nhau."
    },
    {
        "question": "Theo định luật Biot-Savart-Laplace, vectơ cảm ứng từ do phần tử dòng gây ra tại điểm cách nó một khoảng $r$, có biểu thức:",
        "answers": [
            "$d\\vec{B} = \\frac{\\mu_0 \\mu}{4\\pi} \\frac{I [d\\vec{l} \\times \\vec{r}]}{r^3}$",
            "$d\\vec{B} = \\frac{\\mu_0 \\mu}{4\\pi} \\frac{I d\\vec{l}}{r^2}$",
            "$d\\vec{B} = I [d\\vec{l} \\times \\vec{r}]$",
            "$d\\vec{B} = \\frac{I d\\vec{l}}{r^3}$"
        ],
        "correct": 0,
        "explanation": "Định luật Biot-Savart-Laplace dạng véctơ sử dụng tích có hướng giữa chiều phần tử dòng điện và véctơ vị trí $\\vec{r}$, chia cho $r^3$ để đảm bảo đúng tỉ lệ nghịch với bình phương khoảng cách."
    },
    {
        "question": "Cường độ từ trường tại một điểm bên trong một ống dây hình xuyến có dòng điện $I$ được xác định bởi công thức (với $n$: số vòng dây, $R$: bán kính của ống dây):",
        "answers": [
            "$H = \\frac{n I}{2\\pi R}$",
            "$H = n I$",
            "$H = \\frac{n I}{R}$",
            "$H = n I 2\\pi R$"
        ],
        "correct": 0,
        "explanation": "Áp dụng định lý dòng toàn phần cho vòng tròn bán kính $R$ bên trong lõi hình xuyến: $H \\cdot 2\\pi R = nI \\Rightarrow H = \\frac{nI}{2\\pi R}$."
    },
    {
        "question": "Câu phát biểu nào sau đây là đúng?",
        "answers": [
            "Dòng Fucô được ứng dụng để tôi lớp kim loại ở lớp bề mặt.",
            "Trong mạch điện có mắc cuộn cảm $L$, khi đóng mạch chỉ một phần điện năng do nguồn điện không đổi phát ra biến thành nhiệt, một phần biến thành năng lượng từ trường trong cuộn cảm.",
            "Điện trường biến đổi sẽ gây ra từ trường.",
            "Năng lượng từ trường trong cuộn cảm định xứ trên dòng điện $i$."
        ],
        "correct": 1,
        "explanation": "Khi đóng mạch có cuộn cảm $L$, nguồn phải tốn một công để chống lại suất điện động tự cảm sinh ra. Phần công này chuyển hóa thành năng lượng từ trường $W = \\frac{1}{2} L i^2$ tích lũy trong cuộn cảm, phần còn lại tỏa nhiệt."
    },
    {
        "question": "Từ thông gửi qua diện tích $dS$ là đại lượng được xác định bởi:",
        "answers": [
            "$d\\Phi_m = \\vec{B} \\cdot d\\vec{S}$",
            "$d\\Phi_m = B \\cdot dS$",
            "$d\\Phi_m = \\vec{B} \\times d\\vec{S}$",
            "$d\\Phi_m = \\frac{B}{dS}$"
        ],
        "correct": 0,
        "explanation": "Từ thông vi phân được định nghĩa bằng tích vô hướng giữa véctơ cảm ứng từ $\\vec{B}$ và véctơ pháp tuyến diện tích $d\\vec{S}$."
    },
    {
        "question": "Câu phát biểu nào sau đây là đúng về sự bảo toàn từ thông?",
        "answers": [
            "Biểu thức toán học biểu diễn sự bảo toàn của từ thông gửi qua mặt kín $S$: $\\oint_S \\vec{B} d\\vec{S} = 0$.",
            "Lưu số của cường độ điện trường tĩnh theo đường cong kín bằng: $\\oint_C \\vec{E} d\\vec{l} \\neq 0$.",
            "Điện thông gửi qua một mặt kín bất kỳ bằng không.",
            "Từ thông qua mạch luôn được bảo toàn."
        ],
        "correct": 0,
        "explanation": "Định lý Gauss cho từ trường khẳng định không có từ tích cô lập, do đó tổng từ thông qua bất kỳ mặt kín nào luôn bằng 0."
    },
    {
        "question": "Câu phát biểu nào sau đây là đúng?",
        "answers": [
            "Giả sử có cảm ứng từ $B$ biến thiên theo $t$ qua mạch dẫn kín. Nếu mạch đứng yên thì không xuất hiện dòng điện cảm ứng.",
            "Công của lực từ trong sự dịch chuyển mạch điện kín bất kỳ trong từ trường bằng tích cường độ $I$ và độ biến thiên từ thông $\\Delta\\Phi$ quét bởi mạch điện là $A = I \\Delta\\Phi$.",
            "Dòng điện cảm ứng xuất hiện trong mạch dẫn kín khi từ thông gửi qua mạch đó không đổi theo thời gian $t$.",
            "Định luật Lentz không áp dụng được cho các hiện tượng tự cảm."
        ],
        "correct": 1,
        "explanation": "Công của lực từ tác dụng lên một mạch điện kín khi dịch chuyển trong từ trường được tính bằng độ lớn dòng điện $I$ nhân với độ biến thiên từ thông qua mạch $dA = I d\\Phi$."
    },
    {
        "question": "Câu phát biểu nào sau đây là sai?",
        "answers": [
            "Điện trường biến thiên tuần hoàn theo thời gian $t$ làm xuất hiện từ trường biến thiên tuần hoàn theo $t$.",
            "Điện trường không đổi gây ra từ trường không đổi.",
            "Phổ đường sức của từ trường đều là những đường thẳng song song cách đều nhau.",
            "Từ trường biến thiên theo thời gian $t$ làm xuất hiện điện trường xoáy."
        ],
        "correct": 1,
        "explanation": "Chỉ có điện trường biến thiên mới sinh ra từ trường, còn điện trường tĩnh (không đổi) không sinh ra từ trường."
    },
    {
        "question": "Câu phát biểu nào sau đây là đúng?",
        "answers": [
            "Năng lượng điện trường của tụ điện định xứ trên các điện tích của hai bản tụ.",
            "Điện tích của vật dẫn cân bằng tĩnh điện (nếu có) chỉ phân bố trên bề mặt vật dẫn.",
            "Năng lượng từ trường của cuộn cảm định xứ trên các vòng dây có dòng điện của cuộn cảm.",
            "Công của lực tĩnh điện khi dịch chuyển điện tích $q$ trên mặt đẳng thế luôn khác không."
        ],
        "correct": 1,
        "explanation": "Ở trạng thái cân bằng tĩnh điện, cường độ điện trường bên trong vật dẫn bằng 0, do đó mọi điện tích dư (nếu có) chỉ phân bố trên bề mặt ngoài của vật dẫn."
    },
    {
        "question": "Câu phát biểu nào sau đây là đúng?",
        "answers": [
            "Từ trường biến thiên theo thời gian $t$ và điện trường biến thiên theo $t$ có thể chuyển hoá cho nhau.",
            "Từ trường và điện trường có thể chuyển hoá cho nhau.",
            "Sóng điện từ lan truyền trong chân không và trong môi trường với vận tốc như nhau và bằng $c = 3.10^8$ m/s.",
            "Trường điện từ là sự hợp nhất giữa điện trường và từ trường."
        ],
        "correct": 3,
        "explanation": "Điện trường và từ trường là hai mặt thể hiện của một trường thống nhất duy nhất gọi là trường điện từ."
    },
    {
        "question": "Câu phát biểu nào sau đây là đúng?",
        "answers": [
            "Phần tử dòng điện $I_0 d\\vec{l}_0$ đặt trong từ trường chịu tác dụng của từ lực Ampe bằng $d\\vec{F} = I_0 [d\\vec{l}_0 \\times \\vec{B}]$.",
            "Độ lớn của cảm ứng từ $\\vec{B}$ gây bởi một dòng điện tại một khoảng cách $r$ tỷ lệ nghịch với $r$ tính từ dòng điện đến điểm đó.",
            "Từ trường không tuân theo nguyên lý chồng chất từ trường.",
            "Phổ đường sức của điện trường xoáy là những đường cong hở."
        ],
        "correct": 0,
        "explanation": "Biểu thức của lực từ (lực Ampere) tác dụng lên một phần tử dòng điện $I_0 d\\vec{l}_0$ đặt trong từ trường có cảm ứng từ $\\vec{B}$ là $d\\vec{F} = I_0 [d\\vec{l}_0 \\times \\vec{B}]$."
    },
    {
        "question": "Câu phát biểu nào sau đây là đúng?",
        "answers": [
            "Để giảm tác dụng của dòng điện Fucô, trong các máy biến thế người ta dùng cả khối kim loại làm lõi biến thế.",
            "Cho dòng điện cao tần chạy qua dây dẫn, nếu tần số dòng điện rất lớn, dòng điện chỉ chạy ở một lớp rất mỏng của mặt ngoài dây dẫn.",
            "Hiệu ứng bề mặt được ứng dụng để nấu chảy kim loại trong chân không.",
            "Khi đóng mạch điện, dòng điện tự cảm cùng chiều với chiều của dòng điện do nguồn điện."
        ],
        "correct": 1,
        "explanation": "Đó chính là hiện tượng hiệu ứng bề mặt (hay hiệu ứng da), khi tần số càng cao thì dòng điện càng có xu hướng tập trung ở lớp mỏng ngoài cùng của vật dẫn."
    },
    {
        "question": "Phát biểu nào sau đây là đúng?",
        "answers": [
            "Từ trường biến đổi theo thời gian gây ra dòng điện dịch.",
            "Từ trường biến đổi theo thời gian gây ra điện trường xoáy.",
            "Từ trường biến đổi theo thời gian có công bằng không khi làm di chuyển một điện tích $q$ theo đường cong kín bất kỳ.",
            "Từ trường biến đổi theo thời gian là trường có đường sức khép kín."
        ],
        "correct": 1,
        "explanation": "Định luật Maxwell-Faraday quy định rằng một từ trường biến thiên theo thời gian sẽ tạo ra một điện trường xoáy bao quanh nó."
    },
    {
        "question": "Câu phát biểu nào sau đây là đúng?",
        "answers": [
            "Sóng điện từ và sóng cơ đều lan truyền được trong chân không.",
            "Sóng điện từ không mang theo năng lượng.",
            "Bản chất sóng điện từ và sóng cơ là như nhau.",
            "Sóng điện từ phẳng đơn sắc là sóng ngang, trong đó 3 vectơ $\\vec{E}$, $\\vec{B}$, $\\vec{v}$ theo thứ tự lập thành một tam diện thuận."
        ],
        "correct": 3,
        "explanation": "Sóng điện từ là sóng ngang, trong đó các vectơ cường độ điện trường $\\vec{E}$, cảm ứng từ $\\vec{B}$ dao động vuông góc với nhau và vuông góc với phương truyền sóng $\\vec{v}$, tạo thành tam diện thuận."
    },
    {
        "question": "Câu phát biểu nào sau đây là sai?",
        "answers": [
            "Định luật tác dụng và phản tác dụng (định luật III Newton) áp dụng được cho hai phần tử dòng điện bất kỳ.",
            "Lực từ sinh công trên dòng điện dịch chuyển trong từ trường.",
            "Sóng điện từ là sóng ngang.",
            "Định luật III Newton áp dụng được cho hai mạch điện kín."
        ],
        "correct": 0,
        "explanation": "Định luật III Newton không áp dụng được trực tiếp ở dạng vi phân cho hai phần tử dòng điện bất kỳ do lực tương tác của chúng không phải lúc nào cũng cùng phương ngược chiều."
    }
];
