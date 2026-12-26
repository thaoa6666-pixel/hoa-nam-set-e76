const C = window.CAU_HINH, $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const nhap = !C.nhan_don_url; // chạy thử: hiện chỗ còn thiếu
const tien = n => n.toLocaleString('vi-VN') + 'đ';
const them = (cha, the, chu = '') => { const e = document.createElement(the); e.textContent = chu; cha.append(e); return e; };
function do_muc(cha, ds, the, ve, thieu, khoi) {
  ds.forEach(d => ve(them(cha, the), d));
  if (!ds.length && nhap) them(cha, the, thieu).className = 'trong';
  else if (!ds.length && khoi) khoi.hidden = true;
}

// tên, giá hàng, các ô màu/size phải chọn
const goi = {
  set: ['Cả set áo + chân váy', C.gia_ao + C.gia_vay, ['ao', 'vay']],
  ao: ['Chỉ áo', C.gia_ao, ['ao']],
  vay: ['Chỉ chân váy', C.gia_vay, ['vay']],
  ao2: ['2 áo', C.gia_ao * 2, ['ao', 'ao2']],
  vay2: ['2 chân váy', C.gia_vay * 2, ['vay', 'vay2']]
};
$('[data-ten]').textContent = C.ten_san_pham;
$('#gia').textContent = tien(goi.set[1]);
$('#giale').textContent = `Áo ${tien(C.gia_ao)} · Chân váy ${tien(C.gia_vay)}`;
$('#mau').textContent = C.mau.join(' - ');
$('#size').textContent = C.size.join(' - ');
C.bang_size.forEach(dong => {
  const tr = them($('#bangsize'), 'tr');
  dong.forEach((v, i) => them(tr, 'td', i === 1 ? v + 'kg' : v));
});
do_muc($('.camket'), C.cam_ket, 'li', (e, d) => e.textContent = d, 'Chưa điền: cam kết của shop (kiểm hàng, đổi trả…)');
do_muc($('.cs'), C.chinh_sach, 'div', (e, d) => { them(e, 'b', d.ten); them(e, 'p', d.noi_dung); }, 'Chưa điền: chính sách bán hàng', $('#khoi-cs'));
const anh = (cha, src, mo_ta) => { const i = them(cha, 'img'); i.src = src; i.alt = mo_ta; i.loading = 'lazy'; };
C.anh_khach.forEach(src => anh($('.khach'), src, 'Ảnh khách mặc đồ của shop'));
do_muc($('.dg'), C.danh_gia, 'div', (e, src) => anh(e, src, 'Tin nhắn phản hồi của khách'), 'Chưa điền: phản hồi thật của khách', $('#khoi-dg'));
if (C.dia_chi) them($('#lienhe'), 'p', 'Địa chỉ: ' + C.dia_chi);
if (C.dien_thoai) {
  them($('#lienhe'), 'a', 'Gọi ' + C.dien_thoai).href = 'tel:' + C.dien_thoai;
  them($('#lienhe'), 'a', 'Nhắn Zalo').href = 'https://zalo.me/' + C.dien_thoai;
}

const form = $('form');
Object.entries(goi).forEach(([k, [ten, gia]], i) => {
  const l = them($('#goi'), 'label'), r = them(l, 'input');
  r.type = 'radio'; r.name = 'goi'; r.value = k; r.checked = r.defaultChecked = !i;
  l.append(`${ten}: ${tien(gia)}${k.endsWith('2') ? ' (miễn ship)' : ''}`);
});
for (const mon of ['ao', 'ao2', 'vay', 'vay2']) {
  for (const [ten, ds, chu] of [['mau_', C.mau, 'Màu'], ['size_', C.size, 'Size']]) {
    const s = form[ten + mon];
    s.required = true; them(s, 'option', 'Chọn ' + chu.toLowerCase()).value = '';
    ds.forEach(v => them(s, 'option', `${chu} ${v}`).value = v);
  }
}
let tong;
function tinh() {
  const k = form.goi.value;
  // món không mua thì ẩn và khoá, khỏi bắt chọn, khỏi gửi đi
  $$('[data-mon]').forEach(f => f.hidden = f.disabled = !goi[k][2].includes(f.dataset.mon));
  const phi = k === 'ao' || k === 'vay' ? C.phi_ship : 0;
  tong = goi[k][1] + phi;
  $('#tong').textContent = `Tổng tiền: ${tien(tong)} (${phi ? 'gồm ship ' + tien(phi) : 'miễn ship'})`;
}
$('#goi').onchange = tinh; tinh();

// Đồng hồ đếm tới hạn thật, tải lại trang không đếm lại
const han = Date.parse(C.han_uu_dai);
function dem() {
  const s = Math.floor((han - Date.now()) / 1000);
  $$('.dem').forEach(d => {
    d.hidden = !(s > 0);
    if (s > 0) d.innerHTML = [[s / 86400, 'Ngày'], [s / 3600 % 24, 'Giờ'], [s / 60 % 60, 'Phút'], [s % 60, 'Giây']]
      .map(([v, t]) => `<span><b>${String(Math.floor(v)).padStart(2, '0')}</b>${t}</span>`).join('');
  });
  $$('.thaythe').forEach(e => e.hidden = s > 0);
}
dem(); setInterval(dem, 1000);

if (C.pixel_id) {
  !function(f,b,e,v){if(f.fbq)return;const n=f.fbq=function(){n.callMethod?n.callMethod(...arguments):n.queue.push(arguments)};f._fbq=n;n.push=n;n.loaded=true;n.version='2.0';n.queue=[];const t=b.createElement(e);t.async=true;t.src=v;b.head.append(t)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', C.pixel_id); if (C.pixel_id_2) fbq('init', C.pixel_id_2); fbq('track', 'PageView'); fbq('track', 'ViewContent', { content_name: 'Set E76' });
}

form.onsubmit = async e => {
  e.preventDefault();
  const bao = $('#bao'), nut = form.querySelector('button');
  if (nhap) { // chưa có nơi nhận đơn: nói thật và chuyển khách sang Zalo
    bao.textContent = 'Đơn CHƯA được gửi. Chị nhắn Zalo hoặc gọi shop để đặt nhé: ';
    const a = them(bao, 'a', C.dien_thoai); a.href = 'https://zalo.me/' + C.dien_thoai;
    return;
  }
  nut.disabled = true; bao.textContent = 'Đang gửi…';
  try {
    const d = new URLSearchParams(new FormData(form));
    d.set('san_pham', `E76 - ${goi[form.goi.value][0]}`); d.set('tong', tong);
    // no-cors: Apps Script không cho đọc phản hồi, chỉ bắt được lỗi mạng
    await fetch(C.nhan_don_url, { method: 'POST', mode: 'no-cors', body: d });
    if (C.pixel_id) { fbq('track', 'Lead'); fbq('track', 'Purchase', { value: Number(tong), currency: 'VND' }); }
    form.reset(); tinh();
    bao.textContent = 'Shop đã nhận thông tin, sẽ gọi xác nhận cho chị ạ!';
  } catch { bao.textContent = 'Mạng lỗi, chị bấm gửi lại giúp shop nhé.'; }
  nut.disabled = false;
};

new IntersectionObserver(([v]) => $('#noi').hidden = v.isIntersecting).observe($('#dat'));
