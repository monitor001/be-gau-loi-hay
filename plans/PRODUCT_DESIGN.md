# PRODUCT_DESIGN — MVP kỹ năng sống (3–8)

**Ngày:** 2026-09-24  
**Agent:** thiet-ke-sp-tre  
**Căn cứ:** `plans/CONSENSUS.md`, `research/01–04`, pattern *Bé Gấu An Toàn* (port **5177**, sibling an toàn).  
**Trạng thái:** Prototype MVP đã triển khai tại `app/` (port 5178) theo `plans/DECISIONS.md`. Chưa chuyên gia duyệt.

---

## 0. Tóm tắt điều hành

| Hạng mục | Quyết định thiết kế |
|---|---|
| IP & nhân vật | **Bé Gấu** (áo có hình gấu) + người lớn (ba/mẹ/cô/ông bà) trong mọi tình huống |
| Series | **Mới**, tách khỏi hub an toàn; cùng “vũ trụ” Gấu, **không** trộn module ATGT/nước/điện vào lộ trình kỹ năng |
| Trụ MVP | **A** (xã hội chơi & lời hay) + **B** (cảm xúc & làm dịu có người lớn); **C** (thói quen nhà) tùy chọn pilot |
| Format buổi | 10–15 phút; **một quy tắc / một bài**; 3–5 phút app + luyện thật với người lớn |
| Format bài | 5 tình huống × 3 lựa chọn (1 hay nhất); confirm; không auto-advance khi đúng |
| Red lines | Không PII; không hù; không phạt cảm xúc; không ép xin lỗi; luôn có đường **nhờ người lớn** |

---

## 1. Tên sản phẩm (phương án tiếng Việt)

Parent chọn **một tên làm việc** + subtitle disclaimer trên bìa.

| # | Tên đề xuất | Subtitle gợi ý | Ghi chú |
|---|-------------|-----------------|---------|
| 1 | **Bé Gấu Lời Hay** | Chơi cùng người lớn · một quy tắc mỗi lần | Nhấn Trụ A; dễ nhớ với phụ huynh VN |
| 2 | **Bé Gấu Kỹ Năng** | Lời hay · chờ lượt · cảm xúc | Bao cả A+B; rộng hơn khi mở rộng |
| 3 | **Bé Gấu Cùng Chơi** | Tình huống nhà & lớp | Nhấn xã hội chơi, ít “sách giáo khoa” |
| 4 | **Bé Gấu Biết Cảm Xúc** | Làm dịu cùng ba mẹ | Nếu pilot chỉ Trụ B trước (không khuyến nghị — CONSENSUS ưu tiên A ship trước) |

**Khuyến nghị thiết kế:** **Bé Gấu Lời Hay** làm tên pilot nếu A+B cùng ship; đổi subtitle theo module đang chọn. Hub tương lai (nếu có) vẫn **filter** “An toàn” vs “Kỹ năng” — không một danh sách module lẫn lộn.

---

## 2. Vòng chơi (player loop) & màn hình

### 2.1. Vòng buổi học (10–15 phút, co-play)

```mermaid
flowchart LR
  A[Mở app + chọn track tuổi] --> B[Chọn 1 bài / 1 quy tắc]
  B --> C[5 tình huống in-app]
  C --> D[Thẻ parentNote + luyện ngoài app]
  D --> E[Kết: khen cố gắng — không điểm số]
```

| Phút | Ai làm gì |
|------|-----------|
| 0–2 | Người lớn đọc `teacherPrompt` (hoặc bấm loa); nhắc **một câu nên làm** hôm nay |
| 3–7 | Trẻ chọn đáp án; người lớn giải thích nhẹ nếu cần; **RESULT** khi chọn chưa hay |
| 7–12 | **Offline:** đóng vai / trò chơi thật (xếp hàng, chia đồ, hít thở cùng nhau…) |
| 12–15 | Đọc `parentNote`; ghi nhận việc người lớn làm (quan sát, mô hình, sửa môi trường) |

### 2.2. Luồng màn hình (bám pattern Bé Gấu / Bé Mít)

