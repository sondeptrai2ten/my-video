# ĐẶC TẢ HOẠT HÌNH — VIDEO PITCH "LÀM TỔ"

Nguồn kịch bản: `./Kịch_bản_graphic.md` (giữ đúng toàn bộ ý, số liệu, thứ tự).
Mục tiêu: đủ chi tiết để triển khai 1:1 bằng Remotion. Bước này chưa viết code video.

## Thông số kỹ thuật

| Hạng mục | Giá trị |
| --- | --- |
| Composition 1 | `Phan1` — scene 1–5, **4500 frames = 150s** (ràng buộc: tối thiểu 120s ✓) |
| Composition 2 | `Phan2` — scene 6–12, **3540 frames = 118s** (ràng buộc: tối đa 120s ✓) |
| Khung hình | 1920×1080, 30fps |
| Font | **Be Vietnam Pro** (đủ dấu tiếng Việt) — nạp qua `@remotion/google-fonts/BeVietnamPro` (cần `npm i` khi code). Mono cho mã băm: `ui-monospace, Menlo, monospace` (khớp DESIGN.md của repo gốc) |
| Audio | WAV mono 48kHz 16-bit trong `./public/audio/` (đã sinh bằng `./scripts/gen-sfx.py`) |
| Nhạc nền | KHÔNG tự tổng hợp. Khi được cấp file: đặt `./public/audio/bgm-phan1.wav` và `./public/audio/bgm-phan2.wav`, volume **0.15**, fade-in 30f đầu, fade-out 60f cuối mỗi phần |
| Vùng an toàn | Lề 96px mỗi cạnh; khối chữ rộng tối đa 1500px |

Quy ước ghi thời gian: mỗi scene ghi khoảng **frame tuyệt đối trong composition**, chi tiết animation dùng **frame cục bộ** (f0 = frame đầu của scene, khớp `<Sequence from={...}>`).

---

## 1. BẢNG KIỂM KÊ HÌNH

Bậc xử lý: **CÓ SẴN** (file trong `./assets/`, đã mở xem từng file) · **LẤY TỪ REPO** (copy sang `./assets/brand/`) · **[TỰ THIẾT KẾ]** (SVG vector tự dựng theo Design tokens).

| Hình kịch bản nhắc | Bậc | Phương án / nguồn cụ thể |
| --- | --- | --- |
| scene01_1 … scene01_13 | CÓ SẴN | 13 ảnh phóng sự thật (băng rôn đỏ đòi quỹ bảo trì/sổ hồng, cư dân tụ tập, các tòa Thành Trường Lộc, CĐT 379, Coma 18, Westa, Hanotex, Artemis, Kim Tâm Hải, Oriental Plaza…). Dùng trực tiếp trong montage scene 1. Độ phân giải không đều (290×174 → 1242×952): ảnh nhỏ hiển thị card nhỏ hơn (xem scene 1). [ĐÃ DUYỆT] Ảnh chốt full-màn là `scene01_12.jpg` (nét nhất, 1242×829, toàn cảnh 2 tòa tháp + băng rôn); `scene01_13` vẫn nằm trong chuỗi montage. |
| scene02 | CÓ SẴN (chỉ làm mẫu) | Ảnh stock người đi bộ flat-vector (có watermark pngtree, nền caro) → **không dùng trực tiếp**. Gia đình 4 người là **[TỰ THIẾT KẾ]** SVG theo đúng dáng flat này: đầu tròn rời thân, thân capsule, tay/chân capsule — đồng nhất 1 màu xanh `#2f3a8f`; bố thêm mũ cao, mẹ thêm váy, em gái thêm bím tóc 2 bên (đặc tả tại scene 2). |
| scene04_1 | CÓ SẴN | Chính là **logo "Làm Tổ"** (JPEG nền trắng). Khi hiển thị dùng bản đẹp hơn nền trong suốt lấy từ repo: `./assets/brand/lamto-logo.png` (xem hàng dưới). JPEG giữ làm dự phòng. |
| Logo "Làm Tổ" (scene 4 mở đầu, scene 5, scene 12) | LẤY TỪ REPO | `./assets/brand/lamto-logo.png` (1024×1024 RGBA trong suốt, logo đầy đủ + wordmark + tagline) — copy từ `LamTo/app/assets/brand/lamto-logo.png`. `./assets/brand/lamto-mark.png` (384×384 RGBA, chỉ icon lục giác-tổ-tòa nhà, không chữ) — copy từ `LamTo/app/assets/brand/3.0x/lamto-mark.png`. Mark dùng cho pin bản đồ scene 5 và tiêu đề scene 6. |
| scene04_2 (chuỗi blockchain) | CÓ SẴN (chỉ làm mẫu) | Ảnh 3 khối cam + mắt xích + nhãn Hash/Previous Hash, nền kem, chữ tiếng Anh → **[TỰ THIẾT KẾ]** SVG cùng bố cục: 3 lập phương isometric cam `#FF7C00` viền navy, mắt xích navy, nhãn hash mono; nội dung Việt hóa (đặc tả tại 4A). |
| scene04_3 (tên trộm) | CÓ SẴN (chỉ làm mẫu) | Silhouette đen 1 người → **[TỰ THIẾT KẾ]** silhouette màu ink `#1c2434`, thêm băng che mắt + mũ len để đọc ra "trộm" (đặc tả tại 4A). |
| scene04_4 (folder dữ liệu cư dân) | CÓ SẴN (chỉ làm mẫu) | Folder vàng flat 2 lớp → **[TỰ THIẾT KẾ]** SVG folder vàng `#FFC94D/#F4B400` + nhãn "DỮ LIỆU CƯ DÂN" (đặc tả tại 4A). |
| scene04_5 (khuôn mặt cảm xúc) | CÓ SẴN (chỉ làm mẫu) | Mặt flat da hồng, tóc nâu, lông mày/miệng nét dày → **[TỰ THIẾT KẾ]** 1 mặt SVG cùng phong cách, lông mày + miệng là path morph 3 trạng thái bực bội / ổn / cười (đặc tả tại 4C). |
| scene04_6 (kính lúp) | CÓ SẴN (chỉ làm mẫu) | Icon kính lúp + tài liệu line-art → **[TỰ THIẾT KẾ]** kính lúp SVG: vòng stroke ink 12px + tay cầm bo tròn 45° + arc phản sáng (đặc tả tại 4C). |
| "scence_05" (kịch bản viết lệch chính tả) | CÓ SẴN dạng 3 file | `scene05_1.jpg` = bản đồ hành chính Hà Nội đủ tên quận (mẫu bố cục); `scene05_2.jpg` = icon tòa nhà stock (mẫu); `scene05_3.jpg` = trùng logo scene04_1. Bản đồ trong video là **[TỰ THIẾT KẾ]** SVG đơn giản hóa 12 quận nội thành theo vị trí tương đối của scene05_1; icon tòa nhà **[TỰ THIẾT KẾ]** theo dáng scene05_2 đổi màu navy; logo dùng `lamto-mark.png`. |
| scene06 (điện thoại + máy tính) | [TỰ THIẾT KẾ] | File không có; repo gốc **không có bất kỳ screenshot UI nào** (đã quét toàn bộ, kể cả git history). → Mockup điện thoại & máy tính bàn SVG tự dựng, màn hình mô phỏng theo đúng design token app thật (header indigo `#2f3a8f`, card trắng, nền `#eef1f8`) — đặc tả tại scene 6. Nếu sau này có screenshot thật thả vào `./assets/`, ưu tiên đặt vào trong khung mockup. |
| scene07 (workflow) | LẤY TỪ REPO (nội dung) + [TỰ THIẾT KẾ] (hình) | File không có, nhưng repo có workflow thật: 6 giai đoạn `ACCOUNTABILITY_STAGES` trong `src/lamto/web/views/staff_common.py` (Report → Triage → Work → Proposal publication → Settlement → Publication) + nhãn Việt trong app. Hình biểu diễn (đường thẳng + hình tròn + tia sáng) tự dựng theo mô tả kịch bản — đặc tả tại scene 7. |
| scene10 (dự phóng tài chính) | [TỰ THIẾT KẾ] — đã duyệt | File không có; repo gốc **không có bất kỳ số liệu tài chính nào** (PRODUCT.md còn ghi rõ cấm bịa số liệu). → [ĐÃ DUYỆT 2026-07-26] Chỉ dựng chart từ đúng các con số CÓ TRONG KỊCH BẢN (MRR 60–100tr GĐ2, 150–200tr GĐ3, 6–10 tòa, 15–20 tòa, điểm hòa vốn GĐ2); **bỏ khối placeholder chi tiết doanh thu–chi phí** — đặc tả tại scene 10. |
| scene11 (đội ngũ) | [TỰ THIẾT KẾ] — dữ liệu đã cấp | File không có; repo không có tên/chức danh ai ("Fenikong" cũng không xuất hiện trong repo). → [ĐÃ CẤP 2026-07-26] 4 thành viên do user cung cấp khi duyệt spec: Nguyễn Thái Sơn (Programmer) · Nguyễn Văn Thái Hưng (HR Executive) · Nguyễn Hoàng Sơn (Business Development) · Nguyễn Trường An (Finance Executive) — đặc tả tại scene 11. |

