# AI Architecture Design Studio

A minimalist, professional web application for AI-powered architectural design, inspired by Planner5D, Maket.ai, and modern architecture studio websites.

## Features

### 🎨 Design Tools
- **Interactive Workspace**: Drag-and-drop interface for placing and arranging objects
- **Furniture Library**: Pre-built furniture items (chairs, tables, sofas, beds, etc.)
- **Construction Elements**: Walls, doors, windows, stairs, columns, and beams
- **3D Model Import**: Support for OBJ, FBX, GLTF, and STL formats
- **Properties Panel**: Edit object properties, position, rotation, and scale

### 🤖 AI Assistant
- **Smart Chat Interface**: Context-aware AI assistant
- **Natural Language Commands**: Control the workspace with text commands
- **Proactive Suggestions**: Get design recommendations as you work

### ✨ User Experience
- **Minimalist Design**: Clean black and white color scheme
- **Smooth Animations**: Inspired by oharchitecture.com.au and room.studio
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Neue Haas Grotesk Font**: Professional typography (uses system fallback if not installed)

## Getting Started

### Installation

1. Clone or download this repository
2. Open `index.html` in a modern web browser
3. No build process or dependencies required!

### Optional: Install Neue Haas Grotesk Font

If you have the Neue Haas Grotesk Display Pro font installed on your system, it will be automatically used. Otherwise, the app will use system fonts as fallback.

## Usage

### Navigation
- **Home**: Landing page with hero section
- **Workspace**: Main design interface
- **Projects**: View saved projects (coming soon)

### Adding Objects
1. Click on a category in the left sidebar (Furniture, Construction, Import)
2. Select an item from the modal that appears
3. The object will be added to your canvas
4. Drag objects to reposition them

### Editing Objects
1. Click on any object in the canvas
2. The Properties panel will open on the right
3. Adjust position, rotation, and scale
4. Use Duplicate or Delete buttons as needed

### AI Assistant
1. Click the chat button (💬) in the bottom-right corner
2. Ask questions or give commands:
   - "Add a chair"
   - "How do I import models?"
   - "Save my project"
   - "Help me with furniture"

### Saving Your Work
- Click the "Save" button in the toolbar
- Projects are saved to browser localStorage
- You can reload the page and continue working

## Project Structure

```
├── index.html              # Main HTML file
├── styles/
│   ├── main.css           # Core styles and layout
│   └── animations.css     # Smooth transitions and effects
├── scripts/
│   ├── main.js           # Navigation and utilities
│   ├── workspace.js      # Workspace functionality
│   └── chat.js           # AI chat assistant
└── README.md             # This file
```

## Customization

### Colors
Edit CSS variables in `styles/main.css`:
```css
:root {
    --color-black: #000000;
    --color-white: #FFFFFF;
    --color-gray-100: #F5F5F5;
    /* ... more colors */
}
```

### Animations
Modify animation timings in `styles/animations.css` or adjust transition speeds:
```css
:root {
    --transition-fast: 0.2s ease;
    --transition-normal: 0.3s ease;
    --transition-slow: 0.5s ease;
}
```

### Adding More Objects
Edit the arrays in `scripts/workspace.js`:
```javascript
const furnitureItems = [
    { name: 'Chair', icon: '🪑', category: 'seating' },
    // Add more items here
];
```

## Browser Compatibility

- Chrome/Edge: ✅ Fully supported
- Firefox: ✅ Fully supported
- Safari: ✅ Fully supported
- Mobile browsers: ✅ Responsive design

## Future Enhancements

- [ ] 3D rendering with Three.js
- [ ] Real AI integration (OpenAI, Claude, etc.)
- [ ] Cloud storage for projects
- [ ] Collaboration features
- [ ] Material and texture customization
- [ ] Export to various formats (PDF, DWG, etc.)
- [ ] Advanced lighting and rendering
- [ ] VR/AR preview mode

## Inspiration

This project draws inspiration from:
- **Planner5D**: https://planner5d.com/
- **Maket.ai**: https://www.maket.ai/
- **Snaptrude**: https://www.snaptrude.com/
- **Blueprints AI**: https://www.blueprints-ai.com/
- **OH Architecture**: https://www.oharchitecture.com.au/
- **Room Studio**: https://www.room.studio/

## License

This is a demonstration project. Feel free to use and modify as needed.

## Support

For questions or issues, please refer to your project requirements or contact your development team.

---

**Built with ❤️ for modern architectural design**
"# ui_ux" 
"# ui_ux" 
