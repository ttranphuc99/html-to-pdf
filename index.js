const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

// Cấu hình đường dẫn file
const INPUT_FILE = 'input.html'; // File bạn sẽ paste HTML vào
const OUTPUT_FILE = 'payslip.pdf';

(async () => {
  try {
    // 1. Đọc nội dung HTML fragment
    if (!fs.existsSync(INPUT_FILE)) {
      console.error(`Error: File ${INPUT_FILE} không tồn tại. Hãy tạo file và paste HTML vào đó.`);
      return;
    }
    const htmlFragment = fs.readFileSync(INPUT_FILE, 'utf8');

    // 2. Wrap fragment vào một cấu trúc HTML chuẩn và Inject CSS "Làm đẹp"
    // Tôi đã viết sẵn CSS để xử lý bảng lương của bạn cho gọn gàng, bỏ các hiệu ứng sticky thừa thãi khi in.
    const fullHtml = `
      <!DOCTYPE html>
      <html lang="vi">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Payslip</title>
        <style>
          body {
            font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background-color: #fff;
            color: #333;
          }
          
          /* Reset & Layout cho Table */
          .payslip-table {
            width: 100%;
            max-width: 800px; /* Giới hạn chiều rộng cho dễ đọc trên A4 */
            margin: 0 auto;
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 4px 6px rgba(0,0,0,0.05);
          }

          table {
            width: 100%;
            border-collapse: collapse;
          }

          /* Header */
          thead tr {
            background-color: #f4f6f8;
            border-bottom: 2px solid #ddd;
          }
          
          th {
            padding: 16px;
            text-align: left;
            font-weight: 600;
            color: #1a1a1a;
            text-transform: uppercase;
            font-size: 0.85rem;
            letter-spacing: 0.5px;
          }

          /* Body Rows */
          td {
            padding: 12px 16px;
            border-bottom: 1px solid #eee;
            vertical-align: middle;
          }

          /* Zebra Striping cho dễ nhìn */
          tbody tr:nth-child(even) {
            background-color: #fafafa;
          }

          /* Cột tên lương */
          .column-name {
            font-weight: 500;
            display: block;
          }
          .base-info {
            font-size: 0.75rem;
            color: #888;
            margin-top: 4px;
            font-style: italic;
          }

          /* Cột giá trị tiền */
          .payslip-value-cell {
            text-align: right;
            width: 180px; /* Cố định chiều rộng cột tiền */
          }
          
          .js-value {
            font-family: 'Consolas', 'Monaco', monospace; /* Font số cho dễ đọc */
            font-weight: 600;
            color: #2e7d32; /* Màu xanh tiền tệ */
            font-size: 1rem;
          }

          /* Xử lý các class "Sticky" của web app gây lỗi hiển thị trên PDF */
          .sticky, .sticky-left, .sticky-right, .sticky-top {
            position: static !important;
            background: transparent !important;
            box-shadow: none !important;
          }

          /* Highlight dòng "Take home" hoặc "Net Salary" cuối cùng nếu có */
          tr:last-child td {
            background-color: #e8f5e9;
            border-top: 2px solid #2e7d32;
            color: #1b5e20;
          }
          tr:last-child .column-name {
            font-size: 1.1em;
            font-weight: bold;
          }
          tr:last-child .js-value {
            font-size: 1.2em;
          }
        </style>
      </head>
      <body>
        <h2 style="text-align: center; margin-bottom: 20px; color: #444;">PHIẾU LƯƠNG</h2>
        ${htmlFragment}
        <div style="margin-top: 20px; text-align: center; font-size: 0.8rem; color: #aaa;">
          Generated automatically by Local Tool
        </div>
      </body>
      </html>
    `;

    // 3. Khởi tạo Browser và in PDF
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    
    // Set content
    await page.setContent(fullHtml, { waitUntil: 'networkidle0' });

    // In ra PDF
    await page.pdf({
      path: OUTPUT_FILE,
      format: 'A4',
      printBackground: true, // In cả màu nền
      margin: {
        top: '20mm',
        bottom: '20mm',
        left: '20mm',
        right: '20mm'
      }
    });

    console.log(`✅ Đã tạo file PDF thành công: ${path.resolve(OUTPUT_FILE)}`);
    await browser.close();

  } catch (error) {
    console.error('❌ Có lỗi xảy ra:', error);
  }
})();