Quy tắc chung: file nào user thả thêm vào `./assets/` đúng tên kịch bản (scene06, scene07, scene10, scene11, ảnh scene 1 chất lượng cao hơn…) thì **ưu tiên ảnh thật**, spec không cần sửa — chỉ thay nguồn hình.

---

## 2. DESIGN TOKENS

Màu chủ đạo lấy từ logo + bộ token chính thức của repo gốc (`LamTo/DESIGN.md`, `app/lib/theme.dart`, `web/static/web/app.css` — cả 3 nguồn đồng bộ).

### Bảng màu

| Token | Hex | Nguồn / dùng cho |
| --- | --- | --- |
| `navy` | `#003081` | Màu navy trong art logo (đo trực tiếp từ lamto-logo.png). Tiêu đề lớn, hình khối đậm khớp logo |
| `indigo` (primary) | `#2f3a8f` | "Accountability Indigo" — token primary chính thức của app. UI mockup, bar chart, icon, **màu xanh của gia đình scene 2** (kịch bản: "thống nhất 1 màu là màu xanh") |
| `indigoHover` | `#273178` | Biến thể đậm (bóng/đổ khối) |
| `orange` | `#FF7C00` | Cam trong art logo. **Sóng cam scene 5** (kịch bản chỉ định), highlight, beam scene 7, khối blockchain |
| `red` | `#b42318` | Token error chính thức. **Chữ đỏ scene 3** (kịch bản chỉ định), dấu chấm than scene 2, cảnh báo giả mạo 4A |
| `starYellow` | `#FFC42E` | **Sao vàng scene 4C** (kịch bản chỉ định "màu vàng"; repo không có token vàng sáng → [GIẢ ĐỊNH] giá trị này, dễ đổi) |
| `folderYellow` / đậm | `#FFC94D` / `#F4B400` | Folder dữ liệu cư dân 4A |
| `ink` | `#1c2434` | Chữ chính trên nền sáng |
| `muted` | `#5b6577` | Chữ phụ, caption |
| `bg` | `#f6f7fb` | Nền sáng mặc định các scene |
| `surface` | `#ffffff` | Card, nền scene 3/4.0/12 |
| `surfaceMuted` | `#eef1f8` | Nền màn hình mockup, chip |
| `border` | `#d7dce8` | Viền card, đường kẻ mờ |
| `success` / nền | `#0f7a45` / `#e7f6ee` | Badge "MIỄN PHÍ", chip "Đã neo blockchain" |
| `warning` / nền | `#8a5c00` / `#fff6dd` | Badge "TRẢ PHÍ", chip "ĐIỂM HÒA VỐN", highlight dòng kính lúp |
| `darkBg` | `#12141c` | Nền tối scene 1 (montage) |
| `mapBase` | `#e9edf6` | Quận chưa lấp trên bản đồ scene 5 |

### Typography (Be Vietnam Pro)

| Vai trò | Size/weight | Ghi chú |
| --- | --- | --- |
| Display | 84–96px / 800 | Chữ đỏ scene 3, "TRANH CHẤP - THIẾU MINH BẠCH" |
| H1 | 56–64px / 800 | Tiêu đề giải pháp scene 4 |
| H2 | 44–48px / 800 | Tiêu đề scene (letter-spacing 0.04em, CAPS) |
| H3 / headline bullet | 28–32px / 700 | |
| Body | 24–26px / 500 | line-height 1.45 |
| Caption/label | 18–22px / 600 | |
| Số liệu nổi bật | 800, `font-variant-numeric: tabular-nums` | MRR, 300–700 căn hộ… |
| Mã băm | mono stack, 20px | 4A |

### Phong cách & quy ước chung

- **Flat vector tối giản, nền sạch**: không gradient phức tạp (trừ dải quét sao & sóng cam), không outline thừa; bo góc theo token repo: 8/12/16px, pill 999px; đổ bóng duy nhất cho card nổi: `0 12px 40px rgba(28,36,52,0.10)` (nền tối: rgba(0,0,0,0.45)).
- Icon: stroke 2.5–3px round-cap màu `indigo` trong đĩa tròn `surfaceMuted`, hoặc fill đơn sắc.
- **Easing chuẩn** (tham chiếu bằng tên trong spec):
  - `easeOut` = `Easing.out(Easing.cubic)` — mọi phần tử "vào".
  - `easeInOut` = `Easing.inOut(Easing.cubic)` — di chuyển vị trí/camera.
  - `popSpring` = `spring({damping: 10, stiffness: 160, mass: 0.6})` — bật nảy nhẹ (icon, chip, dấu chấm than).
  - `softSpring` = `spring({damping: 14, stiffness: 120})` — vào mềm không nảy.
- **Chuyển cảnh chung**: "fade-qua-nền" — 12f cuối scene cũ fade về màu nền scene mới, phần tử scene mới vào từ f0; `whoosh.wav` bắt đầu 12f trước điểm cắt, volume 0.6. Scene nào khác kiểu sẽ ghi riêng.
- **Nhịp chữ**: mỗi thời điểm ≤ ~8 từ mới; câu dài tách headline + sub, sub xuống dòng thứ 2 vào trễ 15f; danh sách reveal tuần tự từng dòng kèm icon.
- Volume SFX: whoosh 0.6 · nhấn chính (ting/chime/stamp đơn) 0.6–0.7 · lặp nhiều lần (pop/tick/stamp montage) 0.35–0.5.

---

## 3. BẢNG SFX

File cố định trong `./public/audio/` — là hợp đồng với code video; muốn nâng chất lượng chỉ cần đè file cùng tên. Sinh bằng `python3 scripts/gen-sfx.py` (Python thuần `wave`+`math`, PRNG tất định, đỉnh −3dBFS, fade 4ms hai đầu).

| File | Dài | Cue sử dụng | Công thức tổng hợp |
| --- | --- | --- | --- |
| `whoosh.wav` | 450ms | Mọi chuyển cảnh; kính lúp không dùng | Nhiễu trắng qua lowpass 1 cực quét 300→5000→500Hz (đỉnh tại 55% thời lượng), biên độ sin^1.5 |
| `ting.wav` | 600ms | 6 mốc workflow scene 7; headline giải pháp; sao tô đầy 4C; mốc timeline S8; tiêu đề S6–S11 | Chuông sine 1568Hz + hài 2x (0.40) + 3x (0.16), decay mũ τ=130ms (hài decay nhanh hơn), attack 3ms |
| `pop.wav` | 140ms | 4 dấu chấm than S2; card vấn đề S3; khối chain xuất hiện 4A; chip AI 4B; sách bay đi 4B; chip S5; building mọc S5; dòng tính năng S6; badge S9; chip hòa vốn S10; thẻ đội ngũ S11 | Sine trượt 850→280Hz (exp τ=30ms), decay τ=40ms + click nhiễu lowpass 4kHz 6ms đầu |
| `riser.wav` | 800ms | 4 bar chart S2; sóng cam S5 (2 lần); 2 cột MRR S10 | Sine quét 180→850Hz (u^1.3) + hài 2x, trộn nhiễu lowpass quét 500→3500Hz, biên độ dâng u^1.6, nhả 40ms cuối |
| `tick.wav` | 120ms | Đồng hồ 4B (9 tiếng); kính lúp dừng từng dòng 4C (5 tiếng) | Sine 2100Hz decay τ=18ms + búng nhiễu lowpass 6kHz 8ms |
| `chime.wav` | 800ms | Logo kết scene 12 (duy nhất) | Hợp âm C5-E5-G5-C6 (523/659/784/1047Hz) gõ so le 70ms, mỗi nốt + hài 2x (0.25), decay τ=260ms |
| `stamp.wav` | 180ms | 13 cú đập ảnh montage S1; chữ đỏ S3 đáp xuống | Thump sine trượt 130→55Hz (τ decay 70ms) + click nhiễu 8ms, saturate tanh 1.5 |
| `thud.wav` | 260ms | Khối chặn tên trộm 4A (3 cú + 1 cú "phát hiện giả mạo") | Sine trầm 95→42Hz decay τ=140ms + thân nhiễu lowpass 300Hz 60ms, saturate tanh 1.8 |

