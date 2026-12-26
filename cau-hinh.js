// CHỈ SỬA FILE NÀY. Ô để trống thì trang ghi "chưa điền" khi chạy thử, và tự ẩn khi đã bật nhận đơn.
window.CAU_HINH = {
  ten_san_pham: "Set áo nhung kim tuyến + chân váy nhung E76",
  gia_ao: 399000,
  gia_vay: 499000,
  phi_ship: 35000,      // cả set, hoặc 2 áo / 2 chân váy thì miễn ship
  mau: ["Đỏ", "Đen", "Nâu"],
  size: ["S", "M", "L", "XL", "XXL"],
  bang_size: [          // size, cân nặng (kg), ngực, eo, mông (cm)
    ["S", "40-46", 84, 66, 88],
    ["M", "47-51", 88, 70, 92],
    ["L", "52-57", 92, 74, 96],
    ["XL", "58-60", 96, 78, 100],
    ["XXL", "61-65", 100, 80, 104]
  ],
  han_uu_dai: "",       // hạn thật, vd "2027-01-31T23:59:00+07:00" thì mới hiện đồng hồ
  cam_ket: ["Được kiểm hàng trước khi trả tiền", "Đổi size hoặc đổi trả trong 3 ngày"],
  chinh_sach: [
    {ten: "KIỂM HÀNG", noi_dung: "Được kiểm hàng trước khi trả tiền"},
    {ten: "ĐỔI SIZE", noi_dung: "Đổi size trong vòng 3 ngày"},
    {ten: "ĐỔI TRẢ", noi_dung: "Đổi trả trong vòng 3 ngày"}
  ],
  // Chỉ dùng feedback thật. Ảnh tin nhắn phải cắt bỏ tên, SĐT, địa chỉ khách.
  anh_khach: ["anh/kh1.jpg", "anh/kh2.jpg"],
  danh_gia: ["anh/tn4.jpg", "anh/tn5.jpg", "anh/tn1.jpg", "anh/tn6.jpg", "anh/tn2.jpg", "anh/tn3.jpg"],
  dia_chi: "Số nhà 176, tổ 6, Quang Vinh, Thái Nguyên",
  dien_thoai: "0326330866",
  nhan_don_url: "https://script.google.com/macros/s/AKfycbw6XRWST7RAXe7ObccXwPej3fNWuo2RycstkdHxyBn_iIdhjSmEehQNt1wJcV6HJxkl/exec",     // link Google Apps Script (xem nhan-don.gs); điền là trang chạy thật
  pixel_id: "3327730374283586",         // Facebook Pixel HOA NẤM (tài khoản 1118036757661168)
  pixel_id_2: "1923283251996738"        // Pixel HOA NẤM DN (Smartt 30700, tài khoản 1906280303877587)
};
