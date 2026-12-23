// Nhận đơn vào Google Sheet:
// 1. Tạo Google Sheet mới > Tiện ích mở rộng > Apps Script, dán toàn bộ file này.
// 2. Triển khai > Tuỳ chọn triển khai mới > Ứng dụng web; Thực thi: Tôi; Ai truy cập: Bất kỳ ai.
// 3. Sao chép link .../exec, dán vào nhan_don_url trong cau-hinh.js.
function doPost(e) {
  const p = e.parameter;
  const an_toan = v => String(v || '').slice(0, 500).replace(/^[=+\-@]/, "'$&"); // chặn công thức
  const bang = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (!bang.getLastRow()) bang.appendRow(['Thời gian', 'Tên', 'SĐT', 'Địa chỉ', 'Sản phẩm', 'Màu áo', 'Size áo', 'Màu áo 2', 'Size áo 2', 'Màu váy', 'Size váy', 'Màu váy 2', 'Size váy 2', 'Tổng tiền', 'Ghi chú']);
  bang.appendRow([new Date()].concat(
    ['ten', 'sdt', 'diachi', 'san_pham', 'mau_ao', 'size_ao', 'mau_ao2', 'size_ao2', 'mau_vay', 'size_vay', 'mau_vay2', 'size_vay2', 'tong', 'ghichu'].map(k => k === 'sdt' ? "'" + an_toan(p[k]) : an_toan(p[k]))));
  return ContentService.createTextOutput('ok');
}