---

# PHẦN 1 — Composition `Phan1` (4500f = 150s)

Phân bổ: S1 `0–600` · S2 `600–1140` · S3 `1140–1800` · S4 `1800–3900` · S5 `3900–4500`.

## SCENE 1 — Montage phóng sự tranh chấp (0–600 | 0s–20s)

**Bố cục**: nền `darkBg #12141c`, vignette góc (radial rgba(0,0,0,0.35)). Ảnh phóng sự hiện dạng card polaroid giữa màn: viền trắng 10px, radius 8, đổ bóng đậm, nghiêng xen kẽ −2.5°/+2.5°. Card cao 72% màn hình (≈776px); riêng ảnh gốc nhỏ (<350px cạnh ngắn: scene01_3, 01_4, 01_9, 01_10, 01_13) card cao 560px để hạn chế vỡ nét. Card mới đè lên card cũ (chồng lớp, card cũ giữ nguyên bên dưới).

**Trình tự ảnh** (12 card + 1 ảnh chốt; nhịp nhanh dần):

| Ảnh (card) | Frame vào | | Ảnh (card) | Frame vào |
| --- | --- | --- | --- | --- |
| scene01_1 | 0 | | scene01_7 | 156 |
| scene01_2 | 27 | | scene01_8 | 180 |
| scene01_3 | 54 | | scene01_9 | 204 |
| scene01_4 | 81 | | scene01_10 | 225 |
| scene01_5 | 108 | | scene01_11 | 246 |
| scene01_6 | 132 | | scene01_13 | 267 |

**Animation mỗi card**: scale 1.35→1.0 (8f, `easeOut` mạnh — Easing.out(Easing.quart)), opacity 0→1 (4f), rotation giữ nguyên góc nghiêng cố định. `stamp.wav` volume 0.5 đúng frame vào của từng card (12 cú).

**Ảnh chốt** [ĐÃ DUYỆT — dùng scene01_12, nét nhất]: frame 288, vào **full-bleed** phủ kín khung (object-fit cover), opacity 0→1 (10f) + `stamp.wav` 0.65; zoom chậm scale 1.0→1.06 (288→600, linear). Lớp phủ tối gradient từ dưới lên `rgba(6,10,24,0) → rgba(6,10,24,0.78)`: opacity 0→1 (300–345, `easeOut`).

**Chữ** (nguyên văn kịch bản, hiệu ứng fade in từ từ theo yêu cầu):
- Dòng 1: **"1 VẤN ĐỀ NHỨC NHỐI TẠI CHUNG CƯ HIỆN NAY…"** — trắng `#ffffff`, 54px/600, letter-spacing 0.03em, căn giữa, y≈440. Opacity 0→1 + y 20→0 (330–390, `easeOut`).
- Dòng 2: **"TRANH CHẤP - THIẾU MINH BẠCH"** — [ĐÃ DUYỆT màu] cam thương hiệu `#FF7C00`, 84px/800, căn giữa, y≈560. Opacity 0→1 (420–480) + scale 0.94→1.0 (`softSpring`).

**Chuyển cảnh → S2**: fade-qua-nền sáng `bg` (588–600); `whoosh.wav` 0.6 tại 588.

**Audio cue tổng hợp**: stamp ×12 @0.5 (frames trên) · stamp @0.65 f288 · whoosh @0.6 f588.

## SCENE 2 — Bar chart tranh chấp + gia đình bối rối (600–1140 | 20s–38s)

Frame cục bộ f0 = 600. Nền `bg`.

**Pha A — bar chart 5s (f0–f150, đúng "cảnh diễn ra trong 5s" của kịch bản)**
- Tiêu đề [GIẢ ĐỊNH tự đặt, kịch bản không cho chữ]: **"SỐ VỤ TRANH CHẤP CHUNG CƯ"** H2 48px/800 `ink`, y=140, fade + y −20→0 (0–30). Phụ đề: **"Phí quản lý · Quỹ bảo trì · Thu chi — 2022–2025"** 26px/500 `muted`, y=200 (30–60).
- Trục: đường ngang y=860, x 560→1360, `border` 4px, scaleX 0→1 (0–20).
- 4 cột (width 120, gap 100, chân y=860), nhãn năm 26px/700 `muted` dưới chân: 2022, 2023, 2024, 2025. **Không hiển thị trục số/giá trị** — không có số liệu thật, chỉ biểu đạt xu hướng [ĐÃ DUYỆT — chiều cao tương đối, không hiện số]: 180 / 280 / 400 / 540px. Màu: 3 cột đầu `indigo`, cột 2025 `orange` [GIẢ ĐỊNH nhấn mạnh]. Mỗi cột height 0→H, radius đỉnh 8px, bắt đầu f20/50/80/110, thời lượng 55f, `easeOut`. Mũi tên xu hướng đi lên (path cong nối các đỉnh, stroke `red` 5px, đầu mũi tên): draw 110–150.
- `riser.wav` 0.45 tại f20, f50, f80, f110.

**Pha B — camera tiến gần + gia đình (f150–f540)**
- Camera đẩy tới: group chart scale 1→1.28, y 0→+40 (150–240, `easeInOut`), opacity →0.35 (làm nền). Các cột tiếp tục "ngày càng lớn": scaleY ×1.0→×1.15 (150–540, linear, transform-origin chân cột).
- **Gia đình 4 người [TỰ THIẾT KẾ theo scene02]** — SVG flat đơn sắc `indigo #2f3a8f`, dáng như ảnh mẫu (đầu tròn tách rời thân, thân capsule, tay chân capsule bo tròn, không mặt):
  - Bố (cao 300px): thêm **mũ cao** (top hat: rect 70×80 + vành ellipse 120×22 trên đầu);
  - Mẹ (280px): thân **váy** hình thang xòe (trapezoid 90→150px);
  - Anh trai (210px): dáng chuẩn;
  - Em gái (190px): **2 bím tóc** (mỗi bên: 2 circle 22px nối dây + nơ nhỏ).
  - Cầm tay: tay trong của người kề nhau là capsule nghiêng nối chạm nhau tại "bàn tay" (circle 14px chung).
  - Thứ tự trái→phải: bố – mẹ – anh trai – em gái, đứng trên ground line y=880.
- Đi vào: cả nhóm x −400→560 (150–270, linear) + bob dáng đi: y = 6·sin(2π·f/24) từng người lệch pha 0.3rad, rotate ±1.5°. Dừng tại f270.
- "Bối rối": f288–348 đầu mỗi người nghiêng qua lại ±8° (2 chu kỳ, `easeInOut`), 2 tay ngoài (bố, em) nhấc nhẹ 10°.
- **4 dấu chấm than** [màu `red`, cao 90px: thân capsule + chấm tròn]: pop lần lượt trên đầu bố/mẹ/anh/em tại f330/345/360/375, scale 0→1 `popSpring`, `pop.wav` 0.55 mỗi cái. Sau khi hiện: **đung đưa** quanh anchor đáy: rotate = 12°·sin(2π·(f−fvào)/36 + phase·i), mỗi dấu lệch pha 0.5rad — duy trì tới hết scene.

**Chuyển cảnh → S3**: fade-qua-trắng `surface` (528–540); whoosh 0.6 @f528.

**Audio cue**: riser ×4 @0.45 (f20/50/80/110) · pop ×4 @0.55 (f330/345/360/375) · whoosh @0.6 f528.

## SCENE 3 — "Vậy… vì đâu nên nỗi?" + 4 vấn đề (1140–1800 | 38s–60s)

f0 = 1140. Nền `surface #ffffff`.

**Pha A (f0–f150)**
- Chữ đỏ lớn giữa màn: **"Vậy… vì đâu nên nỗi?"** — `red #b42318`, 92px/800, căn giữa (y=540). Vào chiếm chú ý: opacity 0→1 + scale 1.3→1.0 (0–25, Easing.out(Easing.quart)); `stamp.wav` 0.6 tại f8. Sau đó pulse scale 1↔1.02 chu kỳ 60f.

