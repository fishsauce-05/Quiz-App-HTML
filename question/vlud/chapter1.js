const vlud1 = [
    {
        question: "Điện thông qua diện tích $dS$ là một đại lượng:",
        answers: [
        "có độ lớn bằng số đường cảm ứng điện qua một đơn vị diện tích đặt vuông góc với các đường sức.",
        "có độ lớn tỉ lệ với số đường cảm ứng điện qua diện tích đó.",
        "có độ lớn bằng số đường cảm ứng điện qua diện tích dS đặt vuông góc với các đường cảm ứng.",
        "có độ lớn bằng số đường cảm ứng điện qua một đơn vị diện tích đặt tại đó."
        ],
        correct: 2,
        explanation: "Về mặt ý nghĩa hình học, điện thông qua một diện tích dS có trị số bằng số đường sức (đường cảm ứng điện) xuyên qua diện tích đó khi nó được đặt vuông góc với các đường sức điện."
    },
    {
        question: "Cường độ điện trường tại một điểm là đại lượng vật lý được đo bằng:",
        answers: [
        "Tỉ số giữa lực điện trường tác dụng lên điện tích $q$ và điện tích đó.",
        "Lực điện trường tác dụng lên điện tích $q$ đặt tại điểm đó.",
        "Lực tác dụng của điện trường lên một đơn vị điện tích dương đặt tại điểm đó.",
        "Lực tác dụng lên điện tích $q$ đặt tại điểm đó nhân với điện tích đó."
        ],
        correct: 0,
        explanation: "Theo định nghĩa toán học, cường độ điện trường $\\vec{E} = \\frac{\\vec{F}}{q}$, do đó nó được đo bằng tỉ số giữa lực điện trường tác dụng lên điện tích thử $q$ và độ lớn của điện tích đó."
    },
    {
        question: "Nếu đặt lên hai mặt đối diện của một tinh thể điện môi một hiệu điện thế xoay chiều thì tinh thể sẽ:",
        answers: [
        "bị nén, giãn liên tiếp và dao động theo tần số của hiệu điện thế xoay chiều.",
        "bị nén lại.",
        "bị giãn ra.",
        "không thay đổi gì."
        ],
        correct: 0,
        explanation: "Đây là hiệu ứng áp điện nghịch. Dưới tác dụng của điện trường biến thiên (xoay chiều), tinh thể điện môi sẽ bị biến dạng cơ học (nén, giãn) theo cùng tần số của điện trường."
    },
{
question: "Khi đặt khối điện môi trong điện trường ngoài thì điện tích xuất hiện ở hai mặt giới hạn (đối diện với phương vectơ cường độ điện trường) của khối điện môi là:",
answers: [
"các điện tích tự do.",
"các ion dương tự do.",
"các điện tích liên kết.",
"các electron hóa trị."
],
correct: 2,
explanation: "Sự phân cực điện môi làm xuất hiện các điện tích trên bề mặt giới hạn. Các điện tích này không thể di chuyển tự do mà bị ràng buộc ở các phân tử, được gọi là các điện tích liên kết."
},
{
question: "Tụ điện là:",
answers: [
"hệ 2 vật dẫn ở trạng thái điện hưởng toàn phần.",
"một vật dẫn cô lập.",
"một vật dẫn tích điện.",
"hệ 2 vật dẫn ở trạng thái điện hưởng một phần."
],
correct: 0,
explanation: "Tụ điện được cấu tạo bởi 2 vật dẫn đặt gần nhau và cách điện với nhau, đường sức từ vật này sẽ kết thúc hoàn toàn ở vật kia, tạo thành hệ thống hưởng ứng điện toàn phần."
},
{
question: "Bản chất dòng điện trong kim loại là dòng chuyển dời có hướng của:",
answers: [
"các ion âm.",
"các electron.",
"cả 3 loại hạt điện trên.",
"các ion dương."
],
correct: 1,
explanation: "Trong kim loại, các hạt tải điện tự do duy nhất là các electron. Sự chuyển dời có hướng của các electron tự do này tạo thành dòng điện."
},
{
question: "Vật dẫn cân bằng tĩnh điện là một vật dẫn:",
answers: [
"không mang điện.",
"có các hạt mang điện ở trạng thái chuyển động.",
"có số các hạt điện dương bằng số các hạt điện âm.",
"có các hạt mang điện ở trạng thái đứng yên."
],
correct: 3,
explanation: "Trạng thái cân bằng tĩnh điện của vật dẫn là trạng thái trong đó không có dòng chuyển dời có hướng của các hạt mang điện, tức là các hạt điện ở trạng thái vĩ mô đứng yên."
},
{
question: "Khi đặt khối điện môi trong điện trường ngoài thì điện trường trong chất điện môi:",
answers: [
"bằng điện trường ngoài.",
"không có mối liên hệ gì với điện trường ngoài.",
"giảm $\\varepsilon$ lần so với điện trường ngoài.",
"tăng $\\varepsilon$ lần so với điện trường ngoài."
],
correct: 2,
explanation: "Do hiện tượng phân cực, điện trường sinh ra bởi các điện tích liên kết có chiều ngược với điện trường ngoài, làm cho điện trường tổng hợp bên trong điện môi giảm đi $\\varepsilon$ lần (hằng số điện môi)."
},
{
question: "Câu phát biểu nào sau đây là đúng?",
answers: [
"Công của lực tĩnh điện khi dịch chuyển điện tích $q$ trên mặt đẳng thế luôn khác không.",
"Đường sức điện trường luôn vuông góc với mặt đẳng thế.",
"Điện tích của vật dẫn cân bằng tĩnh điện (nếu có) chỉ phân bố bên trong vật dẫn.",
"Năng lượng điện trường của tụ điện định xứ trên các điện tích của 2 bản tụ."
],
correct: 1,
explanation: "Đường sức điện trường luôn vuông góc với các mặt đẳng thế tại mọi điểm. Công trên mặt đẳng thế bằng 0, điện tích vật dẫn phân bố ở bề mặt, và năng lượng điện trường định xứ trong không gian chứa điện trường."
},
{
question: "Tính chất của vật dẫn cân bằng tĩnh điện:",
answers: [
"Vật dẫn cân bằng tĩnh điện là một khối đẳng thế.",
"Cường độ điện trường tại mọi điểm bên trong vật dẫn bằng không.",
"Cả 3 tính chất kia đều đúng.",
"Điện tích chỉ phân bố trên bề mặt của vật dẫn cân bằng tĩnh điện."
],
correct: 2,
explanation: "Một vật dẫn cân bằng tĩnh điện có 3 tính chất cơ bản: E bên trong bằng 0, là một khối đẳng thế, và điện tích (nếu có) chỉ phân bố trên bề mặt."
},
{
question: "Theo định nghĩa, suất điện động của nguồn điện là đại lượng:",
answers: [
"có giá trị bằng công của lực lạ làm dịch chuyển một đơn vị điện tích dương một vòng quanh mạch kín của nguồn đó.",
"được xác định bởi $\\oint_C \\vec{E} \\cdot d\\vec{s}$ với $\\vec{E}$ là cường độ tĩnh điện.",
"có giá trị bằng công của lực tĩnh điện.",
"có giá trị bằng công của lực điện trường làm dịch chuyển một đơn vị điện tích dương một vòng quanh mạch kín của nguồn đó."
],
correct: 0,
explanation: "Suất điện động $\\mathcal{E}$ đặc trưng cho khả năng thực hiện công của lực lạ bên trong nguồn điện, bằng công của lực lạ di chuyển $+1C$ dọc theo mạch kín."
},
{
question: "Câu nào phát biểu sai?",
answers: [
"Điện trường xoáy có các đường sức khép kín.",
"Công của lực điện trường xoáy trong di chuyển điện tích đi một vòng kín khác không.",
"Điện trường xoáy tương đương với điện trường tĩnh.",
"Điện trường xoáy do từ trường biến đổi theo thời gian sinh ra."
],
correct: 2,
explanation: "Điện trường xoáy và điện trường tĩnh hoàn toàn khác nhau. Điện trường tĩnh là trường thế (công đi một vòng kín bằng 0, đường sức hở), còn điện trường xoáy không phải là trường thế (đường sức khép kín)."
},
{
question: "Điện thế tại một điểm trong điện trường là:",
answers: [
"Một đại lượng bằng công của lực tĩnh điện trong sự dịch chuyển một điện tích dương từ điểm đó đến vô cùng.",
"Một đại lượng bằng công của lực tĩnh điện trong sự dịch chuyển một điện tích dương từ vô cùng đến điểm đó.",
"Một đại lượng bằng công của lực tĩnh điện trong sự dịch chuyển một đơn vị điện tích dương từ vô cùng đến điểm đó.",
"Một đại lượng bằng công của lực tĩnh điện trong sự dịch chuyển một đơn vị điện tích dương từ điểm đó ra xa vô cùng."
],
correct: 3,
explanation: "Điện thế $V = \\frac{A_{M \\to \\infty}}{q}$. Nó có trị số bằng công của lực điện trường dịch chuyển 1 đơn vị điện tích dương từ điểm đó ra xa vô cực."
},
{
question: "Câu phát biểu nào sau đây là đúng?",
answers: [
"Thông lượng điện cảm $D$ gửi qua mặt kín bao quanh điện tích $(q>0)$ luôn bằng không.",
"Phổ đường sức điện trường $E$ gián đoạn tại mặt ngăn cách hai môi trường có hằng số điện môi khác nhau.",
"Phổ đường sức điện cảm $D$ không liên tục tại mặt ngăn cách hai môi trường có $\\varepsilon$ khác nhau.",
"Thông lượng của điện trường $E$ gửi qua mặt kín bằng tổng đại số các điện tích nằm trong mặt kín đó."
],
correct: 1,
explanation: "Điện trường $\\vec{E}$ phụ thuộc vào hằng số điện môi $\\varepsilon$, nên khi đi qua mặt ngăn cách 2 môi trường nó sẽ bị thay đổi đột ngột (gián đoạn). Trong khi đó, đường sức điện cảm $\\vec{D}$ thì liên tục."
},
{
question: "Các chất điện môi được phân loại là:",
answers: [
"Điện môi tinh thể.",
"Điện môi có phân tử không phân cực.",
"Điện môi có phân tử tự phân cực (có cực).",
"Cả 3 đáp án kia đều đúng."
],
correct: 3,
explanation: "Người ta thường phân loại điện môi thành 3 loại chính: điện môi có phân tử không phân cực, có phân tử phân cực (có cực) và điện môi tinh thể (mạng tinh thể ion)."
},
{
question: "Cường độ dòng điện qua diện tích $S$ là một đại lượng:",
answers: [
"có trị số bằng điện lượng chuyển qua diện tích ấy trong một đơn vị thời gian.",
"có trị số bằng điện lượng chuyển qua một đơn vị diện tích trong một đơn vị thời gian.",
"vectơ cùng chiều với chiều chuyển động của các điện tích dương.",
"có trị số bằng điện lượng chuyển qua diện tích $S$ vuông góc với các đường dòng."
],
correct: 0,
explanation: "Theo định nghĩa, $I = \\frac{dq}{dt}$, cường độ dòng điện là đại lượng đo bằng lượng điện tích dq chuyển qua tiết diện S trong một đơn vị thời gian dt."
},
{
question: "Thông lượng cảm ứng điện qua một mặt kín $S$ bằng:",
answers: [
"tổng đại số các điện tích ở bên trong và bên ngoài mặt kín ấy.",
"tổng đại số các điện tích chứa bên trong mặt kín ấy.",
"tổng đại số các điện tích gây ra điện trường.",
"tổng các điện tích chứa bên trong mặt kín ấy."
],
correct: 1,
explanation: "Theo định lý Ostrogradsky-Gauss đối với véc-tơ điện cảm $\\vec{D}$: $\\oint_S \\vec{D} \\cdot d\\vec{S} = \\sum q_{trong}$. (Bằng tổng đại số các điện tích nằm TRONG mặt kín)."
},
{
question: "Vật dẫn kim loại là vật có các điện tích tự do là:",
answers: [
"các ion dương.",
"cả 3 loại điện tích.",
"các ion âm.",
"các electron."
],
correct: 3,
explanation: "Trong kim loại, các nguyên tử bị mất electron hóa trị trở thành ion dương liên kết chặt chẽ tạo thành mạng tinh thể, còn các electron thoát ra trở thành electron tự do."
},
{
question: "Câu phát biểu nào sau đây là đúng?",
answers: [
"Trường tĩnh điện do từ trường không đổi sinh ra.",
"Trường tĩnh điện gây bởi điện tích $q$ đứng yên trong hệ quy chiếu cố định.",
"Trường tĩnh điện do dòng điện không đổi sinh ra.",
"Điện trường là một môi trường giữa các điện tích."
],
correct: 1,
explanation: "Trường tĩnh điện (điện trường tĩnh) được định nghĩa là điện trường sinh ra bởi các điện tích đứng yên so với một hệ quy chiếu quan sát."
},
{
question: "Câu phát biểu nào sau đây là đúng?",
answers: [
"Vectơ cường độ điện trường của trường tĩnh điện luôn hướng về phía điện thế tăng.",
"Lực tĩnh điện giữa hai điện tích điểm giảm tỷ lệ nghịch với bậc nhất của khoảng cách.",
"Thế năng tương tác giữa hai điện tích điểm tỷ lệ nghịch với bình phương khoảng cách.",
"Phổ đường sức của điện trường đều là những đường thẳng song song và cách đều nhau."
],
correct: 3,
explanation: "Điện trường đều có vectơ $\\vec{E}$ tại mọi điểm là như nhau về hướng và độ lớn, nên các đường sức là các đường thẳng song song, cùng chiều và cách đều nhau."
},
{
question: "Điện môi là chất:",
answers: [
"dẫn điện.",
"không có điện tích.",
"bán dẫn.",
"cách điện."
],
correct: 3,
explanation: "Trong vật lý, chất điện môi là những chất không dẫn điện (chất cách điện) do hầu như không có các điện tích tự do."
},
{
question: "Trường lực do nguồn điện tạo ra là:",
answers: [
"trường lực lạ phi tĩnh điện.",
"điện trường tĩnh.",
"trường hấp dẫn.",
"từ trường không đổi."
],
correct: 0,
explanation: "Để duy trì hiệu điện thế và tạo ra dòng điện liên tục, bên trong nguồn điện phải có các 'lực lạ' (không phải lực tĩnh điện, thường là lực hóa học, từ trường...) để kéo hạt tải điện ngược chiều điện trường tĩnh."
},
{
question: "Công của lực điện trường làm di chuyển điện tích điểm $q$ từ điểm $M$ đến điểm $N$ trong điện trường thì:",
answers: [
"không phụ thuộc vào vị trí của điểm đầu và điểm cuối của quãng đường di chuyển.",
"không phụ thuộc vào dạng của quãng đường di chuyển mà chỉ phụ thuộc vào vị trí của điểm đầu và điểm cuối.",
"phụ thuộc vào dạng của quãng đường di chuyển.",
"không phụ thuộc vào độ lớn của điện tích di chuyển."
],
correct: 1,
explanation: "Điện trường tĩnh là một trường thế, do đó công của lực điện trường tĩnh không phụ thuộc vào hình dạng đường đi, mà chỉ phụ thuộc vào tọa độ điểm đầu và điểm cuối."
},
{
question: "Câu phát biểu nào sau đây là đúng?",
answers: [
"Các đường sức điện trường cắt nhau.",
"Phổ các đường sức của điện trường đều là những đường tròn đồng tâm.",
"Lực tĩnh điện sinh công $A \\neq 0$ khi dịch chuyển một hạt điện tích theo một đường cong kín.",
"Đường sức tĩnh điện là đường cong hở xuất phát từ điện tích dương và tận cùng trên các điện tích âm."
],
correct: 3,
explanation: "Tính chất của đường sức tĩnh điện: là các đường hở, không bao giờ cắt nhau, đi ra từ điện tích dương và đi vào điện tích âm (hoặc tận cùng ở vô cực)."
},
{
question: "Tính chất của điện môi đặc biệt (điện môi Secnhet) là:",
answers: [
"Sau khi tắt điện trường ngoài, điện môi vẫn còn bị phân cực (hiện tượng trễ).",
"Trong một khoảng nhiệt độ nào đó, hằng số điện môi $\\varepsilon$ rất lớn và phụ thuộc vào $E$.",
"Cả 3 đáp án trên đều đúng.",
"Khi tăng nhiệt độ lên quá nhiệt độ Curie, các tính chất đặc biệt biến mất."
],
correct: 2,
explanation: "Điện môi Seignette (Ferroelectric) có tính chất đặc biệt giống sắt từ: có hiện tượng trễ, $\\varepsilon$ rất lớn và không hằng số, và mất tính chất đặc biệt khi vượt quá nhiệt độ Curie."
},
{
question: "Câu phát biểu nào sau đây là sai?",
answers: [
"Trường tĩnh điện $\\vec{E}$ tác dụng lên điện tích $q$ đứng yên.",
"Trường tĩnh điện $\\vec{E}$ tác dụng lên cả điện tích $q$ đứng yên và chuyển động.",
"Trường tĩnh điện $\\vec{E}$ tác dụng lên điện tích $q$ chuyển động.",
"Trường tĩnh điện $\\vec{E}$ tác dụng lực điện lên dòng điện không đổi."
],
correct: 3,
explanation: "Dòng điện không đổi trong dây dẫn vĩ mô thì dây dẫn trung hòa về điện, do đó điện trường tĩnh bên ngoài không tác dụng lực tổng hợp lên toàn bộ dây mang dòng điện (chỉ từ trường mới tác dụng lực từ lên dòng điện)."
},
{
question: "Dòng điện trong kim loại là dòng chuyển dời có hướng của:",
answers: [
"các electron tự do.",
"các ion dương.",
"các hạt mang điện.",
"các ion âm."
],
correct: 0,
explanation: "Hạt tải điện trong kim loại thuần túy là các electron tự do di chuyển ngược chiều điện trường."
},
    {
        question: "Câu nào phát biểu sau đây là sai?",
        answers: [
        "Đặt một vật dẫn mang điện tích $q$ vào trong điện trường ngoài $\\vec{E} \\neq 0$. Điện trường trong vật dẫn luôn bằng không.",
        "Đặt một vật dẫn không mang điện trong điện trường ngoài $\\vec{E} \\neq 0$. Điện trường trong vật dẫn khác không.",
        "Vật dẫn cân bằng tĩnh điện là một vật đẳng thế.",
        "Cường độ điện trường trong một vật dẫn cân bằng tĩnh điện luôn bằng không."
        ],
        correct: 1,
        explanation: "Dù vật dẫn có mang điện hay không, khi đặt vào điện trường ngoài và đạt trạng thái cân bằng tĩnh điện thì cường độ điện trường bên trong vật dẫn LUÔN luôn bằng 0."
    },
    {
        question: "Công thức tính cường độ điện trường tại một điểm bên trong quả cầu kim loại bán kính $R$, tích điện $Q$, cách tâm cầu một khoảng $r < R$:",
        answers: [
        "$E = 0$",
        "$E = k\\frac{|Q|}{R^2}$",
        "$E = k\\frac{|Q|}{r^2}$",
        "$E = k\\frac{|Q| \\cdot r}{R^3}$"
        ],
        correct: 0,
        explanation: "Quả cầu kim loại là một vật dẫn. Ở trạng thái cân bằng tĩnh điện, cường độ điện trường tại mọi điểm bên trong vật dẫn luôn bằng 0."
    },
{
question: "Công thức tính cường độ điện trường tại một điểm bên ngoài quả cầu kim loại bán kính $R$, tích điện $Q$, cách tâm cầu một khoảng $r > R$:",
answers: [
"$E = 0$",
"$E = \\frac{|Q|}{4\\pi\\varepsilon_0\\varepsilon R^2}$",
"$E = \\frac{|Q|}{4\\pi\\varepsilon_0\\varepsilon r^2}$",
"$E = \\frac{|Q|}{4\\pi\\varepsilon_0\\varepsilon r}$"
],
correct: 2,
explanation: "Đối với một điểm nằm ngoài quả cầu kim loại mang điện phân bố đều, điện trường được tính toán giống hệt như toàn bộ điện tích $Q$ tập trung tại tâm quả cầu."
},
{
question: "Lực tĩnh điện $F$ do điện tích điểm $q$ tác dụng lên điện tích điểm $q_0$ đặt cách nó một khoảng $r$ bằng:",
answers: [
"$F = k\\frac{|q q_0|}{r}$",
"$F = k\\frac{|q q_0|}{\\varepsilon r^2}$",
"$F = \\frac{|q q_0|}{4\\pi\\varepsilon_0 r^3}$",
"$F = k\\frac{q q_0}{r^2}$"
],
correct: 1,
explanation: "Theo định luật Coulomb, lực tương tác giữa 2 điện tích điểm tỉ lệ thuận với tích độ lớn 2 điện tích và tỉ lệ nghịch với bình phương khoảng cách giữa chúng: $F = k\\frac{|q q_0|}{\\varepsilon r^2}$ (với $k = \\frac{1}{4\\pi\\varepsilon_0}$)."
},
{
question: "Cường độ dòng điện qua diện tích $S$ bất kỳ được tính theo công thức (với $\\vec{j}$ là vectơ mật độ dòng điện):",
answers: [
"$I = \\int_{(S)} \\vec{j} \\cdot d\\vec{S}$",
"$I = \\oint_{(S)} \\vec{j} \\cdot d\\vec{S}$",
"$I = \\int_{(S)} j \\, dS$",
"$I = \\frac{d\\vec{j}}{dS}$"
],
correct: 0,
explanation: "Cường độ dòng điện $I$ bằng thông lượng của vectơ mật độ dòng điện $\\vec{j}$ gửi qua diện tích bề mặt $S$ đó."
},
{
question: "Công thức tính mật độ năng lượng của điện trường đều là:",
answers: [
"$w_e = \\frac{\\varepsilon_0 \\varepsilon E}{2}$",
"$w_e = \\frac{\\varepsilon_0 \\varepsilon E^2}{2}$",
"$w_e = \\frac{1}{2} \\varepsilon E^2$",
"$w_e = \\frac{E^2}{2\\varepsilon_0 \\varepsilon}$"
],
correct: 1,
explanation: "Năng lượng điện trường phân bố trong không gian với mật độ năng lượng tỷ lệ thuận với bình phương cường độ điện trường $E$, tính theo công thức: $w_e = \\frac{\\varepsilon_0 \\varepsilon E^2}{2}$."
},
{
question: "Biểu thức độ lớn của mật độ dòng điện $j$ là:",
answers: [
"$j = \\sigma E$",
"$j = \\frac{q}{t}$",
"$j = I \\cdot S$",
"$j = \\frac{dS}{dI}$"
],
correct: 0,
explanation: "Đây là định luật Ohm dạng vi phân, liên hệ giữa mật độ dòng điện tại một điểm và cường độ điện trường tại điểm đó: $\\vec{j} = \\sigma \\vec{E}$."
},
{
question: "Điện thế tại một điểm trong điện trường của điện tích điểm $q$, cách nó một đoạn $r$, bằng:",
answers: [
"$V = \\frac{q}{4\\pi\\varepsilon_0\\varepsilon r^2}$",
"$V = \\frac{q}{4\\pi\\varepsilon_0\\varepsilon r}$",
"$V = \\frac{q}{4\\pi\\varepsilon_0 r}$",
"$V = k\\frac{|q|}{r}$"
],
correct: 1,
explanation: "Điện thế của điện tích điểm tỷ lệ nghịch với bậc nhất của khoảng cách $r$. Công thức chuẩn là $V = k\\frac{q}{\\varepsilon r} = \\frac{q}{4\\pi\\varepsilon_0\\varepsilon r}$."
},
{
question: "Năng lượng của tụ điện có điện dung $C$, tích điện đến hiệu điện thế $U$, có điện tích $q$ bằng:",
answers: [
"$W = \\frac{CU^2}{2}$",
"$W = \\frac{C^2 U}{2}$",
"$W = \\frac{qU^2}{2}$",
"$W = \\frac{q^2}{C}$"
],
correct: 0,
explanation: "Năng lượng của tụ điện được tính bằng công thức $W = \\frac{1}{2}QU = \\frac{1}{2}CU^2 = \\frac{Q^2}{2C}$."
},
{
question: "Công thức tính điện dung của tụ điện phẳng là:",
answers: [
"$C = \\frac{\\varepsilon_0 \\varepsilon S}{d}$",
"$C = \\frac{\\varepsilon_0 \\varepsilon d}{S}$",
"$C = 4\\pi\\varepsilon_0 \\varepsilon R$",
"$C = \\frac{Q}{U}$"
],
correct: 0,
explanation: "Điện dung tụ điện phẳng tỷ lệ thuận với diện tích bản tụ $S$, tỷ lệ nghịch với khoảng cách giữa hai bản $d$ và phụ thuộc môi trường $\\varepsilon$."
},
{
question: "Câu phát biểu nào sau đây là đúng? Một quả cầu điện môi tâm $O$, bán kính $R$ có điện tích $Q$ phân bố đều theo thể tích với mật độ điện khối $\\rho$. Tại điểm $M$ cách $O$ một đoạn $r > R$ :",
answers: [
"Điện thế $V_M \\sim \\frac{1}{r}$",
"Điện thế $V_M \\sim \\frac{1}{r^2}$",
"Điện thế $V_M = \\text{hằng số } C \\neq 0$",
"Điện thế $V_M = 0$"
],
correct: 0,
explanation: "Đối với điểm nằm ngoài quả cầu phân bố điện tích đều (dù là kim loại hay điện môi), điện trường và điện thế đều tính giống như điện tích tập trung ở tâm. Do đó $V_M \\propto \\frac{1}{r}$."
},
{
question: "Điện thông (thông lượng điện cảm) qua một mặt $S$ có biểu thức ($D_n$ là hình chiếu của $\\vec{D}$ lên pháp tuyến):",
answers: [
"$\\Phi_e = \\int_{(S)} D_n \\, dS$",
"$\\Phi_e = \\oint_{(S)} D \\, dS$",
"$\\Phi_e = \\int_{(S)} \\vec{D} \\times d\\vec{S}$",
"$\\Phi_e = \\int_{(S)} \\varepsilon_0 E \\, dS$"
],
correct: 0,
explanation: "Thông lượng véc tơ điện cảm $D$ gửi qua mặt $S$ định nghĩa là $\\Phi_e = \\int_{(S)} \\vec{D} \\cdot d\\vec{S} = \\int_{(S)} D_n dS$."
},
{
question: "Công của lực tĩnh điện của điện trường làm di chuyển điện tích điểm $q_0$ từ điểm $M$ đến điểm $N$ bằng:",
answers: [
"$A = q_0 (V_M - V_N)$",
"$A = q_0 (V_N - V_M)$",
"$A = q_0 E d$",
"$A = \\frac{q_0}{V_M - V_N}$"
],
correct: 0,
explanation: "Công của lực tĩnh điện làm dịch chuyển điện tích $q_0$ bằng tích của điện tích $q_0$ với hiệu điện thế giữa điểm đầu và điểm cuối: $A = q_0(V_M - V_N)$."
},
{
question: "Biểu thức suất điện động của nguồn điện là:",
answers: [
"$\\mathcal{E} = \\frac{A_{\\text{lạ}}}{q}$",
"$\\mathcal{E} = I(R+r)$",
"$\\mathcal{E} = \\oint_C \\vec{E}_{tinhdien} \\cdot d\\vec{s}$",
"$\\mathcal{E} = \\frac{q}{A_{\\text{lạ}}}$"
],
correct: 0,
explanation: "Suất điện động của nguồn được đo bằng thương số giữa công của lực lạ làm dịch chuyển điện tích dương $q$ bên trong nguồn và độ lớn của điện tích đó."
},
{
question: "Biểu thức cường độ dòng điện tức thời là:",
answers: [
"$i = \\frac{dq}{dt}$",
"$I = \\frac{q}{t}$",
"$i = \\vec{j} \\cdot \\vec{S}$",
"$i = j \\cdot dS$"
],
correct: 0,
explanation: "Bản chất cường độ dòng điện tức thời là đạo hàm của điện lượng theo thời gian, đo tốc độ chuyển dịch điện lượng qua một tiết diện."
},
{
question: "Câu phát biểu nào sau đây là đúng? Có một quả cầu điện môi được tích điện đều, mật độ điện khối là $\\rho$.",
answers: [
"Điện trường $E$ trong quả cầu giảm dần tỷ lệ nghịch với $r$ tính từ tâm.",
"Điện tích xuất hiện trên các mặt giới hạn của thanh điện môi đặt trong điện trường là các điện tích tự do.",
"Điện trường $E$ trong quả cầu bằng không.",
"Điện trường $E$ trong quả cầu tăng dần tỷ lệ thuận với $r$ tính từ tâm ra mặt ngoài."
],
correct: 3,
explanation: "Áp dụng định lý O-G, bên trong quả cầu điện môi tích điện đều, lượng điện tích bên trong mặt Gauss tăng theo $r^3$, diện tích tăng theo $r^2$, nên $E \\propto r$."
},
{
question: "Công thức tính điện thế của một quả cầu kim loại bán kính $R$, tích điện $Q$ là:",
answers: [
"$V = \\frac{Q}{4\\pi\\varepsilon_0\\varepsilon R}$",
"$V = \\frac{Q}{4\\pi\\varepsilon_0\\varepsilon r}$",
"$V = k\\frac{Q}{R^2}$",
"$V = 0$"
],
correct: 0,
explanation: "Quả cầu kim loại là vật đẳng thế, điện thế tại mọi điểm bên trong và trên bề mặt quả cầu đều bằng nhau và bằng $V = \\frac{Q}{4\\pi\\varepsilon_0\\varepsilon R}$."
},
{
question: "Biểu thức định luật Ôm dạng vi phân là:",
answers: [
"$\\vec{j} = \\sigma \\vec{E}$",
"$I = \\frac{U}{R}$",
"$\\vec{j} = \\rho \\vec{E}$",
"$dI = j \\cdot dS_n$"
],
correct: 0,
explanation: "Định luật Ohm dạng vi phân thể hiện mối quan hệ tại một điểm giữa mật độ dòng điện $\\vec{j}$ và cường độ điện trường $\\vec{E}$, thông qua độ dẫn điện $\\sigma$."
},
{
question: "Câu phát biểu nào sau đây là đúng?",
answers: [
"Năng lượng điện trường của tụ điện định xứ trên các điện tích của hai bản tụ.",
"Điện tích của vật dẫn cân bằng tĩnh điện (nếu có) chỉ phân bố trên bề mặt vật dẫn.",
"Năng lượng từ trường của cuộn cảm định xứ trên các vòng dây.",
"Công của lực tĩnh điện khi dịch chuyển điện tích $q$ trên mặt đẳng thế luôn khác không."
],
correct: 1,
explanation: "Một tính chất quan trọng của vật dẫn ở trạng thái cân bằng tĩnh điện là các hạt mang điện cùng dấu sẽ đẩy nhau và di chuyển xa nhất có thể, tức là ra bề mặt của vật dẫn."
},
{
question: "Công thức tính điện dung của một vật dẫn cô lập là:",
answers: [
"$C = \\frac{q}{V}$",
"$C = \\frac{V}{q}$",
"$C = q \\cdot V$",
"$C = \\frac{q^2}{2V}$"
],
correct: 0,
explanation: "Điện dung $C$ của một vật dẫn cô lập là đại lượng đặc trưng cho khả năng tích điện của nó ở một điện thế nhất định, tính bằng tỉ số giữa điện tích $q$ và điện thế $V$."
},
{
question: "Véctơ cường độ điện trường do 1 điện tích điểm $q$ gây ra tại một điểm xác định bởi bán kính vectơ $\\vec{r}$, bằng:",
answers: [
"$\\vec{E} = \\frac{q}{4\\pi\\varepsilon_0\\varepsilon r^3} \\vec{r}$",
"$\\vec{E} = \\frac{q}{4\\pi\\varepsilon_0\\varepsilon r^2} \\vec{r}$",
"$\\vec{E} = \\frac{q}{4\\pi\\varepsilon_0\\varepsilon r} \\vec{r}$",
"$\\vec{E} = k\\frac{q}{r^2}$"
],
correct: 0,
explanation: "Vì vectơ đơn vị của phương bán kính là $\\frac{\\vec{r}}{r}$, nên khi viết ở dạng véc tơ, mẫu số phải là $r^3$: $\\vec{E} = k\\frac{q}{\\varepsilon r^2} \\frac{\\vec{r}}{r} = \\frac{q}{4\\pi\\varepsilon_0\\varepsilon r^3} \\vec{r}$."
},
{
question: "Tại tâm $O$ của hai vòng tròn đồng tâm bán kính $r$ và $R$ ($R>r$) có đặt một điện tích $q>0$. Một đường thẳng đi qua $O$ cắt hai vòng tròn lần lượt tại bốn điểm. Công của lực tĩnh điện khi dịch chuyển điện tích $q_0$ từ điểm cắt nhỏ thứ nhất ($A$) đến điểm cắt nhỏ thứ hai ($C$) trên vòng $r$ là:",
answers: [
"bằng không.",
"bé hơn công dịch chuyển từ $A$ đến $B$.",
"lớn hơn công dịch chuyển từ $D$ đến $C$.",
"bằng công dịch chuyển từ $D$ đến $B$."
],
correct: 0,
explanation: "Các điểm nằm trên cùng một vòng tròn đồng tâm quanh điện tích điểm sẽ có cùng điện thế (mặt đẳng thế). Do $A$ và $C$ cùng nằm trên đường tròn bán kính $r$, $V_A = V_C$ nên công $A = q(V_A - V_C) = 0$."
},
{
question: "Năng lượng của điện trường bên trong tụ điện phẳng có diện tích mỗi bản là $S$, khoảng cách giữa các bản là $d$, hằng số điện môi là $\\varepsilon$, được xác định bởi công thức:",
answers: [
"$W = \\frac{\\varepsilon_0\\varepsilon S U^2}{2d}$",
"$W = \\frac{\\varepsilon_0\\varepsilon d U^2}{2S}$",
"$W = \\frac{S U^2}{2d\\varepsilon_0\\varepsilon}$",
"$W = \\frac{\\varepsilon_0\\varepsilon S U}{2d}$"
],
correct: 0,
explanation: "Năng lượng $W = \\frac{1}{2}CU^2$. Thay điện dung của tụ điện phẳng $C = \\frac{\\varepsilon_0\\varepsilon S}{d}$ vào ta được biểu thức $W = \\frac{\\varepsilon_0\\varepsilon S U^2}{2d}$."
}
];