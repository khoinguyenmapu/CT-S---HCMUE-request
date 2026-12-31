# CTĐS Quest

Web tĩnh ôn Cấu trúc đại số, dạng trò chơi trong một lâu đài 3D, đủ 11 bài: từ phép toán hai ngôi tới trường các thương. Trang do sinh viên làm, không phải trang chính thức của khoa hay trường. Câu hỏi, lời giải và barem do Claude soạn, chưa có người duyệt.

Mỗi bài có 5 phòng: Xưởng, Đường đi (chứng minh theo trạm), Bàn tính (đề sinh ngẫu nhiên), Lý thuyết (điền khuyết, hẹn ôn lại) và Phòng viết (tự chấm theo barem). Dưới sảnh có Bảo tàng nhóm và vành, Thư viện so ba sách, Đồng hồ ôn tập.

Định nghĩa và số hiệu theo giáo trình của cô Thủy. Đối chiếu thêm với Huỳnh Việt Khánh, *Cấu trúc đại số*, và Matej Brešar, *Undergraduate Algebra: A Unified Approach*. Kho không chứa tệp giáo trình.

## Chạy
Trang tải mô hình bằng `fetch`, nên phải mở qua máy chủ web (GitHub Pages, hoặc `python3 -m http.server` rồi vào `localhost:8000`). Bấm đúp `index.html` thì phần lâu đài không hiện. Cần mạng để tải three.js và phông chữ.

## Điều khiển
- Bấm xuống sàn, hoặc phím mũi tên / W A S D để đi, giữ Shift để chạy.
- Tới gần cửa thì bấm nút hiện ra, Enter hoặc E để vào. Bấm thẳng vào cửa cũng được. Esc để về sảnh.

## Các tệp
- `index.html`: khung trang và mã của lâu đài
- `bai/b01.js` … `bai/b11.js`: nội dung từng bài. `dn` định nghĩa, `xuong` thử thách, `lt` lý thuyết, `duong` chứng minh, `bt` câu ngẫu nhiên, `viet` đề viết và barem, `sach` bảng so ba sách
- `bai/chung.js`: nhóm hữu hạn, hình vẽ, tiện ích; `bai/xuong.js`: 11 xưởng; `bai/phong.js`: luật chơi các phòng; `bai/baotang.js`: hiện vật trong Bảo tàng
- `loi-giai-bai-tap.pdf`: lời giải 140 bài tập trong giáo trình của cô Thủy, do Claude soạn, chưa có người thẩm định toàn bộ. Nếu làm lại tệp này, sửa số trang `LGT` trong `bai/phong.js`
- `lau-dai.json`, `anh-sang.webp`: mô hình lâu đài và ánh sáng tính sẵn
- Các tệp `.webp` còn lại: bề mặt đá, gỗ, thảm, kính màu, vẽ bằng mã
- `nguon/`: mã Python dựng mô hình bằng Blender (`bpy` 5.3), chạy lần lượt `tex.py`, `build2.py`, `nuong2.py 56 220 2560`, `dongho.py`, `xuat3.py`. Đường dẫn trong các tệp này đang trỏ tới `/home/claude/`, cần sửa lại khi chạy ở máy khác.