**Pha B (f150–f660)**
- Câu hỏi thu thành kicker: scale →0.42, y →−380 (150–180, `easeInOut`) — đậu ở y=130.
- Tiêu đề mục: **"4 vấn đề nổi cộm trong khâu quản lý"** (lấy từ câu dẫn kịch bản) — 40px/700 `ink`, y=220, fade (165–195).
- **4 card dọc** (rộng 1050px căn giữa, cao 108px, gap 24, bắt đầu y=320): nền `surface`, border `border` 1.5px, radius 16, thanh viền trái `indigo` 6px; icon trong đĩa tròn 64px `surfaceMuted` bên trái; chữ `ink` 27px/600 (tự xuống 2 dòng nếu dài). Nội dung **nguyên văn kịch bản**:
  1. "Thiếu minh bạch trong quản lý thu — chi" — icon **mắt gạch chéo**
  2. "Vận hành chưa tốt — cư dân mất nhiều thời gian cho thủ tục" — icon **đồng hồ cát**
  3. "Cơ chế phản ánh một chiều, ý kiến của người dân chưa được tiếp thu" — icon **loa + mũi tên một chiều**
  4. "Thủ tục và dịch vụ rườm rà, thiếu thuận tiện" — icon **chồng giấy tờ**
- Reveal tuần tự f210/315/420/525: mỗi card x +60→0 + opacity 0→1 (18f, `easeOut`); 24f đầu border chuyển `orange` rồi trả về `border`; `pop.wav` 0.5 đúng frame vào.

**Chuyển cảnh → S4**: fade-qua-trắng (648–660); whoosh 0.6 @f645.

**Audio cue**: stamp @0.6 f8 · pop ×4 @0.5 (f210/315/420/525) · whoosh @0.6 f645.

## SCENE 4 — Logo + 3 giải pháp (1800–3900 | 60s–130s)

Chia 4 nhịp: 4.0 logo (f0–150) · 4A Blockchain (f150–870) · 4B AI (f870–1470) · 4C Tiếng nói (f1470–2100). f0 = 1800.

### 4.0 — Logo mở (f0–f150)
- Nền `surface`. Logo `./assets/brand/lamto-logo.png` (bản trong suốt) cao 560px, căn giữa: opacity 0→1 + scale 0.9→1.0 (0–36, `easeOut`); `ting.wav` 0.5 @f12. Giữ f36–96. "Hình ảnh dần dần biến mất" đúng kịch bản: opacity →0 + scale →0.85 (96–144, `easeInOut`).
- whoosh 0.6 @f138 → 4A.

### 4A — BLOCKCHAIN (f150–f870)

**Bố cục**: nền `bg`; cột trái 58% bullets, cột phải 42% hình chain.

**Header (f150–195)**: chip "GIẢI PHÁP 1" (pill `indigo`, chữ trắng 22px/700) + H1 **"BLOCKCHAIN"** 64px/800 `navy` + sub **"Sổ dữ liệu minh bạch mọi thu/chi"** 30px/500 `muted` (nguyên văn tiêu đề kịch bản). Cả cụm y +40→0 fade 18f `easeOut`; `ting.wav` 0.6 @f156.

**Hình chain [TỰ THIẾT KẾ theo scene04_2]** (cột phải, tâm x≈1430, y≈480):
- 3 lập phương isometric 170px, fill `orange`, mặt tối `#E06900`, viền `navy` 4px; dưới mỗi khối nhãn mono 20px: "Hash: `9f2c…`" / "`4b81…`" / "`c7d3…`" và dòng nhỏ "Prev: `0000…`" / "`9f2c…`" / "`4b81…`" (hex trang trí cố định, vô nghĩa [GIẢ ĐỊNH]). Mắt xích nối: 2 ellipse lồng stroke `navy` 8px.
- Khối 1/2/3 pop tại f195/225/255 (scale 0→1 `popSpring`) + `pop.wav` 0.5; mắt xích draw (trim path 12f) ngay sau mỗi khối kế tiếp.

**Bullets trái** — mỗi bullet: headline 30px/700 `ink` kèm icon check tròn `indigo`; sub 24px/500 `muted` 2 dòng (dòng 2 vào +15f). Rút gọn giữ nguyên ý:
- B1 @f210 — headline **"Công khai từng khoản thu — chi quỹ bảo trì"**; sub @f238: **"Số tiền · nhà thầu · mục đích — kèm chứng từ gốc thật cư dân tải về được, không dùng bản bôi/che"**.
- B2 @f375 — headline **"Neo lên blockchain riêng — Hyperledger Besu, đồng thuận QBFT"**; sub @f403: **"Mỗi đề xuất chi & thanh toán ghi bằng mã băm liên kết chuỗi — sửa một mắt xích, cả chuỗi phía sau lệch và bị phát hiện"**.
- B3 @f540 — headline **"Cư dân tự kiểm chứng"**; sub @f568: **"Tính lại mã băm SHA-256, đối chiếu số dư quỹ — sửa sai kiểu cộng dồn (đảo + thay thế bút toán, ghi rõ lý do), không bao giờ xóa bản gốc"**.
- Animation mỗi dòng: x −40→0 + opacity 0→1 (15f `easeOut`); `ting.wav` 0.45 tại mỗi headline.

**Demo giả mạo (đồng bộ B2, f405–495)**: khối 2 rung x ±6px (6 lần, 12f); nhãn hash khối 2 đổi `red` + gạch; mắt xích 2–3 tách hở 20px + đổi `red`; chip đỏ nhỏ "SAI LỆCH — BỊ PHÁT HIỆN" pop trên khối 3 (f435, `popSpring`); `thud.wav` 0.55 @f405. Hồi phục về trạng thái xanh trong 12f từ f495.

**Mini-scene tên trộm (f660–870)**: bullets mờ còn opacity 0.15 (660–678).
- **Folder [TỰ THIẾT KẾ theo scene04_4]**: thân sau `#F4B400`, nắp trước `#FFC94D` (radius 20, hơi xòe), tab trên trái; tờ giấy trắng ló 12px; cao 260px. Nhãn pill `navy` chữ trắng 24px/700 **"DỮ LIỆU CƯ DÂN"** dưới folder. Vào: x −300→560 + fade (660–690, `easeOut`), đứng y≈600.
- **Tên trộm [TỰ THIẾT KẾ theo scene04_3]**: silhouette fill `ink` (đầu tròn 70px, thân khom về trước 15°, tay vươn, chân capsule), băng che mắt `#12141c` + 2 mắt trắng 12px, mũ len tròn; cao 300px. Lẻn vào: x 2100→1250 (672–732, linear + bob y ±4); nghiêng thêm 10° "nhòm ngó" về folder (732–750).
- **Tường khối chặn**: 3 lập phương cam 130px (tái dùng art chain) rơi xếp chồng dọc tại x≈940: khối dưới f750 (y −300→810), giữa f768 (→650), trên f786 (→490); mỗi cú `thud.wav` 0.6 + rung camera y ±4px 6f.
- Trộm bật lùi: x 1250→1420 (798–822, `easeOut`) + lắc đầu ±8° ×2; dấu **✕** `red` 70px pop trên đầu (f816, `popSpring`, `pop.wav` 0.5).
- Caption giữa dưới (f795, fade): **"Chặn đứng bởi sự chắc chắn của chuỗi khối"** [GIẢ ĐỊNH — diễn đạt lại đúng chữ kịch bản "chặn đứng bởi sự chắc chắn"] — 28px/700 `navy`.

**Chuyển → 4B**: whoosh 0.6 @f858; fade-qua-`bg` 858–870.

**Audio cue 4A**: ting 0.6 f156 · pop ×3 0.5 f195/225/255 · ting ×3 0.45 f210/375/540 · thud 0.55 f405 · thud ×3 0.6 f750/768/786 · pop 0.5 f816 · whoosh 0.6 f858.

### 4B — AI (f870–f1470)

**Bố cục**: như 4A (trái bullets, phải visual). Nền `bg`.

**Header (f870–915)**: chip "GIẢI PHÁP 2" + H1 **"AI"** 64px/800 `navy` + sub **"Phân loại yêu cầu/khiếu nại thông minh"** (nguyên văn). `ting.wav` 0.6 @f876.

