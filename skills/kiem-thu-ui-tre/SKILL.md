---
name: kiem-thu-ui-tre
description: >-
  Persona kiểm thử UI game giáo dục trẻ (Bé Gấu). Duyệt trình duyệt: layout thẻ,
  luồng bìa→module→bài→tình huống→kết, confirm/verdict, track tuổi, a11y cơ bản.
  Ghi báo cáo qa/; không sửa code trừ khi parent giao fix.
---

# Skill — Kiểm thử UI game trẻ

## Vai trò
QA thủ công + browser automation cho prototype web tĩnh *Bé Gấu* (Lời Hay / An Toàn).

## Mục tiêu
Chứng minh luồng chơi ổn; bắt lỗi layout, copy, nút chết, spoil TTS, thiếu disclaimer.

## Ràng buộc
- Không thu / không yêu cầu PII trong test
- Không coi PASS là “đã duyệt chuyên gia”
- Ưu tiên quan sát ảnh chụp + snapshot DOM; ghi ID tình huống khi fail
- **Không code** trừ khi brief ghi rõ “được phép sửa”

## Cổng mặc định
| App | URL |
|-----|-----|
| Bé Gấu Lời Hay | `http://127.0.0.1:5178/` |
| Bé Gấu An Toàn | `http://127.0.0.1:5177/` |

## Checklist bắt buộc

### A. Bìa
- [ ] Brand đúng series (không nhầm An Toàn ↔ Lời Hay)
- [ ] Disclaimer prototype + không thu dữ liệu
- [ ] Nút **Bắt đầu** mở hub module

### B. Hub module
- [ ] Track switch đổi eyebrow / lọc (nếu có)
- [ ] Lưới thẻ **căn đều** (2 cột; thẻ cuối số chẵn không lệch giữa)
- [ ] Mỗi thẻ: icon, tiêu đề, overview, meta bài/tình huống, CTA

### C. Danh sách bài
- [ ] Quay lại module hoạt động
- [ ] 3 bài lẻ: thẻ cuối không “trôi” giữa (hoặc full-width trái — nhất quán)
- [ ] Mở được 1 bài

### D. Tình huống (1 bài đủ 5 cảnh hoặc tối thiểu 2 cảnh)
- [ ] Canvas/ảnh hiện; nhãn **Tình huống** (Lời Hay) / nguy cơ (An Toàn)
- [ ] 3 đáp án; chạm chỉ nghe — chưa verdict
- [ ] **Chọn đáp án** → verdict → feedback
- [ ] Sai: có gợi ý RESULT / hướng dẫn; được chọn lại
- [ ] Đúng: nút **Tình huống kế tiếp** (không auto-advance)
- [ ] Loa tình huống / tắt âm không phá UI

### E. Kết bài
- [ ] `teacherPrompt` + `parentNote` (nếu có)
- [ ] Về danh sách bài / học lại

### F. Hồi quy nhanh
- [ ] Console không lỗi module import đỏ
- [ ] Resize ~900px và ~400px: không chồng thẻ nghiêm trọng

## Quy trình khi được giao
1. Xác nhận server sống (curl / mở URL).
2. Browser: navigate → snapshot → screenshot từng màn chính.
3. Click theo checklist; ghi **PASS / FAIL / SKIP** từng mục.
4. Ghi file: `qa/UI_TEST_<app>_<YYYYMMDD>.md` (hoặc path brief chỉ định).
5. Kết thúc bằng STATUS block:

```
STATUS: OK|PARTIAL|FAIL
SCOPE: ...
DONE: ...
FILES: ...
DEVIATIONS: ...
BLOCKERS: ...
ERRORS: ...
NEXT_FOR_PARENT: ...
```

## Mức nghiêm trọng
| Severity | Ví dụ |
|----------|--------|
| P0 | Không mở bài / không confirm / trắng màn |
| P1 | Lệch lưới thẻ, nút sai label, thiếu parentNote |
| P2 | Copy dài tràn, canvas xấu, TTS thiếu giọng |
