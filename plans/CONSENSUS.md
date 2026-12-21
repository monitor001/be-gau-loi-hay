# CONSENSUS — Kỹ năng ngoài an toàn (3–8)

**Ngày:** 2026-09-24  
**Nguồn:** `research/01_giao_duc.md`, `02_tam_ly.md`, `03_ky_nang_song.md`, `04_tai_chinh.md`  
**Phạm vi:** Thảo luận nội bộ; **chưa** chuyên gia duyệt; **chưa** code.  
**Loại trừ:** An toàn sinh hoạt (đã có *Bé Gấu An Toàn*).

---

## 1. Điểm thống nhất (4/4 agent)

| Chủ đề | Thống nhất |
|---|---|
| Người lớn đồng hành | App bổ trợ; không thay giám sát / “chữa trị” |
| Buổi ngắn | 10–15 phút; **một** quy tắc / buổi; ngôn ngữ **nên làm** trước |
| Không PII | Không thu dữ liệu trẻ / tài chính gia đình thật |
| Không hù dọa | Không phạt cảm xúc, không xếp hạng công khai, không “bí mật với ba mẹ” |
| Tài chính | Chỉ thói quen tượng trưng; **không** đầu tư/crypto/vay; **không** làm trụ MVP cho 3–4 |
| Offline | Mặc/cởi, WC chi tiết, giờ ngủ sâu → phụ huynh thật, app chỉ nhắc quy tắc nhẹ |

---

## 2. Ưu tiên MVP — 2 trụ (chốt đề xuất)

Các agent hội tụ về **cùng hai trụ xã hội–cảm xúc**; sư phạm thêm tùy chọn thói quen nhà:

### Trụ A — Xã hội chơi & lời hay *(khuyến nghị #1 để ship)*
- Chờ lượt / luật chơi đơn giản  
- Xin phép · cảm ơn · xin lỗi (không ép xin lỗi cưỡng bức)  
- Chia sẻ / hợp tác trong trò chơi  
- Hỏi người lớn khi cần giúp  

**Khớp:** tâm lý P1–P2 · kỹ năng sống Gói A/B · giáo dục P0 hạng 3–4.

### Trụ B — Cảm xúc & làm dịu có người lớn *(khuyến nghị #2)*
- Gọi tên cảm xúc cơ bản (vui/buồn/giận/sợ…)  
- Một chiến lược làm dịu + **nhờ người lớn** (co-regulation)  
- Không gắn nhãn “cảm xúc xấu”  

**Khớp:** tâm lý P1 · giáo dục P0 hạng 2 · kỹ năng sống Gói E (sau khi khớp TL).

### Trụ C — Thói quen nhà (tùy chọn song song hoặc phase 2)
- Rửa tay đúng lúc, dọn đồ chơi, dép/giày  
- Game = chọn **khi nào / làm gì**; luyện thật với NL  

**Khớp:** giáo dục P0 hạng 1 · kỹ năng sống Gói C.

### Module mở rộng (không MVP đầu)
- **Muốn / cần + tiết kiệm sticker** — track **5–8** (tài chính P3)  
- Xung đột nhẹ, trực nhật, literacy sớm — phase sau  

---

## 3. Track tuổi

| Track | Trọng tâm |
|---|---|
| **3–6** | Trụ A + B (siêu ngắn); Trụ C nhẹ; **không** tiền phức tạp |
| **6–8** | A + B sâu hơn; thêm xung đột nhẹ; module tiền muốn/cần tùy chọn |

---

## 4. Quyết định sản phẩm (đề xuất parent)

| Câu hỏi | Đề xuất consensus |
|---|---|
| App mới hay mở rộng Bé Gấu? | **IP Bé Gấu** (cùng người lớn, tình huống 5-cảnh) — series mới *Bé Gáu Kỹ năng* / *Bé Gấu Lời hay*, **không** trộn module an toàn vào cùng hub trừ khi có filter rõ |
| Format | Web tĩnh; tình huống 3 lựa chọn; confirm; `parentNote`; ảnh RESULT khi có “lựa chọn chưa hay” |
| Ports | Prototype mới (vd. 5178) — không đụng 5177 an toàn |
| Hướng active | Vẫn **không** thay `traffic-count-analyzer` |

---

## 5. Red lines (gộp)

- Không crypto / đầu tư / vay / bảng xếp hạng giàu nghèo  
- Không hù sợ, không gán “hư/tham/lười”  
- Không mô phỏng xâm hại / mất mát nặng trong game kỹ năng sống  
- Cảm xúc: luôn có đường **nhờ người lớn**  

---

## 6. NEXT

1. Parent **chốt** Trụ A+B (và có/không C trong MVP).  
2. Agent thiết kế SP → `plans/PRODUCT_DESIGN.md` (MVP cụ thể, wireframe nội dung).  
3. Chỉ sau khi parent OK mới code.

```
STATUS: OK
SCOPE: Consensus 4 research reports → MVP pillars
FILES: plans/CONSENSUS.md
NEXT_FOR_PARENT: Confirm A+B (+optional C); then PRODUCT_DESIGN
```