**Visual phải — phone phân loại [TỰ THIẾT KẾ]** (tâm x≈1430):
- Khung phone 300×620, radius 40, viền `ink` 10px, notch; màn hình nền `surfaceMuted`, header `indigo` cao 56px.
- Card yêu cầu (trắng, radius 12): icon cờ-lê + 2 thanh chữ giả (`border`, rộng 70%/45%) — mô phỏng "báo sự cố", không chữ thật. Vào f930 fade.
- 4 **chip AI** pop quanh/dưới card tại f990/1010/1030/1050: "Nhóm sự cố" · "Mức khẩn" · "Bộ phận" · "Thời hạn" (chip `surfaceMuted` viền `indigo` 1.5px, chữ `indigo` 20px/600); scale 0→1 `popSpring`, `pop.wav` 0.4 mỗi chip.
- Chip "Báo cáo trùng" xám xuất hiện f1080 rồi bị gạch chéo `red` + bay ra khỏi phone, mờ dần (1095–1110) — "lọc báo cáo trùng lặp".
- Badge **"Con người quyết định cuối"** (pill `success` nền `#e7f6ee`, 22px/700) pop dưới phone f1130, `ting.wav` 0.5.

**Bullets trái** (định dạng như 4A; rút gọn giữ nguyên ý):
- B1 @f900 — **"App cư dân tiếng Việt — mỗi màn hình một hành động"**; sub @f928: **"Báo sự cố · theo dõi tiến độ · đóng phí · xem & thanh toán hóa đơn ngay tại hành lang, 24/7 — không cần xuống gặp ban quản lý giờ hành chính"**.
- B2 @f1065 — **"AI gợi ý phân loại"**; sub @f1093: **"Nhóm sự cố · mức khẩn · bộ phận phụ trách · thời hạn — lọc báo cáo trùng lặp → giảm khiếu nại rác, định tuyến nhanh; con người quyết định cuối, quyết định gắn tên người thực hiện"** (3 dòng, dòng 2/3 vào +15f/+30f).
- B3 @f1230 — **"Đóng vòng & thông báo đẩy"**; sub @f1258: **"Thấy ai đang xử lý, tiến độ đến đâu — nhận báo cắt điện/nước, họp hội nghị nhà chung cư, thay thông báo giấy và việc đi lại — tạo tâm lý yên tâm"**.
- `ting.wav` 0.45 mỗi headline (f900/1065/1230).

**Mini-scene giấy tờ vơi đi + đồng hồ (f1320–1470)**: bullets + phone mờ còn 0.15 (1320–1338).
- Trái (x≈640): **chồng 9 items** (xen kẽ sách rounded-rect 300×46 màu `indigo`/`navy`/`orange` xen giấy trắng viền `border`), xếp chồng từ y=840 lên. 6 items trên cùng lần lượt bay đi từ f1332, mỗi 12f một item: y −80, x +180, rotate 15°, opacity →0 (`easeIn`); `pop.wav` 0.35 mỗi item. **Còn lại 2–3 quyển** (3 items dưới cùng) đúng kịch bản.
- Phải (x≈1280): **đồng hồ [TỰ THIẾT KẾ]**: mặt tròn 300px `surface` viền `navy` 10px, 12 vạch giờ, kim giờ/phút `ink` round-cap. Kim phút quay nhanh 2 vòng (1332–1452, linear), kim giờ 60°; `tick.wav` 0.45 mỗi 15f từ f1332 đến f1452 (9 tiếng).
- Caption giữa dưới (f1410, fade): **"Khối lượng công việc giảm rõ rệt — tiết kiệm thời gian"** (đúng ý chú thích kịch bản) — 28px/700 `navy`.

**Chuyển → 4C**: whoosh 0.6 @f1458; fade 1458–1470.

**Audio cue 4B**: ting 0.6 f876 · pop ×4 0.4 f990–1050 · ting 0.5 f1130 · ting ×3 0.45 f900/1065/1230 · pop ×6 0.35 f1332→1392 · tick ×9 0.45 f1332→1452 · whoosh 0.6 f1458.

### 4C — CHẤM ĐIỂM + KHIẾU NẠI TỪNG KHOẢN (f1470–f2100)

**Header (f1470–1515)**: chip "GIẢI PHÁP 3" + kicker **"Thiếu tiếng nói?"** 26px/600 `muted` + H1 **"Chấm điểm + Khiếu nại từng khoản"** 54px/800 `navy` (ghép đúng tiêu đề kịch bản). `ting.wav` 0.6 @f1476.

**Beat 1 — 3 ngôi sao & khuôn mặt (f1530–1830)**, bố cục giữa màn:
- **Khuôn mặt [TỰ THIẾT KẾ theo scene04_5]** (1 mặt, phía trên y≈340, cao 240px): đầu flat da `#F9DCC8`, tóc nâu `#C0552B` vắt chéo trán, tai 2 bên; **lông mày + miệng** là path stroke `ink` 10px round-cap — 3 trạng thái:
  - *Bực bội*: lông mày nghiêng vào trong 25° hạ thấp; miệng arc cong ngược (úp xuống).
  - *Ổn*: lông mày ngang; miệng ngang thẳng.
  - *Hài lòng*: lông mày giãn cong lên; miệng arc cười.
  - Morph = interpolate control points, 18f `easeInOut` tại mỗi mốc. Trạng thái ban đầu: bực bội.
- **3 ngôi sao** (150px, y=620, gap 120, căn giữa): fill trắng `#ffffff`, stroke `#C9CFDE` 4px. Nhãn dưới mỗi sao 24px/600 `muted`, nguyên văn: **"Không Hài Lòng"** · **"Ổn"** · **"Hài Lòng"**.
- **Dải vàng quét** `starYellow`: rect cao 170px, cạnh dẫn mềm (gradient 60px), clip trong nhóm sao; chạy **trái→phải** từ mép trái sao 1 đến hết sao 3 (f1560–1740, linear). [ĐÃ DUYỆT — chạy trái→phải; kịch bản viết "phải qua trái" nhưng mô tả cảm xúc đi từ Không Hài Lòng (trái) tới Hài Lòng (phải), chọn trái→phải cho khớp trình tự cảm xúc]. Sao được tô vàng theo phần dải đã phủ (mask sweep).
- Sao tô đầy tại f1620/1680/1740: scale 1→1.3→1.15 (`popSpring`) + y 0→−36 ("to lên + đẩy lên trên tới mặt người"); `ting.wav` 0.65 mỗi sao. Mặt phản ứng: f1620 giữ *bực bội* (lắc đầu nhẹ ±5°); f1680 morph → *ổn*; f1740 morph → *hài lòng* + gật nhẹ.
- Caption dưới (f1545 headline, f1573 sub — rút gọn giữ ý): **"Chấm điểm chất lượng xử lý mỗi case khi hoàn tất"** / sub: **"Tạo dữ liệu đánh giá — buộc ban quản lý có trách nhiệm"**.

**Beat 2 — kính lúp trên Sổ Minh Bạch (f1830–2100)**: cụm sao + mặt fade out (1830–1848).
- Bullet (trái trên): headline @f1848 **"Kênh khiếu nại chính thức gắn với từng khoản chi trên Sổ Minh Bạch"**; sub @f1878: **"Cư dân có căn cứ và tiếng nói rõ ràng với khoản phí, kế hoạch của ban quản lý — thay vì bức xúc dồn thành đơn thư tập thể"**.
- **Tài liệu [TỰ THIẾT KẾ]** (giữa, 760×560, radius 12, `surface`, bóng nhẹ): header `indigo` cao 72px chữ trắng 28px/700 **"SỔ MINH BẠCH"**; 5 dòng mục, mỗi dòng = chấm tròn `indigo` + thanh chữ giả (`border`, dài 55–75%) + thanh số giả phải (`#a3aec6`, 12%) — **không số thật** [GIẢ ĐỊNH placeholder]; dòng 5 thêm chip nhỏ **"Đã neo blockchain"** (nền `#e7f6ee`, chữ `success` 18px — đúng nhãn thật trong app, nguồn `app_vi.arb`). Card vào f1848 fade + y.
- **Kính lúp [TỰ THIẾT KẾ theo scene04_6]**: vòng tròn Ø190px stroke `ink` 12px, tay cầm capsule 130px nghiêng 45° dưới-phải, arc phản sáng trắng trong lòng kính. Di chuyển dừng tại từng dòng: đến dòng 1/2/3/4/5 tại f1890/1932/1974/2016/2058 (di chuyển giữa dòng 12f `easeInOut`, dừng 30f).
- Hiệu ứng phóng to đúng kịch bản: bản sao của dòng đang nằm dưới kính scale **1.35**, clip theo hình tròn kính (mask theo vị trí kính); dòng gốc nền highlight `#fff6dd`. `tick.wav` 0.35 tại mỗi lần kính đáp dòng (5 tiếng).