| Màn | Mục đích | Thành phần chính |
|-----|----------|------------------|
| **S0 — Bìa** | Disclaimer prototype; không phê duyệt chuyên gia | Logo series; “Chơi cùng người lớn”; nút **Bắt đầu** |
| **S1 — Chọn track** | Lọc nội dung & độ dài câu | **Mầm 3–6** · **Tiểu học 6–8** (có thể ghi “3–6” / “6–8” trên thẻ) |
| **S2 — Lưới module** | 2–4 module MVP | Icon + tên trụ; meta “X bài” |
| **S3 — Lưới bài** | Một quy tắc / bài | `title`, `objective` một dòng; không khóa gamification |
| **S4 — Chơi tình huống** | 5 cảnh / bài | Ảnh cảnh; `prompt`; 3 nút lựa chọn; loa prompt / loa **chỉ text đáp án** |
| **S4b — Phản hồi** | Giống UX an toàn | **VERDICT** trước `feedback`; ảnh **RESULT** nếu chưa hay; thử lại cùng cảnh |
| **S4c — Qua cảnh** | Không auto-advance | Nút **Tình huống kế tiếp** sau khi đúng |
| **S5 — Kết bài** | Co-regulation cho phụ huynh | `parentNote` nổi bật; nút **Chọn bài khác** / **Về module** |
| **S? — Cài đặt nhẹ** (tùy chọn) | A11y | Tắt TTS; cỡ chữ; không tài khoản |

**Khác an toàn (cùng engine):** nhãn `hazard` → `context` (vd. “chen lượt cầu trượt”); đáp án “an toàn” → `skillfulText` / `kindText`; RESULT = **X đỏ + người lớn xua / hướng dẫn**, không máu, không tai nạn.

---

## 3. Bản đồ module MVP

### 3.1. Phạm vi pilot nội dung (đề xuất parent)

| Trụ | Module `moduleId` | Tên hiển thị | Bài (lessons) | Tình huống | Gói / ID nghiên cứu |
|-----|-------------------|--------------|---------------|------------|---------------------|
| **A** | `xa-hoi-luot` | Chơi fair & chờ lượt | **4** | 20 | Gói A: LQ01, LQ02, LQ03, GQ02, HX01 |
| **A** | `loi-hay` | Lời hay & nhờ giúp | **4** | 20 | Gói B: GT02, GT04, GT03, GT01, HG01 |
| **B** | `cam-xuc` | Biết cảm xúc & làm dịu | **4** | 20 | Gói E: CX01, CX02, CX04, LQ04 (+ nhờ NL) |
| **C** *(tùy chọn)* | `nha-gon` | Nhà gọn & sạch tay | **3** | 15 | Gói C: SS01, SS05, TP01, TP03 |

**Tổng pilot đề xuất:** **11–12 bài**, **55–60 tình huống** (A+B bắt buộc; +C nếu parent bật).  
**Sau pilot (MVP mở rộng, chưa code):** thêm 1 module `hoi-giup` (Gói D: HG02, GQ01…) và bài 6–8-only (GT06, GQ03, CX05).

### 3.2. Ma trận bài × kỹ năng (draft)

**Module `xa-hoi-luot`**

| Lesson ID | Tiêu đề | Một quy tắc (objective) | Skill ref |
|-----------|---------|-------------------------|-----------|
| `kn-luot-l1` | Chờ lượt cầu trượt | Con **chờ đến lượt**, không đẩy | LQ01 |
| `kn-luot-l2` | Xếp hàng ra về | Con **xếp hàng** theo cô | LQ02 |
| `kn-luot-l3` | Luật game bàn | Con **chơi đúng luật**, không gian lận | LQ03 |
| `kn-luot-l4` | Ai chơi trước? | Con **oẳn tù tì / bốc thăm** thay cãi | GQ02 |

**Module `loi-hay`**

| Lesson ID | Tiêu đề | Một quy tắc | Skill ref |
|-----------|---------|-------------|-----------|
| `kn-loi-l1` | Cảm ơn bạn | Con nói **cảm ơn** khi được giúp | GT02 |
| `kn-loi-l2` | Xin phép lấy đồ | Con **xin phép** trước khi lấy | GT04 |
| `kn-loi-l3` | Xin lỗi và sửa việc | Con **xin lỗi** và **sửa** (không ép quỳ) | GT03 |
| `kn-loi-l4` | Con cần giúp | Con **hỏi người lớn** khi không chắc | HG01 |

**Module `cam-xuc`**

| Lesson ID | Tiêu đề | Một quy tắc | Skill ref |
|-----------|---------|-------------|-----------|
| `kn-cx-l1` | Bé đang cảm gì? | Con **gọi tên** vui / buồn / giận / sợ | CX01 |
| `kn-cx-l2` | Giận một chút | Con **dừng một nhịp** (hít / đếm 3) | CX02 |
| `kn-cx-l3` | Nói thay vì ném | Con **nói** “con không thích” / nhờ NL | CX04 |
| `kn-cx-l4` | Chờ mẹ bận | Con **chờ** và **nhờ** thay vì quấy | LQ04 + co-regulation |

**Module `nha-gon` *(optional)***

| Lesson ID | Tiêu đề | Một quy tắc | Skill ref |
|-----------|---------|-------------|-----------|
| `kn-nha-l1` | Dọn đồ chơi | Con **cất đồ về đúng chỗ** | SS01 |
| `kn-nha-l2` | Rửa tay đúng lúc | Con **rửa tay** trước ăn / sau chơi bẩn | TP01 |
| `kn-nha-l3` | Dép ở cửa | Con **đi dép trong nhà** / mang giày khi ra ngoài | TP03 |

