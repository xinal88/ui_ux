# AI Architecture Design - Landing Page

## 🎨 Features

### Landing Page
- **Hero Section** với parallax effect và smooth animations
- **Features Section** showcasing 3D rendering, materials, và styles
- **Gallery Section** với hover effects
- **About Section** với feature highlights
- **CTA Section** để encourage users
- **Smooth Scrolling** và navigation
- **Custom Cursor** effect (inspired by oharchitecture.com)
- **Magnetic Buttons** (inspired by room.studio)

### Workspace Features
- **Search Functionality** - Tìm kiếm furniture và materials
- **Tabs System** - Build, Furnish, Outdoor categories
- **Drag & Drop** - Kéo thả items vào canvas
- **Import 3D Objects** - Import .obj, .fbx, .gltf files
- **Interactive Icons** - SVG icons với outline
- **Furniture Actions Menu** - 8 actions khi click vào furniture

## 🚀 Quick Start

### Landing Page
```bash
start_landing.bat
```
hoặc mở file `landing.html` trong browser

### Workspace
```bash
start.bat
```
hoặc mở file `index.html` trong browser

## 📁 File Structure

```
├── landing.html              # Landing page
├── index.html                # Workspace application
├── styles/
│   ├── landing.css          # Landing page styles
│   ├── main.css             # Workspace styles
│   └── animations.css       # Animation utilities
├── scripts/
│   ├── landing.js           # Landing page interactions
│   ├── floor-plan.js        # Workspace logic
│   ├── main.js              # Main app logic
│   ├── workspace.js         # Workspace utilities
│   └── chat.js              # Chat functionality
├── images/                   # Landing page images
│   ├── House.jpg
│   ├── 3D_render.png
│   ├── materials_furniture_3d.jpg
│   ├── differentstyles.jpg
│   ├── page2.jpg
│   ├── page2_2.jpg
│   └── slides3.jpg
├── fonts/                    # Neue Haas Grotesk Display Pro
└── ui/Figma/                # Design references
```

## 🎯 Navigation Flow

1. **Landing Page** (`landing.html`)
   - Hero section với CTA button
   - Features showcase
   - Gallery
   - About section
   - Click "Get Started" → Workspace

2. **Workspace** (`index.html`)
   - Left sidebar với icons
   - Search và browse items
   - Drag & drop vào canvas
   - Chat AI bên phải
   - Click furniture → Action menu

## ✨ Animations & Effects

### Landing Page
- **Hero Image**: Zoom animation (20s loop)
- **Title**: Slide up animation với stagger
- **Scroll Indicator**: Animated line
- **Custom Cursor**: Smooth follow cursor với hover effects
- **Magnetic Buttons**: Buttons follow mouse movement
- **Image Reveal**: Fade in và scale on scroll
- **Parallax**: Hero image moves with scroll

### Workspace
- **Drag & Drop**: Visual feedback khi drag
- **Hover Effects**: Scale và border color change
- **Furniture Actions**: Circular menu với 8 icons
- **Tab Transitions**: Smooth content switching
- **Search**: Real-time filtering

## 🎨 Design Inspiration

- **oharchitecture.com.au** - Custom cursor, smooth transitions
- **room.studio** - Magnetic buttons, minimal design
- **Figma Page2 designs** - Workspace layout và features

## 🔧 Customization

### Colors
Edit CSS variables in `styles/landing.css` và `styles/main.css`:
```css
:root {
    --color-primary: #000000;
    --color-accent: #4A90E2;
    --color-text: #1A1A1A;
}
```

### Fonts
Font Neue Haas Grotesk Display Pro được load từ `fonts/` folder với 8 weights (100-900)

### Images
Thay thế images trong `images/` folder để customize landing page

## 📱 Responsive

- Desktop: Full features
- Tablet: Adapted layout
- Mobile: Simplified navigation

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 💡 Tips

1. **Landing Page**: Scroll để xem tất cả animations
2. **Workspace**: Drag items từ left panel vào canvas
3. **Search**: Type để filter items
4. **Furniture**: Click để xem action menu
5. **Chat**: Click icon 💬 để toggle chat AI

## 🐛 Known Issues

- Custom cursor không hoạt động trên mobile (by design)
- 3D model import chỉ là placeholder (TODO)
- Some animations có thể lag trên low-end devices

## 📝 Future Enhancements

- [ ] Actual 3D model loading
- [ ] Real-time collaboration
- [ ] Cloud save/load
- [ ] More furniture categories
- [ ] Material editor
- [ ] Export to various formats