**Chuyển → S5**: whoosh 0.6 @f2088; fade-qua-trắng 2088–2100.

**Audio cue 4C**: ting 0.6 f1476 · ting ×3 0.65 f1620/1680/1740 · tick ×5 0.35 f1890→2058 · whoosh 0.6 f2088.

## SCENE 5 — Thị trường mục tiêu + bản đồ Hà Nội (3900–4500 | 130s–150s)

f0 = 3900. Nền `surface`.

**Pha A — tiêu chí thị trường (f0–f240)**
- Tiêu đề [GIẢ ĐỊNH tự đặt]: **"THỊ TRƯỜNG MỤC TIÊU"** H2 48px/800 `navy`, y=150 (0–30).
- 5 chip tiêu chí (nội dung bám nguyên văn kịch bản), xếp 2 hàng căn giữa (3 trên + 2 dưới), mỗi chip: pill `surface` viền `border` 1.5px radius 999, icon đĩa tròn `indigo` 56px + chữ `ink` 28px/600:
  1. **"Quy mô 300–700 căn hộ"** — icon tòa nhà — pop f45
  2. **"Tuổi dưới 10 năm từ bàn giao"** — icon lịch — f85
  3. **"Đã có ban quản trị/đại diện cư dân"** — icon nhóm người + check — f125
  4. **"Trung cấp — cao cấp"** — icon viên kim cương — f165
  5. **"Đang bức xúc quỹ bảo trì/phí quản lý chung"** — icon chuông cảnh báo; chip nền `#fff6dd` viền `orange` + tag nhỏ "ƯU TIÊN" phía trên góc (đúng ý "ưu tiên các tòa đang có bức xúc") — f205
- Mỗi chip: scale 0.6→1 + opacity (`popSpring`), `pop.wav` 0.5 đúng frame.

**Pha B — bản đồ Hà Nội + sóng cam (f240–f600)**
- Chips fade out (240–258). Nhãn góc trên trái: **"HÀ NỘI"** 36px/800 `navy` + gạch chân `orange` (fade 258–276) [GIẢ ĐỊNH].
- **Bản đồ [TỰ THIẾT KẾ theo scene05_1]**: SVG đơn giản hóa (polygon 8–12 đỉnh/quận, stroke trắng 3px, fill `mapBase #e9edf6`, nhãn tên quận 20px/600 `muted` giữa quận), giữ đúng **vị trí tương đối** như scene05_1, gồm 12 quận nội thành [ĐÃ DUYỆT danh sách]: Bắc Từ Liêm, Nam Từ Liêm, Tây Hồ, Cầu Giấy, Ba Đình, Hoàn Kiếm, Đống Đa, Hai Bà Trưng, Thanh Xuân, Hoàng Mai, Hà Đông, Long Biên. Cao ~820px căn giữa (lệch xuống y=580). Vào: scale 0.92→1 + fade (240–276, `easeOut`).
- **Sóng cam**: mặt sóng tròn tâm Hoàn Kiếm — vòng cung stroke `orange` 6px opacity 0.9 + fill `orange` opacity 0.14 phía trong — bán kính 0→1400px (300–540, `easeInOut`). `riser.wav` 0.55 @f300 và 0.35 @f420.
- Quận "được lấp đầy" khi mặt sóng quét qua tâm quận: fill `mapBase`→`orange` opacity 0.82 (15f). Thứ tự theo khoảng cách tâm: Hoàn Kiếm f315 · Ba Đình f340 · Hai Bà Trưng f350 · Đống Đa f360 · Tây Hồ f385 · Cầu Giấy f400 · Long Biên f415 · Thanh Xuân f430 · Hoàng Mai f455 · Nam Từ Liêm f470 · Bắc Từ Liêm f490 · Hà Đông f505.
- Ngay khi quận lấp đầy: **icon tòa nhà [TỰ THIẾT KẾ theo scene05_2]** (2 khối tháp cao thấp fill `navy`, cửa sổ vạch trắng, cao 64px) mọc từ chân tại tâm quận: scale 0→1 transform-origin bottom (`popSpring`), `pop.wav` 0.35; **logo `./assets/brand/lamto-mark.png`** 44px hiện phía trên icon (+12f): y −20→0 + fade, rồi lơ lửng ±4px (sin 48f) — đúng kịch bản "logo app Làm tổ hiện ở bên trên icon tòa chung cư ở các quận".
- Kết: cả khung zoom-out nhẹ scale 1→0.97 (555–585).

**Kết Phần 1**: whoosh 0.6 @f585; fade-qua-trắng 585–600. Hết `Phan1` = 4500f.

**Audio cue**: pop ×5 0.5 (f45→205) · riser 0.55 f300, 0.35 f420 · pop ×12 0.35 (theo mốc quận) · whoosh 0.6 f585.

---

# PHẦN 2 — Composition `Phan2` (3540f = 118s)

Phân bổ: S6 `0–720` · S7 `720–1380` · S8 `1380–2160` · S9 `2160–2760` · S10 `2760–3180` · S11 `3180–3372` · S12 `3372–3540`.

## SCENE 6 — Giới thiệu app "Làm tổ" (0–720 | 0s–24s)

Nền `bg`. Đường kẻ dọc mờ `border` giữa màn (x=960, fade in f90) chia 2 nửa.

**Tiêu đề (f0–30)**: `lamto-mark.png` 72px + chữ **'GIỚI THIỆU APP "LÀM TỔ"'** 44px/800 `navy`, hàng ngang căn giữa y=110; y −30→0 + fade; `ting.wav` 0.5 @f10.

**Nửa trái — Cư dân**
- **Điện thoại [TỰ THIẾT KẾ]** (tâm x≈430, y≈430): khung 300×600 radius 44 viền `ink` 10px + notch; màn hình mô phỏng app thật theo token repo: header `indigo` 56px (chấm avatar + 2 vạch chữ trắng giả), nền `surfaceMuted`, card trắng "báo sự cố" (icon cờ-lê + 2 thanh chữ giả), card mini bar chart (3 cột `indigo` + 1 cột `orange`), bottom bar 3 chấm. *(Repo không có screenshot thật — mockup này vẽ theo design token app; có screenshot thì thay vào trong khung.)*
- Vào: x −400→430 (30–66, `easeOut`). Nhãn **"Cư dân"** 34px/700 `ink` dưới phone (fade 60–84) + gạch chân `orange` scaleX 0→1.
- **4 dòng tính năng** (nguyên văn kịch bản; cột chữ x 180–880, dưới nhãn, mỗi dòng icon đĩa 44px `surfaceMuted`/icon `indigo` + chữ 24px/500 `ink`, cách nhau 72px), reveal f120/186/252/318 — x −30→0 + fade 15f, `pop.wav` 0.45:
  1. "Khiếu nại/tạo yêu cầu qua app, theo dõi trực tiếp trạng thái" — icon bút + tài liệu
  2. "AI trả lời các báo cáo/khiếu nại đơn giản, có câu trả lời sẵn" — icon bot chat
  3. "Minh bạch hóa thu chi bằng biểu đồ trực quan" — icon biểu đồ cột
  4. "Tự theo dõi các chứng từ/đơn giá được neo trên blockchain" — icon khối lập phương + mắt xích

**Nửa phải — Ban quản lý**
- **Máy tính bàn [TỰ THIẾT KẾ]** (tâm x≈1490, y≈400): màn 560×350 radius 16 viền `ink` 10px, chân trụ + đế trapezoid; màn hình: sidebar `indigo` 110px (3 icon vạch), vùng bảng 3 hàng (thanh chữ giả + chip trạng thái `success`/`warning`/`surfaceMuted`), góc phải donut chart mini `indigo`/`orange`.
- Vào: x +400→1490 (330–366, `easeOut`). Nhãn **"Ban quản lý"** 34px/700 (fade 360–384) + gạch chân `orange`.
- **4 dòng tính năng** (nguyên văn), reveal f420/486/552/618, hiệu ứng như cột trái:
  1. "Lọc các khiếu nại/yêu cầu trùng lặp" — icon phễu
  2. "Cơ sở bằng chứng tạo niềm tin cho cư dân" — icon khiên + check
  3. "Tiết kiệm nhân lực trong giải quyết khiếu nại/gửi thông báo tới cư dân" — icon nhóm người + chuông
  4. "Quét biển số xe thông minh, nâng chuẩn an ninh" — icon camera + biển số mini

