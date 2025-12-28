# Hướng dẫn cài đặt Font Neue Haas Grotesk Display Pro

## Cách 1: Cài đặt Font trên hệ thống (Khuyến nghị)

### Windows:
1. Tải font Neue Haas Grotesk Display Pro (các file .ttf hoặc .otf)
2. Nhấp chuột phải vào file font
3. Chọn "Install" hoặc "Install for all users"
4. Font sẽ tự động được cài đặt vào hệ thống

### Các trọng số font cần thiết:
- Neue Haas Grotesk Display Pro Light (300)
- Neue Haas Grotesk Display Pro Regular (400)
- Neue Haas Grotesk Display Pro Medium (500)
- Neue Haas Grotesk Display Pro Bold (700)

## Cách 2: Sử dụng Web Font (Nếu không có file font)

Nếu bạn không có file font, ứng dụng sẽ tự động fallback sang các font tương tự:
- Helvetica Neue
- Segoe UI
- Arial

## Cách 3: Thêm font vào project (Self-hosted)

1. Tạo folder `fonts` trong project
2. Copy các file font vào folder `fonts/`
3. Cập nhật CSS trong `styles/main.css`:

```css
@font-face {
    font-family: 'Neue Haas Grotesk Display Pro';
    src: url('../fonts/NeueHaasDisplay-Light.woff2') format('woff2'),
         url('../fonts/NeueHaasDisplay-Light.woff') format('woff');
    font-weight: 300;
    font-style: normal;
}

@font-face {
    font-family: 'Neue Haas Grotesk Display Pro';
    src: url('../fonts/NeueHaasDisplay-Roman.woff2') format('woff2'),
         url('../fonts/NeueHaasDisplay-Roman.woff') format('woff');
    font-weight: 400;
    font-style: normal;
}

@font-face {
    font-family: 'Neue Haas Grotesk Display Pro';
    src: url('../fonts/NeueHaasDisplay-Medium.woff2') format('woff2'),
         url('../fonts/NeueHaasDisplay-Medium.woff') format('woff');
    font-weight: 500;
    font-style: normal;
}

@font-face {
    font-family: 'Neue Haas Grotesk Display Pro';
    src: url('../fonts/NeueHaasDisplay-Bold.woff2') format('woff2'),
         url('../fonts/NeueHaasDisplay-Bold.woff') format('woff');
    font-weight: 700;
    font-style: normal;
}
```

## Kiểm tra Font

Sau khi cài đặt, mở file `index.html` trong trình duyệt và kiểm tra:
1. Mở Developer Tools (F12)
2. Vào tab "Elements" hoặc "Inspector"
3. Chọn một text element
4. Kiểm tra "Computed" styles để xem font nào đang được sử dụng

## Lưu ý

- Font Neue Haas Grotesk Display Pro là font thương mại, cần mua license để sử dụng hợp pháp
- Nếu không có font, ứng dụng vẫn hoạt động bình thường với fallback fonts
- Để có trải nghiệm tốt nhất, nên cài đặt font vào hệ thống