### 3.3. Ví dụ tình huống (ID draft + tóm tắt)

Schema ID: `{lessonId}-s{1..5}`. Mỗi bài đủ **5** tình huống khi biên soạn; dưới đây **1 mẫu / bài** cho parent duyệt tone.

**`kn-luot-l1-s1`** (3–6 & 6–8, câu ngắn hơn ở mầm)  
- *context:* chen lượt cầu trượt  
- *prompt:* Bé Gấu và bạn đang xếp hàng cầu trượt. Bạn muốn chui lên trước. Cô đang nhìn. Bé Gấu làm gì?  
- *kindText:* Đứng sau bạn, **chờ lượt**; giơ tay báo cô nếu bạn chen.  
- *unsafe (2):* (1) Đẩy bạn lên trước (2) Leo luôn không xin phép  

**`kn-loi-l2-s1`**  
- *context:* lấy đồ chơi trên kệ  
- *kindText:* **Xin phép** mẹ trước khi lấy đồ trên cao.  

**`kn-cx-l2-s1`**  
- *context:* xếp hình rơi  
- *kindText:* **Hít thở ba lần**, rồi **nói với ba/mẹ** “con đang giận”.  
- *parentNote gợi ý:* Ba mẹ hít thở cùng con (co-regulation), không nói “đừng giận”.  

**`kn-nha-l1-s1`** *(C)*  
- *context:* phòng bừa sau chơi  
- *kindText:* **Cất** từng loại đồ **về hộp** (một nơi một loại).  

**Xuyên suốt:** mọi `unsafe` có feedback “nên làm” + có thể gắn `resultArtId` (RESULT) — người lớn trong khung hình, tone nhẹ.

---

## 4. Track tuổi **3–6** và **6–8**

| Khía cạnh | **Mầm 3–6** (`gradeBand`: `mam-3-6`) | **Tiểu học 6–8** (`gradeBand`: `tieu-6-8`) |
|-----------|----------------------------------------|---------------------------------------------|
| Câu prompt | 1–2 câu; một bạn / một đồ chơi | Thêm bối cảnh lớp (30 bạn), siêu thị, sân trường |
| Lựa chọn | 3 đáp án; 2 “chưa hay” rõ ràng | Có thể thêm đáp án “gần đúng” (vẫn 1 best) — **chỉ 6–8** |
| Quy tắc / buổi | Một hành động thân thể (“chờ”, “cảm ơn”) | Thêm **I-message** đơn giản, thỏa hiệp thời gian (1 bài GQ03 phase 2) |
| Cảm xúc | 4 cảm xúc cơ bản; luôn **nhờ người lớn** | CX05 (chấp nhận thua); empathy nhẹ “bạn buồn vì…” |
| Thói quen C | SS01, TP01, TP03 | Thêm SS03, TP04 nhẹ (phase 2) |
| Trụ C / tiền | C có thể pilot; **không** tiền | Module tiền chỉ phase 2 (`04_tai_chinh`) |

**Triển khai nội dung:** cùng `lessonId`, **hai biến thể** `situations` theo band (hoặc một file lesson × 2 export) — tránh trộn câu dài vào mầm.

---

## 5. Art / TTS / UX

### 5.1. Art

- **Nhân vật:** Bé Gấu (đồng bộ `art/STYLE` sibling); người lớn đa thế hệ (mẹ, bố, cô, bà).
- **Cảnh:** Nhà, lớp mầm, sân chơi có giám sát, không đường phố nguy hiểm (ranh giới với an toàn).
- **RESULT (chọn chưa hay):** X đỏ / vignette nhẹ + **người lớn** can thiệp (xua chen, hướng dẫn hít thở, chỉ cách xin phép) — **không** sợ hãi, không máu, không “bị phạt”.
- **Cảm xúc:** Icon mặt (vui/buồn/giận/sợ) tách khỏi RESULT; không gán “xấu” cho giận/buồn.

### 5.2. TTS & âm thanh

- Loa **tình huống** đọc `prompt` (rút gọn nếu quá dài cho TTS).
- Loa **đáp án:** chỉ `choice.text` — **không** đọc `feedback` trước khi chọn (lesson từ QA an toàn).
- Thứ tự sau chọn: VERDICT → queue feedback (giống pattern đã PASS).
- **Clip Piper** (tùy chọn sau chốt): port `clipKey` từ sibling; fallback `vi-VN` Web Speech.

### 5.3. UX & a11y

