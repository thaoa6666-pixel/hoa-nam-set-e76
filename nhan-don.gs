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
  // Đơn đã ghi xong; gửi mail lỗi cũng không mất đơn
  try {
    gui_mail('Đơn mới: ' + an_toan(p.ten) + ' - ' + an_toan(p.san_pham),
      ['Tên: ' + an_toan(p.ten), 'SĐT: ' + an_toan(p.sdt), 'Địa chỉ: ' + an_toan(p.diachi), 'Sản phẩm: ' + an_toan(p.san_pham),
       'Áo: ' + [p.mau_ao, p.size_ao, p.mau_ao2, p.size_ao2].filter(String).map(an_toan).join(' '),
       'Chân váy: ' + [p.mau_vay, p.size_vay, p.mau_vay2, p.size_vay2].filter(String).map(an_toan).join(' '),
       'Tổng tiền: ' + an_toan(p.tong), 'Ghi chú: ' + an_toan(p.ghichu)]);
  } catch (loi) { console.error(loi); }
  return ContentService.createTextOutput('ok');
}

function gui_mail(tieu_de, dong) {
  const bang = SpreadsheetApp.getActiveSpreadsheet();
  MailApp.sendEmail(bang.getOwner().getEmail(), tieu_de, dong.join('\n') + '\n\nXem tất cả đơn: ' + bang.getUrl());
}

// Chạy một lần trong trình soạn thảo để cấp quyền và nhận thư thử
function thu_email() {
  gui_mail('Thử báo đơn HOA NẤM', ['Nếu bạn nhận được thư này thì phần báo đơn đã chạy.']);
}
