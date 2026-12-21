# UI Test — Bé Gấu Lời Hay — 2026-09-24

**URL:** http://127.0.0.1:5178/  
**Skill:** `kiem-thu-ui-tre`  
**Phạm vi:** Bìa → hub 4 module → Chơi fair → Bài 1 → đủ 5 tình huống → kết bài; track Mầm / Tiểu / Tất cả; resize ~900 / ~400.

## Công cụ & lệch so với brief

| Hạng mục | Ghi chú |
|----------|---------|
| Browser MCP `cursor-ide-browser` | **BLOCKED:** `browser_tabs` tạo tab rồi biến mất; `browser_navigate` luôn “No browser tab available” / “view not found”. Không lock/unlock được. |
| Fallback | Playwright + Chrome channel (`chromium.launch({ channel: 'chrome' })`), headless, viewport 1200×900. |
| Ảnh | `qa/screenshots-loi-hay-20260924/` |

**Không sửa code** trong phiên này.

---

## Checklist A–F

### A. Bìa

| # | Mục | Kết quả | Ghi chú |
|---|-----|---------|---------|
| A1 | Brand đúng series (không nhầm An Toàn) | **PASS** | Title `Bé Gấu Lời Hay — Kỹ năng sống`; eyebrow `KỸ NĂNG SỐNG · LỜI HAY · CẢM XÚC`; copy nêu “Không phải module an toàn”. |
| A2 | Disclaimer prototype + không thu dữ liệu | **PASS** | “Prototype bổ trợ — chưa chuyên gia duyệt… không thu dữ liệu cá nhân”; footer lặp disclaimer. |
| A3 | Nút **Bắt đầu** mở hub module | **PASS** | CTA `Bắt đầu học →` → hub “Chọn module”. |

### B. Hub module

| # | Mục | Kết quả | Ghi chú |
|---|-----|---------|---------|
| B1 | Track switch đổi eyebrow / lọc | **PASS** | Mầm → `LỘ TRÌNH MẦM · 3–6 TUỔI`; Tiểu → `LỘ TRÌNH TIỂU · 6–8 TUỔI`; Tất cả → `LỘ TRÌNH ĐẦY ĐỦ · MỌI MODULE`. |
| B2 | Lưới thẻ căn đều 2×2 (thẻ cuối không lệch giữa) | **PASS** | 4 thẻ: (80,394)+(607,394) / (80,655)+(607,655); hàng 2 canh trái với hàng 1. Ảnh `02-hub-2x2.png`. |
| B3 | Mỗi thẻ: icon, tiêu đề, overview, meta, CTA | **PASS** | Icon + tiêu đề + mô tả + `n bài · m tình huống` + `Chọn module này →`. Module 4 trên track Mầm: `0/3 bài · 15 tình huống` (lọc tuổi — không coi lỗi layout). |

### C. Danh sách bài

| # | Mục | Kết quả | Ghi chú |
|---|-----|---------|---------|
| C1 | Quay lại module hoạt động | **PASS** | `← Danh sách module` hiện và dùng được. |
| C2 | 3 bài lẻ: thẻ cuối không trôi giữa | **SKIP** | Module “Chơi fair” có **4 bài** (lưới 2×2 đều) — không có case số lẻ trong module này. |
| C3 | Mở được 1 bài | **PASS** | Bài 1 “Chờ lượt cầu trượt” → bước 3 tình huống. |

### D. Tình huống (Bài 1 — đủ 5 cảnh; tối thiểu 2 đã xác minh sâu)

| # | Mục | Kết quả | Sev | Ghi chú |
|---|-----|---------|-----|---------|
| D1 | Canvas/ảnh hiện; nhãn **Tình huống** | **PASS*** | — | Nhãn `TÌNH HUỐNG n / 5` OK. Minh họa fallback (gấu + khung) hiện. *Raster `assets/art/kn-luot-l1-s{1–5}.png/.webp` → **HTTP 404** (console đỏ resource). Không phải lỗi import module. |
| D2 | 3 đáp án; chạm chỉ nghe — chưa verdict | **PASS** | — | Hint “Chạm một đáp án… Chưa chấm điểm.”; sau tap chưa có “Hay lắm!” / “Chưa hay lắm”; `#confirmChoiceButton` enable sau chọn. |
| D3 | **Chọn đáp án** → verdict → feedback | **PASS** | — | Confirm → feedback đúng/sai. |
| D4 | Sai: gợi ý RESULT / hướng dẫn; chọn lại | **PASS** | — | Sai (đáp án 2): “Chưa hay lắm…”, banner “Người lớn hướng dẫn lại nhé”, X đỏ trên minh họa; vẫn chọn lại được. Ảnh `15-wrong-feedback.png`. |
| D5 | Đúng: **Tình huống kế tiếp** (không auto-advance) | **PASS** | — | Sau đúng: nút kế tiếp; cảnh 5: `Xem kết quả bài học →`. Không auto-advance. |
| D6 | Loa / tắt âm không phá UI | **PASS** | — | Toggle `Âm thanh: bật` ↔ `tắt`; layout ổn. Ảnh `13-mute-toggle.png`. |

