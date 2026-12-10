# Luyện đọc dịch tiếng Trung

Trang luyện đọc và dịch Trung ⇄ Việt chia theo cấp HSK, chạy miễn phí trên **GitHub Pages**.
Nội dung bài soạn trong **Google Sheet**. Bài nộp của học sinh tự ghi vào tab **BaiNop** của chính Sheet đó.
Phần nhận xét bài dịch dùng **Google Gemini** (gói miễn phí).

Hệ thống không cần Claude. Học sinh không cần tài khoản, chỉ cần mở link, nhập tên và lớp.

## Trong thư mục này có gì

| File | Dùng để |
|---|---|
| `index.html` | Trang web cho học sinh |
| `config.js` | Nơi dán link Apps Script (chỉ cần sửa 1 dòng) |
| `apps-script/Code.gs` | Đoạn mã dán vào Google Sheet: gửi bài cho trang, nhận bài nộp, gọi Gemini |

---

## Cài đặt (làm một lần, khoảng 20 phút)

Mọi nội dung nằm trong **một file Google Sheet**: **"Luyện đọc dịch – Tiếng Trung Thảo Nguyên"**
- Tab **HSK1 → HSK6**: bài đọc, mỗi dòng một bài.
- Tab **TV-HSK1 → TV-HSK6**: từ vựng theo cấp, mỗi dòng một từ.
- Tab **BaiNop**: bài nộp của học sinh (tự tạo khi có học sinh nộp bài đầu tiên).

### Bước 1. Dán Apps Script vào file

1. Mở file **Luyện đọc dịch – Tiếng Trung Thảo Nguyên** → menu **Tiện ích mở rộng → Apps Script**.
2. Xóa hết đoạn mã có sẵn, dán toàn bộ nội dung file `apps-script/Code.gs`, rồi bấm **biểu tượng đĩa mềm** để lưu.

### Bước 2. Thêm các thuộc tính của script

Trong Apps Script, vào **Cài đặt dự án** (biểu tượng bánh răng bên trái) → **Thuộc tính tập lệnh** → **Thêm thuộc tính**, rồi thêm lần lượt:

| Thuộc tính | Giá trị | Ghi chú |
|---|---|---|
| `GEMINI_API_KEY` | khóa Gemini của bạn | Lấy ở https://aistudio.google.com/apikey → **Create API key** |
| `AI_PER_DAY` | `300` | Không bắt buộc: số lượt nhận xét tối đa mỗi ngày |
| `GEMINI_MODEL` | `gemini-2.5-flash` | Không bắt buộc: đổi khi Google ngừng mẫu này |

Bấm **Lưu thuộc tính tập lệnh**.

Không muốn dùng AI thì bỏ qua `GEMINI_API_KEY`, và sửa `AI: true` thành `AI: false` trong `config.js`.

Từ vựng đã nằm sẵn trong cùng file nên không cần cài thêm gì. (Nếu sau này muốn để từ vựng ở file riêng, thêm thuộc tính `VOCAB_SHEET_ID` = mã file đó.)

### Bước 3. Cấp quyền và triển khai

1. Quay lại trang mã. Ở thanh trên cùng, chọn hàm **capQuyen** rồi bấm **Chạy**. Google sẽ hỏi quyền:
   - Chọn tài khoản của bạn.
   - Nếu thấy "Google chưa xác minh ứng dụng này": bấm **Nâng cao → Đi tới … (không an toàn)**. Đây là mã của chính bạn nên an toàn.
   - Bấm **Cho phép**.
   - Xem **Nhật ký thực thi** ở dưới: dòng "Số tab bài: 6, số tab từ vựng: 6" là đã đọc được bài và từ vựng.
   - Nếu đã dán khóa Gemini: chọn hàm **thuAI** rồi bấm **Chạy**. Nhật ký hiện `"ok":true` là phần nhận xét AI đã hoạt động. Nếu Google đã ngừng mẫu AI mặc định, script tự tìm mẫu khác còn dùng được.
2. Bấm **Triển khai → Tùy chọn triển khai mới**:
   - Bấm biểu tượng bánh răng → chọn **Ứng dụng web**.
   - **Thực thi với tư cách:** Tôi.
   - **Ai có quyền truy cập:** Bất kỳ ai.
   - Bấm **Triển khai**, rồi **sao chép URL ứng dụng web**. Link có dạng `https://script.google.com/macros/s/…/exec`.

### Bước 4. Đưa trang lên GitHub

1. Đăng nhập GitHub → bấm **New repository** → đặt tên `luyen-doc-dich` → chọn **Public** → **Create repository**.
2. Bấm **uploading an existing file** → kéo thả `index.html`, `config.js`, `logo.png`, `README.md` và thư mục `apps-script` → bấm **Commit changes**.
3. Bấm vào file `config.js` → bấm **biểu tượng bút chì** → dán link ở Bước 3 vào giữa hai dấu nháy của `API_URL: ""` → **Commit changes**.
4. Vào **Settings → Pages**:
   - Source: **Deploy from a branch**
   - Branch: **main**, thư mục **/ (root)**
   - Bấm **Save**.
5. Chờ 1–2 phút. Trang của bạn sẽ có địa chỉ: `https://TÊN-TÀI-KHOẢN.github.io/luyen-doc-dich/`

Gửi link này cho học sinh là xong.

---

## Dùng hằng ngày

