# CTĐS Quest

Web tĩnh ôn Cấu trúc đại số, dạng trò chơi trong một lâu đài 3D, đủ 11 bài: từ phép toán hai ngôi tới trường các thương.

Mỗi bài có 5 phòng: Xưởng, Đường đi (chứng minh theo trạm), Bàn tính (đề sinh ngẫu nhiên), Lý thuyết (điền khuyết, hẹn ôn lại) và Phòng viết (tự chấm theo barem). Dưới sảnh có Bảo tàng nhóm và vành, Thư viện tra cứu định nghĩa và định lý, Đồng hồ ôn tập.

## Chạy
Trang tải mô hình bằng `fetch`, nên phải mở qua máy chủ web (GitHub Pages, hoặc `python3 -m http.server` rồi vào `localhost:8000`). Bấm đúp `index.html` thì phần lâu đài không hiện. Cần mạng để tải three.js và phông chữ.

## Điều khiển
- Bấm xuống sàn, hoặc phím mũi tên / W A S D để đi, giữ Shift để chạy.
- Tới gần cửa thì bấm nút hiện ra, Enter hoặc E để vào. Bấm thẳng vào cửa cũng được. Esc để về sảnh.

## Các tệp
- `index.html`: khung trang và mã của lâu đài
- `bai/b01.js` … `bai/b11.js`: nội dung từng bài. `dn` định nghĩa, `xuong` thử thách, `lt` lý thuyết, `duong` chứng minh, `bt` câu ngẫu nhiên, `viet` đề viết và barem
- `bai/chung.js`: nhóm hữu hạn, hình vẽ, tiện ích; `bai/xuong.js`: 11 xưởng; `bai/phong.js`: luật chơi các phòng; `bai/baotang.js`: hiện vật trong Bảo tàng
- `loi-giai-bai-tap.pdf`: lời giải 140 bài tập, chưa được thẩm định toàn bộ. Nếu làm lại tệp này, sửa số trang `LGT` trong `bai/phong.js`
- `bai-tap-bo-sung.pdf`: 110 bài tập bổ sung (10 bài mỗi mục, ba mức) và 10 đề luyện thi 90 phút có thang điểm, kèm lời giải, chưa được thẩm định toàn bộ. Nếu làm lại tệp này, sửa số trang `BST`, `BSG`, `BSD` trong `bai/phong.js`
- `loi-giai-de-thi.pdf`: 10 đề thi các năm, lời giải và bảng thống kê dạng câu hỏi
- `bai/bosung.js`: đề viết, loại câu và câu đúng sai bổ sung, nối vào `bai/b01.js` … `bai/b11.js`
- `lau-dai.json`, `anh-sang.webp`: mô hình lâu đài và ánh sáng tính sẵn
- Các tệp `.webp` còn lại: bề mặt đá, gỗ, thảm, kính màu, vẽ bằng mã
- `nguon/`: mã Python dựng mô hình bằng Blender (`bpy` 5.3), chạy lần lượt `tex.py`, `build2.py`, `nuong2.py 56 220 2560`, `dongho.py`, `xuat3.py`. Cần sửa lại đường dẫn trong các tệp này khi chạy ở máy khác.
