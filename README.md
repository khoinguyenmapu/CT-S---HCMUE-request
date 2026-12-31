# CTĐS Quest

Web tĩnh ôn Cấu trúc đại số, dạng trò chơi trong một lâu đài 3D. Đây là bản chạy thử: mới có nội dung **bài 5, Lớp ghép theo nhóm con và định lý Lagrange**. Mười bài còn lại đang khóa. Trang do sinh viên làm, không phải trang chính thức của khoa hay trường.

Định nghĩa và số hiệu theo giáo trình của cô Thủy. Đối chiếu thêm với Huỳnh Việt Khánh, *Cấu trúc đại số*, và Matej Brešar, *Undergraduate Algebra: A Unified Approach*. Kho không chứa tệp giáo trình.

## Chạy
Trang tải mô hình bằng `fetch`, nên phải mở qua máy chủ web (GitHub Pages, hoặc `python3 -m http.server` rồi vào `localhost:8000`). Bấm đúp `index.html` thì phần lâu đài không hiện. Cần mạng để tải three.js và phông chữ.

## Điều khiển
- Bấm xuống sàn, hoặc phím mũi tên / W A S D để đi, giữ Shift để chạy.
- Tới gần cửa thì bấm nút hiện ra, Enter hoặc E để vào. Bấm thẳng vào cửa cũng được. Esc để về sảnh.

## Các tệp
- `index.html`: toàn bộ trang, gồm nội dung và luật chơi
  - `LT`: lý thuyết điền khuyết; `TRAM`: các bước chứng minh; `NV`: thử thách ở Xưởng
  - `BT`, `SN`, `TRANH`: hiện vật, cấu trúc "suýt là nhóm" và tranh trong Bảo tàng; `SACH`: bảng so ba sách
  - `BAI`, `MO`: tên 11 bài và danh sách bài đã mở (thêm số vào `MO` là mở phòng)
- `lau-dai.json`, `anh-sang.webp`: mô hình lâu đài và ánh sáng tính sẵn
- Các tệp `.webp` còn lại: bề mặt đá, gỗ, thảm, kính màu, vẽ bằng mã
- `nguon/`: mã Python dựng mô hình bằng Blender (`bpy` 5.3), chạy lần lượt `tex.py`, `build2.py`, `nuong2.py 56 220 2560`, `dongho.py`, `xuat3.py`. Đường dẫn trong các tệp này đang trỏ tới `/home/claude/`, cần sửa lại khi chạy ở máy khác.