- **Soạn bài:** sửa trực tiếp trong Google Sheet, mỗi cấp HSK là một tab. Khoảng 2 phút sau, bài mới sẽ hiện trên trang. Tab **HuongDan** giải thích từng cột.
- **Ảnh:** dán link Google Drive của ảnh vào cột **Ảnh**. Script tự bật chế độ "Bất kỳ ai có đường liên kết đều xem được" cho ảnh đó.
- **Từ vựng theo cấp HSK:** soạn ở các tab **TV-HSK1, TV-HSK2…** trong cùng file. Mỗi dòng gồm Từ, Pinyin, Từ loại, Nghĩa, Cách dùng / Ngữ pháp, Ví dụ, Dịch ví dụ. Khi học sinh bấm vào từ đó ở **bất kỳ bài nào**, ô giải thích hiện đủ các mục này, kèm nút nghe từ và nghe ví dụ. Cấu trúc nhiều phần viết có dấu … (ví dụ `虽然…但是`): bấm vào phần nào cũng ra giải thích của cả cấu trúc.
- **Cột Từ vựng trong từng bài: không bắt buộc.** Bạn có thể để trống, trang tự lấy nghĩa từ các tab TV-HSK cho mọi từ có trong bài, kể cả phần **Bảng từ của bài**. Nếu đã ghi từ vào cột này, vào menu **Luyện đọc dịch → Chuyển từ vựng của bài sang tab TV-HSK** (menu này hiện ở thanh trên cùng của Google Sheet sau khi cài Apps Script). Từ mới sẽ được chép sang tab TV-HSK cùng cấp; từ đã có thì bỏ qua. Sau đó bạn bổ sung Từ loại, Cách dùng, Ví dụ ở tab TV-HSK.
- **Muốn trang cập nhật ngay:** menu **Luyện đọc dịch → Làm mới nội dung trên trang web**.
- **Xem bài nộp:** mở tab **BaiNop**. Mỗi lần nộp là một dòng, gồm thời gian, tên, bài, số câu đúng, bản dịch, lỗi tự đánh dấu và nhận xét của AI. Cột cuối để bạn ghi nhận xét của mình. Bạn có thể dùng **Dữ liệu → Tạo bộ lọc** để lọc theo học sinh hoặc theo bài.
- **Thêm cấp HSK 7–9:** nhân bản một tab HSK rồi đổi tên thành `HSK7`, `HSK8`, `HSK9`.

## Duyệt tên học sinh

- Học sinh mở trang, nhập **họ tên và lớp**, bấm **Vào học**. Tên được ghi vào tab **HocSinh** (tự tạo) ở trạng thái chờ.
- Thầy cô mở tab HocSinh (hoặc menu **Luyện đọc dịch → Mở danh sách học sinh**) và **tích ô "Duyệt"** cạnh tên. Muốn duyệt hết một lượt: **Luyện đọc dịch → Duyệt tất cả học sinh đang chờ**.
- Học sinh bấm **Vào học** lần nữa là vào được. Máy đó được ghi nhớ, lần sau tự vào.
- Muốn chặn một em: bỏ tích ô Duyệt (hoặc xóa dòng). Em đó sẽ bị khóa ngay lần mở trang hoặc nộp bài tiếp theo.
- Chưa được duyệt thì không xem được bài, không nộp bài và không dùng được nhận xét AI.
- Muốn tắt việc duyệt: Apps Script → Cài đặt dự án → Thuộc tính tập lệnh → thêm `DUYET_HOC_SINH` = `khong`.

## Đổi phong cách trang

Mở `config.js` trên GitHub (bấm biểu tượng bút chì), sửa phần `BRAND`, rồi bấm **Commit changes**. Khoảng 1 phút sau trang sẽ đổi theo.

- `NAME`, `NAME_SHORT`, `SLOGAN`, `PHONE`: tên trung tâm, khẩu hiệu, số điện thoại/Zalo. Nút Zalo tự nối đúng số.
- `COLOR`: màu chủ đạo, ghi dạng `#RRGGBB`. Trong file có sẵn vài màu gợi ý.
- `ACCENT`: màu nhấn, dùng cho mặt trời và nút Zalo.
- `LOGO`: tải ảnh logo vuông lên cùng thư mục với tên `logo.png`, rồi ghi `"logo.png"`.

## Khi sửa đoạn mã Apps Script

Bấm **Triển khai → Quản lý các bản triển khai → bút chì → Phiên bản: Phiên bản mới → Triển khai**. Làm như vậy thì link không đổi, bạn không phải sửa lại `config.js`.

## Lưu ý

- **Chi phí:** GitHub Pages, Google Sheet và Apps Script đều miễn phí. Gemini dùng gói miễn phí, có giới hạn số lượt mỗi ngày.
- **Dữ liệu gửi cho Gemini:** chỉ gồm bài gốc, bản mẫu và bản dịch của học sinh, **không gửi tên học sinh**. Với gói miễn phí, Google có thể dùng dữ liệu gửi lên để cải thiện sản phẩm. Hãy nhắc học sinh không ghi thông tin cá nhân vào bản dịch.
- **Ai cũng nộp được:** ai có link trang đều nộp bài được, vì không có đăng nhập. Hãy chỉ gửi link cho lớp của bạn.
- **Nghe đọc:** dùng giọng đọc có sẵn của trình duyệt. Một số máy tính chưa cài giọng tiếng Trung sẽ không đọc được; điện thoại thường đọc tốt.
