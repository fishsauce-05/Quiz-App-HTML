# Log sắp xếp lại câu hỏi & video TTHCM

- **Thời gian**: `2026-12-11T21:49:53`
- **Tổng số câu hỏi**: `536` (bảo toàn 100%, không mất câu nào)
- **Video MP4 đã khớp & giữ lại**: `512/536`
- **Video MP4 chưa render (cần gen tiếp)**: `24`
- **File sao lưu câu hỏi gốc trước khi sắp xếp**: `video/check/tthcm/_reorg_backup/backup_questions_before.json`
- **File dư thừa/tạm đã cất riêng (không xóa)**: `video/check/tthcm/_reorg_backup/orphans/` (93 file)

## 1. Bảng tổng hợp theo chương

| Chương | Nội dung | Số câu cũ | Số câu mới | Đã có MP4 | Thiếu MP4 |
| :--- | :--- | :---: | :---: | :---: | :---: |
| Chương 1 | Chương I: Khái niệm, đối tượng, phương pháp nghiên cứu và ý nghĩa học tập môn Tư tưởng Hồ Chí Minh | 69 | **23** | 23 | **0** |
| Chương 2 | Chương II: Cơ sở, quá trình hình thành và phát triển tư tưởng Hồ Chí Minh | 65 | **63** | 63 | **0** |
| Chương 3 | Chương III: Tư tưởng Hồ Chí Minh về độc lập dân tộc và chủ nghĩa xã hội | 154 | **164** | 164 | **0** |
| Chương 4 | Chương IV: Tư tưởng Hồ Chí Minh về Đảng Cộng sản Việt Nam và Nhà nước của nhân dân, do nhân dân, vì nhân dân | 102 | **116** | 114 | **2** |
| Chương 5 | Chương V: Tư tưởng Hồ Chí Minh về đại đoàn kết toàn dân tộc và đoàn kết quốc tế | 88 | **57** | 35 | **22** |
| Chương 6 | Chương VI: Tư tưởng Hồ Chí Minh về văn hóa, đạo đức, con người | 58 | **113** | 113 | **0** |

## 2. Lệnh gen tiếp các video còn thiếu

Các file `.mp3` cũ của 24 câu chưa render đã được cất sang `_reorg_backup/orphans/`, nên khi chạy `build_all.py`, script sẽ tự tạo audio + video với đúng số Chương & số Câu mới và tự bỏ qua toàn bộ các câu đã có `.mp4`.

### Chương 4 (thiếu 2 câu)
```powershell
python video/check/tthcm/chapter4/build_all.py --only 110 111
```
(Hoặc chạy gọn `python video/check/tthcm/chapter4/build_all.py` vì script tự bỏ qua câu đã có MP4.)

- **Câu 110** (cũ: `ch5.q73`): “Đoàn kết là một truyền thống cực kỳ quý báu của Đảng và của dân ta. Các đồng chí từ Trung ương đến các chi bộ cần phải giữ gìn sự đoàn kết nhất trí của Đảng như giữ gìn con ngươi của mắt mình”. Câu viết trên ở trong tác phẩm nào của Hồ Chí Minh?
- **Câu 111** (cũ: `ch5.q82`): Chọn cụm từ điền vào chỗ trống theo tư tưởng Hồ Chí Minh: “Cần phải giữ gìn sự đoàn kết nhất trí của Đảng như giữ gìn ...”.

### Chương 5 (thiếu 22 câu)
```powershell
python video/check/tthcm/chapter5/build_all.py --only 7 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29
```
(Hoặc chạy gọn `python video/check/tthcm/chapter5/build_all.py` vì script tự bỏ qua câu đã có MP4.)

