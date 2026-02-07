Dưới đây là file `README.md` ngắn gọn, súc tích, đúng chuẩn dev để bạn lưu lại trong folder dự án.

Bạn hãy tạo file tên là **`README.md`** và paste nội dung này vào:

```markdown
# HTML to PDF Local Tool

Tool đơn giản sử dụng Node.js và Puppeteer để convert HTML fragment (ví dụ: bảng lương, báo cáo) sang file PDF chuẩn A4, có tích hợp sẵn CSS làm đẹp.

## 1. Cài đặt (Lần đầu tiên)

Yêu cầu: Máy đã cài Node.js.

```bash
# Cài đặt các thư viện cần thiết (chủ yếu là Puppeteer)
npm install

```

## 2. Cấu trúc thư mục

```text
.
├── index.js        # Logic chính (Render + Inject CSS + Export PDF)
├── input.html      # File đầu vào (Paste code HTML cần in vào đây)
├── payslip.pdf     # File đầu ra (Tự động tạo)
└── package.json

```

## 3. Cách sử dụng

**Bước 1:** Tạo (hoặc mở) file `input.html` cùng cấp với `index.js`.
**Bước 2:** Paste đoạn code HTML (raw table/div) mà bạn muốn in vào `input.html` và lưu lại.
**Bước 3:** Chạy lệnh:

```bash
node index.js

```

**Bước 4:** Mở file `payslip.pdf` vừa được tạo ra để xem kết quả.

## 4. Tùy chỉnh (Customization)

Nếu muốn sửa style (màu sắc, font chữ, ẩn hiện element), hãy mở file `index.js`:

* Tìm biến `const fullHtml`.
* Sửa trực tiếp trong thẻ `<style>...</style>`.
* **Note:** CSS trong này đã được cấu hình để `reset` các thuộc tính `sticky`, `fixed` position thường gặp trong web app để tránh lỗi vỡ trang khi in.

## 5. Troubleshooting

* **Lỗi không tìm thấy file:** Đảm bảo file `input.html` đã tồn tại.
* **Lỗi Puppeteer:** Nếu gặp lỗi liên quan đến Chrome/Chromium, hãy thử xóa `node_modules` và chạy `npm install` lại, hoặc cài đặt bản Chrome cục bộ.

```

---

### Mẹo nhỏ cho Senior Dev:
Nếu bạn lười gõ lệnh `node index.js` mỗi lần, bạn có thể thêm script vào `package.json`:

```json
"scripts": {
  "gen": "node index.js"
},

```

Lần sau chỉ cần gõ `npm run gen` là xong.