**Luồng đã chạy:** Sai→đúng cảnh 1; đúng cảnh 2–5 (đáp án 1,2,3,1,2); vào màn kết. Không SKIP cảnh.

**P2 quan sát (không FAIL luồng):** thiếu file art raster (404); bubble minh họa đôi khi thiếu dấu (quan sát sớm: `xep nang…` — bản wrong-feedback đã có đủ dấu).

### E. Kết bài

| # | Mục | Kết quả | Ghi chú |
|---|-----|---------|---------|
| E1 | teacherPrompt + parentNote | **PASS** | “Cùng trò chuyện” (GV/cô đóng vai) + “Dành cho phụ huynh” (5–10 phút + disclaimer). Ảnh `19-finish.png`. |
| E2 | Về danh sách bài / học lại | **PASS** | `Về danh sách bài · Chơi fair…` + `Học lại bài này ↻` (học lại → về tình huống 1/5). |

### F. Hồi quy nhanh

| # | Mục | Kết quả | Sev | Ghi chú |
|---|-----|---------|-----|---------|
| F1 | Console không lỗi module import đỏ | **PASS*** | P2 | Không thấy lỗi import JS. Có nhiều `Failed to load resource` 404 cho art png/webp. |
| F2 | Resize ~900 và ~400: không chồng thẻ | **PASS** | — | 900: 4 thẻ, 0 overlap, width ~411. 400: 1 cột, 0 overlap, width ~366. Ảnh `11-resize-900.png`, `11-resize-400.png`. |

---

## Ảnh quan sát

| File | Màn |
|------|-----|
| `01-bia.png` | Bìa |
| `02-hub-2x2.png` / `02-hub.png` | Hub 4 module 2×2 |
| `03-track-mam.png` / `03-track-tieu.png` / `03-track-tatca.png` | Track eyebrow |
| `04-module-list.png` | Danh sách 4 bài Chơi fair |
| `05-tinh-huong-1.png` / `05b-scene-ready.png` | Tình huống 1 |
| `06-scene*-tap.png` | Sau chạm đáp án |
| `07-scene*-verdict.png` / `15-wrong-feedback.png` / `16-right-next.png` | Verdict sai/đúng |
| `19-finish.png` | Kết bài |
| `20-after-finish-nav.png` | Sau Học lại |
| `11-resize-900.png` / `11-resize-400.png` | Resize |
| `13-mute-toggle.png` | Tắt âm |

Thư mục: `ideas/giao-duc-ky-nang-tre/qa/screenshots-loi-hay-20260924/`

---

## Tóm tắt lỗi

| ID | Sev | Mô tả |
|----|-----|--------|
| ART-404 | **P2** | `GET /assets/art/kn-luot-l1-s{1–5}.{png,webp}` → 404; UI vẫn có minh họa fallback + RESULT (X / người lớn). |
| MCP-BROWSER | (tooling) | cursor-ide-browser không mở được tab trong phiên subagent — QA bằng Playwright. |

Không có P0/P1 chặn luồng chơi.

---

```
STATUS: PARTIAL
SCOPE: UI QA Bé Gấu Lời Hay :5178 — checklist A–F; module Chơi fair Bài 1 đủ 5 cảnh; 3 track; resize
DONE: Luồng bìa→hub→bài→5 tình huống→kết PASS; track/eyebrow PASS; lưới 2×2 hub PASS; confirm/verdict/retry/next PASS; finish teacher+parent+nav PASS; ảnh lưu qa/screenshots-loi-hay-20260924/
FILES: ideas/giao-duc-ky-nang-tre/qa/UI_TEST_loi-hay_20260924.md ; qa/screenshots-loi-hay-20260924/*.png
DEVIATIONS: Browser MCP cursor-ide-browser không tạo/navigate tab được → fallback Playwright+Chrome; không browser_lock/unlock
BLOCKERS: (tooling) MCP browser; không chặn prototype
ERRORS: HTTP 404 art kn-luot-l1-s1..s5 png/webp (P2); không lỗi import module
NEXT_FOR_PARENT: Bổ sung/serve assets art thiếu; (tuỳ chọn) kiểm browser MCP subagent; không cần fix layout hub 2×2
```

---

## Follow-up parent (sau QA)

- **2026-09-24:** `app/src/art.mjs` — `RASTER_ART_ENABLED = false` để **không** probe PNG/webp khi thư mục art trống → hết 404 console; canvas vẫn vẽ. Bật lại khi có pipeline ảnh.