**Chuyển → S7**: whoosh 0.6 @f708; fade-qua-trắng 708–720.

**Audio cue**: ting 0.5 f10 · pop ×8 0.45 (f120/186/252/318/420/486/552/618) · whoosh 0.6 f708.

## SCENE 7 — Cơ chế hoạt động & workflow (720–1380 | 24s–46s)

f0 = 720. Nền `surface`.

**Nội dung 6 giai đoạn — LẤY TỪ REPO** (`ACCOUNTABILITY_STAGES`, `staff_common.py`; nhãn Việt theo app; "Công bố đề xuất" là bản dịch của "Proposal publication"):

| # | Giai đoạn | Icon | Mô tả nhỏ (nguồn PRODUCT.md) |
| --- | --- | --- | --- |
| 1 | **Báo cáo** | điện thoại + dấu chấm than | "Cư dân gửi phản ánh kèm ảnh" |
| 2 | **Phân loại** | bot AI | "AI gợi ý — người duyệt" |
| 3 | **Công việc** | cờ-lê | "Cập nhật ảnh trước/sau" |
| 4 | **Công bố đề xuất** | tài liệu + dấu mộc | "Khoản chi công khai, bất biến" |
| 5 | **Thanh toán** | tờ tiền + check | "Chứng từ chuyển khoản" |
| 6 | **Công bố** | sổ + khiên check | "Sổ Minh Bạch — neo blockchain" |

**Dàn cảnh & animation**
- Tiêu đề **"CƠ CHẾ HOẠT ĐỘNG"** H2 y=130 (0–30, `ting` 0.5 @f10); kicker **"Chuỗi trách nhiệm"** 26px `muted` (24–48 — đúng tên tính năng thật trong app).
- **Đường thẳng** y=640: x 160→1760, `border` 6px; draw scaleX 0→1 (60–96, `easeInOut`).
- **6 hình tròn trên đường thẳng** tại x = 250/540/830/1120/1410/1700: Ø44px, fill `surface`, stroke `#a3aec6` 5px (chưa kích hoạt).
- **Tia sáng**: chấm glow `orange` Ø26px + vệt đuôi gradient 120px chạy dọc đường (f120 tại x=160 → f522 tại x=1700, tuyến tính theo x); tới hình tròn nào thì kích hoạt: node k tại **f150/222/294/366/438/510**.
- Kích hoạt node: fill → `orange`, scale pulse 1→1.35→1 (12f), vòng ring nở scale 1→2.2 opacity 0.5→0 (18f); **card giai đoạn** hiện ngay phía trên node (card 260px, `surface` radius 16 bóng nhẹ: icon 44px `indigo` + số thứ tự chip cam + tên 24px/700 `ink` + mô tả 18px `muted`): y +30→0, scale 0.9→1, opacity (15f `easeOut`).
- **"Ting ting" đúng kịch bản**: `ting.wav` 0.65 tại mỗi mốc f150/222/294/366/438/510.
- Kết: burst ring cam tại node 6 (522–546); 6 node pulse lan lần lượt (560–600, mỗi node +6f).

**Chuyển → S8**: whoosh 0.6 @f648; fade 648–660.

**Audio cue**: ting 0.5 f10 · ting ×6 0.65 (f150/222/294/366/438/510) · whoosh 0.6 f648.

## SCENE 8 — Lộ trình phát triển (1380–2160 | 46s–72s)

f0 = 1380. Nền `bg`. Tiêu đề **"LỘ TRÌNH PHÁT TRIỂN"** H2 y=130 (0–30, ting 0.5 @f10).

**Bố cục**: 4 bậc thang đi lên trái→phải. Platform k (rounded-rect 340×22, fill `indigo` opacity 0.35/0.55/0.8/1.0) tại tâm x = 330/750/1170/1590, y = 850/710/570/430. Đường nối mũi tên cong (stroke `border` 4px, nét đứt 8-8, đầu mũi tên `orange`) giữa các platform. Trên mỗi platform: card 310px (`surface`, radius 16, bóng nhẹ) gồm: chip **"GĐ n"** (pill `orange` chữ trắng 20px/800) · tên giai đoạn 25px/700 `ink` · chip thời gian (nền `surfaceMuted`, icon đồng hồ, 20px) · **dòng nổi bật** 23px/800 `navy` (đúng các thông tin kịch bản yêu cầu nổi bật) · dòng phụ 17px/500 `muted`.

Nội dung (số liệu nguyên văn kịch bản):

| Card | Tên | Thời gian | Nổi bật | Dòng phụ |
| --- | --- | --- | --- | --- |
| GĐ 0 | Hoàn thiện sản phẩm thực tế | 6 tháng | **"Demo chạy ổn định, không phát sinh lỗi"** | "Sửa lỗi khi chạy thử · hoàn thiện UX/UI" |
| GĐ 1 | Thí điểm & thu thập dữ liệu | 3 tháng | **"Thí điểm 2–3 tòa — dữ liệu thực tế"** | "2–3 tòa miễn phí · Sổ minh bạch chạy dữ liệu thật" |
| GĐ 2 | Thương mại hóa sản phẩm | 3 tháng | **"6–10 tòa · MRR 60–100 triệu"** + chip **"ĐIỂM HÒA VỐN"** (nền `#fff6dd` chữ `warning` 18px/800) | "Chuyển đổi trả phí · hoàn thiện app theo ý kiến người dùng" |
| GĐ 3 | Mở rộng quy mô | 1 năm | **"15–20 tòa · MRR 150–200 triệu"** | "4 validator · sửa lỗi khi tăng quy mô" |

**Animation**: bậc k vào tại **f60/210/360/510** — platform scaleX 0→1 (12f) → connector draw từ bậc trước (24f) → card y +40→0 fade (18f `easeOut`) → dòng nổi bật pop scale 1→1.12→1 (+36f, `ting.wav` 0.6). Chip "ĐIỂM HÒA VỐN" pop riêng f396 (`popSpring`, `pop.wav` 0.55). Toàn nhóm dịch parallax x 0→−40 (60–660, linear).

**Chuyển → S9**: whoosh 0.6 @f768; fade 768–780.

**Audio cue**: ting 0.5 f10 · ting ×4 0.6 (f96/246/396/546) · pop 0.55 f396 · whoosh 0.6 f768.

## SCENE 9 — 3 kênh marketing (2160–2760 | 72s–92s)

f0 = 2160. Nền `surface`. Tiêu đề **"3 KÊNH MARKETING"** H2 y=130 (0–30, ting 0.5 @f10).

**3 panel cột** trên cùng khung hình (mỗi panel card 480×560, `surface` radius 16 viền `border` + bóng nhẹ, tâm x = 400/960/1520, y=610). Cấu trúc panel: icon đĩa tròn 96px (`surfaceMuted`, icon `indigo` stroke 3px) → kicker "Chiến lược n" 20px/700 `muted` → headline 27px/700 `ink` (2–3 dòng) → sub 21px/500 `muted` → **badge** pill 30px/800 dưới cùng.

| Panel | Icon | Headline (bám kịch bản) | Sub (giữ ý nhấn mạnh) | Badge |
| --- | --- | --- | --- | --- |
| 1 @f60 | cúp + mũ tốt nghiệp | "Cuộc thi khởi nghiệp, kênh trường đại học & báo giáo dục" | "Gần như không tốn tiền media — đổi lại **uy tín, PR báo chí, tiếp cận nhà đầu tư**" | **"MIỄN PHÍ"** (nền `#e7f6ee`, chữ `success`) |
| 2 @f210 | màn hình thang máy (khung + người) | "Màn hình quảng cáo hành lang & thang máy chung cư" | "Kênh **đưa thông điệp thẳng tới cư dân** tại các tòa mục tiêu" | **"TRẢ PHÍ"** (nền `#fff6dd`, chữ `warning`) |
| 3 @f360 | bong bóng chat nhóm (FB/Zalo) | "Hội nhóm cư dân trên Facebook & Zalo" | "Vừa là kênh **tìm khách** — đúng chiến lược GTM trong Lộ trình, vừa **lan tỏa miễn phí**" | **"MIỄN PHÍ"** |

