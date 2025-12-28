# Image Mapping Guide

## Landing Page Image Placeholders

Tôi đã tạo landing page với các placeholder cho images. Dưới đây là danh sách các vị trí cần images:

### Hero Section
**IMAGE_PLACEHOLDER_1: Hero main image**
- Location: Hero section, bên phải
- Recommended size: 600x500px
- Description: Main hero image showcasing architecture/design
- Current: Purple gradient placeholder
- File to replace: `<!-- IMAGE_PLACEHOLDER_1: Hero main image -->`

### About Section
**IMAGE_PLACEHOLDER_2: About section image**
- Location: About section, bên trái
- Recommended size: 600x600px
- Description: Image showing platform features or team
- Current: Purple gradient placeholder
- File to replace: `<!-- IMAGE_PLACEHOLDER_2: About section image -->`

### Portfolio Section
**IMAGE_PLACEHOLDER_3: Portfolio image 1**
- Location: Portfolio grid, top left
- Recommended size: 400x400px
- Description: Modern Residence project
- Current: Purple gradient placeholder
- File to replace: `<!-- IMAGE_PLACEHOLDER_3: Portfolio image 1 -->`

**IMAGE_PLACEHOLDER_4: Portfolio image 2**
- Location: Portfolio grid, top center
- Recommended size: 400x400px
- Description: Office Complex project
- Current: Purple gradient placeholder
- File to replace: `<!-- IMAGE_PLACEHOLDER_4: Portfolio image 2 -->`

**IMAGE_PLACEHOLDER_5: Portfolio image 3**
- Location: Portfolio grid, top right
- Recommended size: 400x400px
- Description: Urban Villa project
- Current: Purple gradient placeholder
- File to replace: `<!-- IMAGE_PLACEHOLDER_5: Portfolio image 3 -->`

**IMAGE_PLACEHOLDER_6: Portfolio image 4**
- Location: Portfolio grid, bottom left
- Recommended size: 400x400px
- Description: Retail Space project
- Current: Purple gradient placeholder
- File to replace: `<!-- IMAGE_PLACEHOLDER_6: Portfolio image 4 -->`

**IMAGE_PLACEHOLDER_7: Portfolio image 5**
- Location: Portfolio grid, bottom center
- Recommended size: 400x400px
- Description: Restaurant Design project
- Current: Purple gradient placeholder
- File to replace: `<!-- IMAGE_PLACEHOLDER_7: Portfolio image 5 -->`

**IMAGE_PLACEHOLDER_8: Portfolio image 6**
- Location: Portfolio grid, bottom right
- Recommended size: 400x400px
- Description: Hotel Lobby project
- Current: Purple gradient placeholder
- File to replace: `<!-- IMAGE_PLACEHOLDER_8: Portfolio image 6 -->`

## Available Images in Project

From `images/` folder:
1. `3D_render.png` - 3D rendering example
2. `differentstyles.jpg` - Different architectural styles
3. `House.jpg` - House exterior
4. `materials_furniture_3d.jpg` - Materials and furniture
5. `page2_2.jpg` - Workspace screenshot
6. `page2.jpg` - Workspace screenshot
7. `slides3.jpg` - Presentation slide

## How to Replace Placeholders

### Method 1: Direct HTML replacement
Replace this:
```html
<div class="image-placeholder">Hero Image</div>
```

With this:
```html
<img src="images/YOUR_IMAGE.jpg" alt="Description">
```

### Method 2: CSS Background
Add to the placeholder div:
```html
<div class="image-placeholder" style="background-image: url('images/YOUR_IMAGE.jpg'); background-size: cover; background-position: center;">
</div>
```

### Method 3: Update CSS
In `styles/landing.css`, find `.image-placeholder` and add specific classes:
```css
.hero-image .image-placeholder {
    background-image: url('../images/House.jpg');
    background-size: cover;
    background-position: center;
}
```

## Suggested Mapping

Based on available images, here's my suggestion:

1. **Hero Image** → `images/House.jpg`
2. **About Image** → `images/materials_furniture_3d.jpg`
3. **Portfolio 1** → `images/3D_render.png`
4. **Portfolio 2** → `images/page2.jpg`
5. **Portfolio 3** → `images/differentstyles.jpg`
6. **Portfolio 4** → `images/page2_2.jpg`
7. **Portfolio 5** → `images/slides3.jpg`
8. **Portfolio 6** → `images/House.jpg` (reuse)

## Next Steps

1. Review the landing page design
2. Decide which image goes where
3. Tell me the mapping (e.g., "Use House.jpg for Hero")
4. I will update the HTML with actual images

## Contact Section

The contact section is already complete with:
- Contact information (Address, Phone, Email)
- Contact form with fields:
  - Name
  - Email
  - Subject
  - Message
- Submit button

Based on `ui/Figma/LandingPage/Contact.png` design.

## Current Status

✅ HTML structure complete
✅ CSS styling complete
✅ JavaScript animations complete
✅ Responsive design complete
✅ Contact form complete
⏳ Waiting for image mapping instructions

## To Run

```bash
start_landing.bat
```

or open `landing.html` in browser.
