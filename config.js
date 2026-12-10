// CẤU HÌNH TRANG LUYỆN ĐỌC DỊCH
window.LDD_CONFIG = {
  // Dán đường link Web App của Google Apps Script vào giữa hai dấu nháy
  // (link có dạng https://script.google.com/macros/s/....../exec).
  // Để trống thì trang chỉ hiện 12 bài mẫu và chưa nộp bài được.
  API_URL: "https://script.google.com/macros/s/AKfycbxFUHXC4BKmShy-t3CpjCceNpEURs9sZ0UY1W8QKIg8gDTnntIUK1mpGrlUq16_i6k4/exec",

  // Bật (true) hoặc tắt (false) nút "Nhờ AI nhận xét" dùng Google Gemini.
  AI: true,

  // THƯƠNG HIỆU: sửa chữ trong dấu nháy để đổi tên, khẩu hiệu, số điện thoại, màu, logo.
  BRAND: {
    NAME: "TIẾNG TRUNG THẢO NGUYÊN",
    NAME_SHORT: "Tiếng Trung Thảo Nguyên",
    SLOGAN: "Luyện đọc dịch theo HSK",
    PHONE: "0911.715.999",

    // COLOR: màu nút bấm và chữ nổi bật. BAND: màu dải đầu trang (bỏ trống thì dùng COLOR).
    // ACCENT: màu nhấn (mặt trời, nút Zalo).
    // Ghi mã màu dạng #RRGGBB. Gợi ý:
    //   Xanh thảo nguyên  #1f6b3a  (đang dùng)   Xanh ngọc  #0f766e
    //   Đỏ logo           #c40d12               Xanh đậm logo #1e3a6e
    //   Đỏ Trung Hoa      #b91c1c               Xanh dương #1d4ed8
    //   Tím               #6d28d9               Nâu gỗ     #7c4a1e
    COLOR: "#1f6b3a",
    BAND: "",
    ACCENT: "#f2b632",

    // Muốn dùng logo riêng: tải ảnh logo (nên là ảnh vuông) lên cùng thư mục,
    // đặt tên logo.png rồi ghi "logo.png" vào đây. Để trống thì dùng logo đồi cỏ mặc định.
    LOGO: "logo.png"
  }
};