- Nút lớn; contrast cao; `aria` cho verdict / next.
- Không bảng xếp hạng, không sao trừ vì buồn/giận.
- Tiến độ: chỉ **phiên** (sessionStorage) hoặc không lưu — **không PII**, không tên trẻ.
- Bìa + footer: “Prototype · chưa được chuyên gia duyệt · không thay giám sát người lớn”.

---

## 6. Ngoài phạm vi MVP & phase 2

| Hạng mục | Ghi chú |
|----------|---------|
| **Module tiền** (muốn/cần, heo đất, sticker) | Phase 2; track **6–8**; tham chiếu `04_tai_chinh` P3 — **không** crypto/vay/leaderboard |
| Hub chung An toàn + Kỹ năng | Chỉ khi có **filter** rõ; MVP = app/port riêng |
| Xung đột nặng, bắt nạt chi tiết | Phase 2; mức nhờ cô/NL |
| GT06, GQ03, HX03, literacy, STEM | Phase 2+ |
| TP06, TP07 (mặc/WC chi tiết), giờ ngủ sâu | **Offline**; app tối đa “khi nào nhờ giúp” |
| Tài khoản, cloud, thu tên/tuổi/tài chính gia đình | Cấm |
| Mobile store, IAP | Chưa |

---

## 7. Phác thảo kỹ thuật (không triển khai)

| Mục | Đề xuất |
|-----|---------|
| Repo / thư mục | `ideas/giao-duc-ky-nang-tre/` (tách git hoặc monorepo con — parent quyết) |
| Stack | Web tĩnh: `index.html` + ES modules; `content/approved/*.mjs` |
| Engine/UI | **Fork concept** từ *Bé Gấu An Toàn*: `game.mjs`, `ui.mjs`, `speech.mjs`, `scene-art.mjs` — đổi schema nhãn (`context`, `kindText`) |
| Serve | `serve.py` hoặc `npx serve`; **port đề xuất 5178** (5177 = an toàn, 5176 = ATGT) |
| Test | Smoke: đếm lesson/situation; schema; không PII endpoints |
| Art pipeline | Brief JSON tách prefix `kn-` / `kn-result-` để không lẫn batch an toàn |

---

## 8. Tiêu chí thành công pilot (có người lớn)

Pilot **3–5 cặp** người lớn–trẻ (ít nhất 2 mầm, 2 tiểu học), **2 buổi / cặp**, mỗi buổi 1 bài.

| # | Tiêu chí | Đạt khi |
|---|----------|---------|
| 1 | **Một quy tắc nhớ được** | Sau buổi, trẻ (hoặc NL) nhắc lại **1 câu nên làm** không cần đọc màn hình |
| 2 | **Co-play** | Người lớn báo đã làm phần offline (`parentNote`) ≥ 1 lần / buổi |
| 3 | **Không tổn thương** | Không phản hồi “con sợ / xấu hổ / bị phạt” từ RESULT hay xin lỗi ép |
| 4 | **UX rõ** | ≥ 80% lượt: biết khi nào bấm “Tình huống kế tiếp”; loa đáp án không spoil |
| 5 | **Hoàn thành bài** | ≥ 70% cặp hoàn thành 5/5 tình huống trong ≤ 15 phút |
| 6 | **Tách series** | Phụ huynh **không** nhầm app với module an toàn (đúng tên/port/disclaimer) |
| 7 | **Sửa nội dung** | Ghi lại ≤ 5 situation ID cần sửa tone / độ khó — feed writer |

**Không đo:** điểm số, so sánh trẻ, retention dài hạn (chưa).

---

## 9. Câu hỏi mở cho parent (trước code)

1. Chốt tên: **Bé Gấu Lời Hay** vs **Bé Gấu Kỹ Năng**?  
2. MVP có **module C (`nha-gon`, 3 bài)** trong pilot không?  
3. Pilot content: **12 bài full** ngay hay **6 bài** (2 module × 3 bài) rồi mở rộng?  
4. Có port **clip Piper** từ 5177 ngay pilot hay TTS-only?

---

```
STATUS: OK
SCOPE: CONSENSUS trụ A+B (+optional C) → PRODUCT_DESIGN MVP (tên, loop, module map, track tuổi, art/TTS, tech sketch, pilot criteria)
DONE: 9 mục theo brief; draft ID lesson/situation; tách series khỏi an toàn; port 5178; không code
FILES: plans/PRODUCT_DESIGN.md
DEVIATIONS: Module map 11–12 bài là đề xuất pilot — parent có thể thu còn 6 bài trước khi writer full
BLOCKERS: Parent chưa chốt tên, C in/out, quy mô pilot
ERRORS: Không
NEXT_FOR_PARENT: Trả lời §9 → authorize implementation + writer quota; cập nhật PROJECT_STATE nếu giữ hướng
```