- **Câu 7** (cũ: `ch5.q64`): Theo Hồ Chí Minh, Mặt trận dân tộc thống nhất phải dựa trên cơ sở:
- **Câu 9** (cũ: `ch5.q66`): Luận điểm “Chủ nghĩa dân tộc là một động lực lớn của đất nước” của Hồ Chí Minh được trích từ tác phẩm nào?
- **Câu 10** (cũ: `ch5.q67`): Mặt trận Việt Nam Độc lập Đồng minh (Việt Minh) được thành lập vào thời gian nào?
- **Câu 11** (cũ: `ch5.q68`): Theo Hồ Chí Minh, đoàn kết quốc tế có vai trò như thế nào đối với thắng lợi của cách mạng?
- **Câu 12** (cũ: `ch5.q69`): Chọn phương án trả lời đúng theo tư tưởng Hồ Chí Minh về nguyên tắc ngoại giao:
- **Câu 13** (cũ: `ch5.q70`): Mối quan hệ giữa nội lực và ngoại lực trong phát triển kinh tế theo tư tưởng Hồ Chí Minh là:
- **Câu 14** (cũ: `ch5.q71`): Trong tư tưởng Hồ Chí Minh, lực lượng chủ yếu của khối đại đoàn kết dân tộc là:
- **Câu 15** (cũ: `ch5.q72`): Tìm yếu tố KHÔNG nằm trong Mặt trận Dân tộc thống nhất:
- **Câu 16** (cũ: `ch5.q74`): Tên khối đoàn kết dân tộc do Hội nghị Trung ương Đảng lần thứ 6 (11/1939) xác định là mặt trận nào?
- **Câu 17** (cũ: `ch5.q75`): Theo tư tưởng Hồ Chí Minh, một trong những nguyên tắc của đoàn kết quốc tế là:
- **Câu 18** (cũ: `ch5.q76`): Hồ Chí Minh cho rằng những lực lượng cần đoàn kết quốc tế gồm:
- **Câu 19** (cũ: `ch5.q77`): Trong các luận điểm sau, luận điểm nào của Hồ Chí Minh?
- **Câu 20** (cũ: `ch5.q78`): Theo tư tưởng Hồ Chí Minh, yếu tố nào được xác định là mục tiêu, nhiệm vụ hàng đầu của Đảng, của dân tộc?
- **Câu 21** (cũ: `ch5.q79`): Chọn cụm từ điền vào chỗ trống để hoàn thành câu thơ của Hồ Chí Minh: “Rằng đây bốn bể một nhà, ... đều là anh em”.
- **Câu 22** (cũ: `ch5.q80`): Điền từ vào chỗ trống trong câu nói của Hồ Chí Minh: “Bây giờ còn một điểm rất quan trọng, cũng là điểm mẹ. Điểm này mà thực hiện tốt thì đẻ ra con cháu đều tốt: Đó là ...”.
- **Câu 23** (cũ: `ch5.q81`): Trong tư tưởng Hồ Chí Minh, nền tảng của khối đại đoàn kết dân tộc là:
- **Câu 24** (cũ: `ch5.q83`): Chọn phương án đúng nhất: Sức mạnh dân tộc trong tư tưởng Hồ Chí Minh bao gồm:
- **Câu 25** (cũ: `ch5.q84`): Chọn phương án đúng nhất: Luận điểm “Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công” của Hồ Chí Minh được trích từ tác phẩm nào?
- **Câu 26** (cũ: `ch5.q85`): Tư tưởng đại đoàn kết dân tộc của Hồ Chí Minh hình thành trên cơ sở:
- **Câu 27** (cũ: `ch5.q86`): Hồ Chí Minh đã nêu lên nguyên tắc đoàn kết quốc tế là:
- **Câu 28** (cũ: `ch5.q87`): Trong kháng chiến chống Mỹ, Hồ Chí Minh đã thành công trong việc xây dựng loại mặt trận nào?
- **Câu 29** (cũ: `ch5.q88`): Chọn cụm từ thích hợp điền vào chỗ trống theo tư tưởng Hồ Chí Minh: “Muốn người ta giúp cho thì trước hết mình phải ...”.

## 3. Lưu ý về tiêu đề trên bảng của các video đã di chuyển

- Có `478` video MP4 đã được di chuyển/đánh lại số để khớp 100% nội dung câu hỏi + đáp án + giải thích.
- Do các video này đã render sẵn, chữ tiêu đề nhỏ phía trên bảng trong video (`CHỮA BÀI TTHCM CHƯƠNG X • CÂU Y`) và lời mở đầu (`Câu Y...`) vẫn mang số cũ, nhưng **nội dung câu hỏi, đáp án và lời giải thích đều khớp chính xác 100%**.
- Nếu sau này bạn muốn re-render lại toàn bộ hoặc một chương để đồng bộ cả số câu trên tiêu đề bảng, chỉ cần xem danh sách trong `reorg_log.json` (mục `mapping` có `status == "moved_with_video"`) và chạy `build_all.py --force --only ...` (nhớ xóa các file `.mp3` tương ứng trong `audio/` trước khi `--force` để TTS đọc lại số câu mới).
