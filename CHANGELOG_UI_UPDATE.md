# Cập nhật Giao diện - UI Update

## Các thay đổi chính

### 1. Font chữ
✅ Đã thêm font **Neue Haas Grotesk Display Pro** với 4 độ đậm:
- Light (300)
- Regular (400)
- Medium (500)
- Bold (700)

### 2. Layout mới (theo thiết kế Page2)
✅ Cấu trúc 4 cột:
- **Cột 1**: Icon sidebar (80px) - Điều hướng chính
- **Cột 2**: Panel danh mục (280px) - Build, Furnish, Outdoor
- **Cột 3**: Canvas chính (flexible) - Vùng làm việc 2D/3D
- **Cột 4**: Chat AI (380px) - Đã di chuyển từ trái sang phải

### 3. Chat AI bên phải
✅ Chat sidebar giờ nằm ở bên phải
✅ Có nút toggle để mở/đóng chat
✅ Hiệu ứng slide-in mượt mà
✅ Nút toggle hình 💬 nằm bên ngoài sidebar

### 4. Tương tác với đồ vật (Furniture Interaction)
✅ Click vào furniture sẽ hiện menu tròn với 8 icons:
- 👁️ View - Xem thông tin
- 🎨 Material - Đổi chất liệu
- 🖼️ Texture - Đổi texture
- 🔄 Rotate - Xoay đối tượng
- 🗑️ Delete - Xóa
- 🖌️ Paint - Sơn màu
- ⭐ Favorite - Yêu thích
- 📋 Copy - Sao chép

### 5. Icon Sidebar trái
✅ Các icon điều hướng:
- 🏠 Home
- 🔍 Search
- 🪑 Furniture (active)
- 📦 Build
- 🌙 Dark Mode
- ⚙️ Settings
- 📄 Files
- 💬 Chat

### 6. Toggle 2D/3D
✅ Nút toggle 2D/3D ở góc trên bên phải canvas
✅ Thiết kế pill-shaped với hiệu ứng active

### 7. Zoom Controls
✅ Nút zoom (+/-) ở góc dưới bên phải canvas
✅ Thiết kế floating với shadow

## Cách sử dụng

### Mở Chat AI:
- Click vào icon 💬 ở sidebar trái
- Hoặc click vào nút toggle bên cạnh chat sidebar

### Tương tác với đồ vật:
1. Click vào bất kỳ furniture nào trên canvas
2. Menu tròn với 8 icons sẽ xuất hiện
3. Click vào icon để thực hiện hành động
4. Click ra ngoài để đóng menu

### Chuyển đổi 2D/3D:
- Click vào nút "2D" hoặc "3D" ở góc trên bên phải

### Zoom:
- Sử dụng nút +/- ở góc dưới bên phải
- Hoặc scroll chuột trên canvas

## Files đã thay đổi

1. `index.html` - Cập nhật cấu trúc HTML
2. `styles/main.css` - Thêm styles mới cho layout và interactions
3. `scripts/floor-plan.js` - Thêm logic tương tác với furniture
4. `FONT_INSTALLATION.md` - Hướng dẫn cài đặt font

## Chạy ứng dụng

```bash
# Mở file trong trình duyệt
start index.html

# Hoặc sử dụng batch file
start.bat
```

## Lưu ý

- Font Neue Haas Grotesk Display Pro cần được cài đặt trên hệ thống để hiển thị đúng
- Nếu không có font, ứng dụng sẽ sử dụng fallback fonts (Helvetica Neue, Segoe UI)
- Xem file `FONT_INSTALLATION.md` để biết cách cài đặt font