**Animation mỗi panel**: card y +60→0 + opacity (15f `easeOut`) → headline fade (+12f) → sub fade (+24f) → badge pop scale 0.5→1 (`popSpring`) tại **+54f** (f114/264/414) kèm `pop.wav` 0.55. Từ khóa in đậm trong sub đổi màu `indigo`.

**Chuyển → S10**: whoosh 0.6 @f588; fade 588–600.

**Audio cue**: ting 0.5 f10 · pop ×3 0.55 (f114/264/414) · whoosh 0.6 f588.

## SCENE 10 — Dự phóng tài chính (2760–3180 | 92s–106s)

f0 = 2760. Nền `bg`. Tiêu đề **"DỰ PHÓNG TÀI CHÍNH"** H2 y=130 (0–30, ting 0.5 @f10); kicker "MRR theo lộ trình" 26px `muted` [GIẢ ĐỊNH].

**Ràng buộc dữ liệu** [ĐÃ DUYỆT 2026-07-26]: file scene10 không có; repo gốc không có số liệu tài chính → CHỈ trực quan hóa các con số đã có trong kịch bản (từ bảng lộ trình), không thêm số nào khác. **Bỏ khối placeholder "chi tiết doanh thu–chi phí"** theo duyệt của user — chart MRR là nội dung duy nhất, căn giữa màn hình. Tổng thời lượng scene giữ nguyên (2760–3180).

**Chart MRR (căn giữa)**
- Trục chân y=830 (x 510→1410, `border` 4px): scaleX 0→1 (36–60, `easeOut`).
- Cột 1 (tâm x=760, rộng 200): cao 220px, fill `indigo`; nhãn trên **"60–100 triệu ₫/tháng"** 30px/800 `navy` tabular-nums; nhãn dưới "GĐ 2 — 6–10 tòa" 22px `muted`. Grow height 0→220 (60–120, `easeOut`) + `riser.wav` 0.5 @f60; nhãn trên pop +6f sau khi cột xong.
- Cột 2 (tâm x=1160, rộng 200): cao 480px, fill `orange`; nhãn **"150–200 triệu ₫/tháng"**; dưới "GĐ 3 — 15–20 tòa". Grow (150–210) + `riser.wav` 0.5 @f150.
- Mũi tên xu hướng nối 2 đỉnh (stroke `navy` 5px, đầu mũi tên): draw 210–240.
- Chip **"ĐIỂM HÒA VỐN — GĐ 2"** (nền `#fff6dd` viền `warning` 1.5px, chữ `warning` 22px/800) neo cạnh đỉnh cột 1, pop f130 (`popSpring`, `pop.wav` 0.55).
- Giữ khung hình tĩnh f240–408 (không phần tử mới) rồi chuyển cảnh.

**Chuyển → S11**: whoosh 0.6 @f408; fade 408–420.

**Audio cue**: ting 0.5 f10 · riser ×2 0.5 (f60/150) · pop 0.55 f130 · whoosh 0.6 f408.

## SCENE 11 — Đội ngũ (3180–3372 | 106s–112.4s)

f0 = 3180. Nền `surface`. Kịch bản: "làm đơn giản thôi". Dữ liệu đội ngũ do user cấp khi duyệt spec 2026-07-26 (repo không có).

- Tiêu đề **"ĐỘI NGŨ"** H2 y=170 (0–24, ting 0.5 @f8).
- **4 thẻ thành viên**: thẻ 280×330 `surface` radius 16 viền `border`, tâm x = 450/790/1130/1470, y=600. Mỗi thẻ: avatar tròn 130px nền `surfaceMuted` với **chữ viết tắt** (2 chữ cái đầu của 2 từ cuối tên) 44px/800 `indigo`; tên 24px/700 `ink` căn giữa (cho phép 2 dòng — tên dài như "Nguyễn Văn Thái Hưng"); vai trò 19px/500 `muted` (giữ nguyên chức danh tiếng Anh như user cấp):

| Thẻ | Viết tắt | Tên | Vai trò | Frame vào |
| --- | --- | --- | --- | --- |
| 1 | TS | Nguyễn Thái Sơn | Programmer | f36 |
| 2 | TH | Nguyễn Văn Thái Hưng | HR Executive | f54 |
| 3 | HS | Nguyễn Hoàng Sơn | Business Development | f72 |
| 4 | TA | Nguyễn Trường An | Finance Executive | f90 |

- Reveal: scale 0.7→1 + opacity (`popSpring`), `pop.wav` 0.45 mỗi thẻ.
- Nếu sau này có ảnh chân dung (thả vào `./assets/`), thay avatar viết tắt bằng ảnh tròn cùng kích thước — bố cục và timing giữ nguyên.

**Chuyển → S12**: whoosh 0.6 @f180; fade-qua-trắng 180–192.

**Audio cue**: ting 0.5 f8 · pop ×4 0.45 (f36/54/72/90) · whoosh 0.6 f180.

## SCENE 12 — Kết (3372–3540 | 112.4s–118s)

f0 = 3372. Nền trắng tinh `#ffffff`.

- **Logo `./assets/brand/lamto-logo.png`** cao 640px, tâm (960, 470): "từ từ hiện lên" đúng kịch bản — opacity 0→1 (0–45, linear-ish `easeOut`) + scale 0.92→1.0 (0–60, Easing.out(Easing.quint)). `chime.wav` 0.7 @f12.
- Vòng ring `orange` mảnh 2px sau logo: scale 0.6→1.15 + opacity 0.35→0 (20–70) — điểm nhấn tinh tế [GIẢ ĐỊNH].
- **"A project by Fenikong"** (nguyên văn) — 30px/500 `muted`, y=880: opacity 0→1 + y 12→0 (84–120).
- Giữ nguyên khung hình tới hết f168. Không fade out (kết video).

**Audio cue**: chime 0.7 f12. (Nhạc nền nếu có: fade-out 60f cuối.)

---

## GHI CHÚ TRIỂN KHAI (cho bước viết code sau)

1. Đăng ký 2 `<Composition>`: `Phan1` (durationInFrames 4500), `Phan2` (3540); cùng fps 30, 1920×1080. Mỗi scene là 1 component trong `<Sequence>` theo mốc frame ở trên.
2. Ảnh/logo: `staticFile()` — cần chuyển `./assets/` vào `./public/assets/` khi code (Remotion chỉ serve từ `public/`); spec tham chiếu tên file, không đổi.
3. SFX: `<Audio src={staticFile("audio/….wav")} volume={…}/>` đặt đúng frame cue; volume theo từng cue đã ghi.
4. Font: `loadFont()` từ `@remotion/google-fonts/BeVietnamPro` (weights 500/600/700/800).
5. Mọi phần tử [TỰ THIẾT KẾ] là SVG inline trong component (không file ngoài) để animate từng path/prop theo spec.

## NHẬT KÝ QUYẾT ĐỊNH (user duyệt 2026-07-26)

| Mục | Kết luận |
| --- | --- |
| Bar chart scene 2: chiều cao tương đối, không hiện số | ĐÃ DUYỆT |
| Scene 10: bỏ khối placeholder, chỉ giữ chart theo số trong kịch bản | ĐÃ DUYỆT |
| Scene 11: 4 thành viên — Nguyễn Thái Sơn (Programmer) · Nguyễn Văn Thái Hưng (HR Executive) · Nguyễn Hoàng Sơn (Business Development) · Nguyễn Trường An (Finance Executive) | ĐÃ CẤP DỮ LIỆU |
| Dải vàng scene 4C chạy trái→phải | ĐÃ DUYỆT |
| Ảnh chốt scene 1 = scene01_12 | ĐÃ DUYỆT |
| "TRANH CHẤP - THIẾU MINH BẠCH" màu cam `#FF7C00` | ĐÃ DUYỆT |
| 12 quận nội thành lấp cam ở scene 5 | ĐÃ DUYỆT |
| Scene 7: giữ nguyên 6 tên giai đoạn lấy từ repo | ĐÃ DUYỆT |
| Bộ 8 SFX đã sinh | ĐÃ DUYỆT |
| Tiêu đề tự đặt (S2 "SỐ VỤ TRANH CHẤP CHUNG CƯ", S5 "THỊ TRƯỜNG MỤC TIÊU", kicker S10 "MRR theo lộ trình") | [GIẢ ĐỊNH] còn mở — mặc định giữ nguyên; đổi chữ không ảnh hưởng timing |

Tổng thời lượng giữ nguyên sau cập nhật: `Phan1` = 4500f (150s) · `Phan2` = 3540f (118s).
