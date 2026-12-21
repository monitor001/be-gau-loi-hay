# Kế hoạch phân tích — kỹ năng ngoài an toàn

## Bối cảnh
An toàn sinh hoạt đã có prototype *Bé Gấu An Toàn*. Câu hỏi: trẻ còn cần những kỹ năng nào khác, và app/game nào phù hợp?

## Câu hỏi nghiên cứu
1. Ngoài an toàn, nhóm kỹ năng nào **ưu tiên cao** cho 3–6 và 6–8 tại VN?
2. Nhóm nào **phù hợp game hóa**; nhóm nào chỉ nên là hoạt động phụ huynh offline?
3. Tài chính trẻ: phạm vi an toàn sư phạm là gì?
4. Xung đột / trùng lặp giữa các nhóm (vd. cảm xúc vs sống vs xã hội)?
5. MVP sản phẩm tiếp theo nên chọn **1–2 trụ** nào?

## Luồng subagent
| Agent (skill) | File output |
|---|---|
| Giáo dục mầm non | `research/01_giao_duc.md` |
| Tâm lý trẻ | `research/02_tam_ly.md` |
| Kỹ năng sống | `research/03_ky_nang_song.md` |
| Tài chính trẻ | `research/04_tai_chinh.md` |
| Thiết kế SP (sau khi có draft consensus) | `plans/PRODUCT_DESIGN.md` |

Parent tổng hợp: `plans/CONSENSUS.md` → `plans/PRODUCT_DESIGN.md` (xong) → parent chốt §9 → mới code.
