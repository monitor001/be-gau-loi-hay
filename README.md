# Giáo dục kỹ năng trẻ nhỏ — thử nghiệm phụ

**Sản phẩm:** *Bé Gấu Lời Hay* — `app/` · port **5178**  
**Trạng thái:** MVP đã chạy offline (ảnh minh họa + Canvas fallback, giọng đọc VieNeu-TTS MP3 offline + Capacitor TTS fallback); **chưa** chuyên gia duyệt, chưa thử trẻ.  
**Không** thay hướng active `traffic-count-analyzer`.  
**Sibling an toàn:** *Bé Gấu An Toàn* (5177) — tách series.

## Chạy nhanh

```bash
cd app
python serve.py 127.0.0.1 5178
# mở http://127.0.0.1:5178/
node --test tests/*.mjs
```

## Phạm vi MVP

| Module | Bài | Nội dung |
|--------|-----|----------|
| `xa-hoi-luot` | 4 | Chờ lượt, xếp hàng, luật chơi, oẳn tù tì |
| `loi-hay` | 4 | Cảm ơn, xin phép, xin lỗi+sửa, nhờ giúp |
| `cam-xuc` | 4 | Gọi tên cảm xúc, hít thở, nói thay ném, chờ NL |
| `nha-gon` | 3 | Cất đồ, rửa tay, dép cửa |

**15 bài / 75 tình huống.** Giọng đọc VieNeu-TTS offline (528 clip MP3) + minh họa raster/Canvas.

## Nghiên cứu

```
skills/              # persona (gồm kiem-thu-ui-tre)
research/
plans/               # CONSENSUS · PRODUCT_DESIGN · DECISIONS
app/                 # prototype Lời Hay · port 5178
qa/                  # báo cáo UI test
```

## Ranh giới

- Người lớn đồng hành; không PII; không thay giám sát; không tuyên bố đã duyệt chuyên gia.
- Cảm xúc: không gắn nhãn “xấu”; luôn có đường nhờ người lớn.
