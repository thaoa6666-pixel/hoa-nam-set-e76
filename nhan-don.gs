// Nhận đơn vào Google Sheet:
// 1. Tạo Google Sheet mới > Tiện ích mở rộng > Apps Script, dán toàn bộ file này.
// 2. Triển khai > Tuỳ chọn triển khai mới > Ứng dụng web; Thực thi: Tôi; Ai truy cập: Bất kỳ ai.
// 3. Sao chép link .../exec, dán vào nhan_don_url trong cau-hinh.js.
function doPost(e) {
  const p = e.parameter;
  const an_toan = v => String(v || '').slice(0, 500).replace(/^[=+\-@]/, "'$&"); // chặn công thức
  SpreadsheetApp.getActiveSheet().appendRow([new Date()].concat(
    ['ten', 'sdt', 'diachi', 'san_pham', 'mau_ao', 'size_ao', 'mau_ao2', 'size_ao2', 'mau_vay', 'size_vay', 'mau_vay2', 'size_vay2', 'tong', 'ghichu'].map(k => k === 'sdt' ? "'" + an_toan(p[k]) : an_toan(p[k]))));
  return ContentService.createTextOutput('ok');
}
