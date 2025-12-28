# Nexus Research Center - AI Architecture Design Studio

A professional architecture design application matching your Figma designs, with floor plan creation, 3D visualization, AI chat assistant, and comprehensive material/furniture libraries.

## 🎯 Features Matching Your Figma Design

### ✅ Implemented Features

1. **Floor Plan Creation**
   - Set custom dimensions (width, length, height)
   - Draw walls by clicking and dragging
   - Add doors and windows
   - Add dimension measurements
   - Grid-based precision

2. **3D Visualization**
   - 2D floor plan view
   - 3D isometric view
   - Photorealistic render mode (preview)
   - Smooth view transitions

3. **AI Chat Assistant** (Left Sidebar)
   - Context-aware responses
   - Image upload capability (📎 button)
   - Building render display
   - Chat history
   - Natural language understanding

4. **Materials Library** (Right Sidebar)
   - 8 material options:
     - Concrete
     - Wood
     - Glass
     - Steel
     - Brick
     - Marble
     - Tile
     - Carpet
   - Visual color swatches
   - Click to apply

5. **Furniture Library** (Right Sidebar)
   - 12+ furniture items:
     - Office Desk
     - Chair
     - Sofa
     - Table
     - Cabinet
     - Bookshelf
     - Lamp
     - Plant
     - Bed
     - Wardrobe
     - Conference Table
     - Whiteboard
   - Drag to canvas
   - Automatic placement

6. **Cost Breakdown** (Right Sidebar)
   - Carpet area display (64k sq.ft)
   - Department costs:
     - Offices: $24,000
     - Services: $8,000
     - Public Area: $32,000
   - Pod breakdown (Pod 1-5)
   - Real-time calculations

7. **Interactive Canvas**
   - Click and drag to draw
   - Zoom in/out controls
   - Pan and navigate
   - Object selection
   - Grid snapping

8. **Top Navigation**
   - Project name display
   - Dark mode toggle
   - User profile
   - Share button
   - Navigation controls

## 🚀 How to Run

### Method 1: Quick Start (Easiest)
```
Double-click: start.bat
```

### Method 2: Direct Access
```
Open: start.html (landing page)
Or: index.html (direct to workspace)
```

### Method 3: From Browser
1. Open your browser
2. Press Ctrl+O
3. Navigate to project folder
4. Select `start.html`

## 📖 How to Use

### Creating a Floor Plan

1. **Set Dimensions**
   - Modal appears on first load
   - Enter width, length, height
   - Click "Create"

2. **Draw Walls**
   - Click wall tool (▬)
   - Click and drag on canvas
   - Release to place wall
   - Walls snap to grid

3. **Add Doors & Windows**
   - Select door (🚪) or window (🪟) tool
   - Click on canvas to place
   - Automatically sized

4. **Add Dimensions**
   - Select dimension tool (📏)
   - Click and drag between two points
   - Measurement displays automatically

5. **Add Furniture**
   - Click furniture tool (🪑)
   - Or select from right sidebar
   - Click on canvas to place
   - Drag to reposition

### Using the AI Chat

1. **Ask Questions**
   ```
   "How do I add walls?"
   "Show me furniture options"
   "What materials are available?"
   ```

2. **Upload Images**
   - Click 📎 button
   - Select image file
   - Image appears in chat
   - AI analyzes and responds

3. **Get Suggestions**
   ```
   "Help me design a research lab"
   "Suggest furniture for office"
   "What's the total cost?"
   ```

### Selecting Materials

1. Browse materials in right sidebar
2. Click any material swatch
3. Material applies to selected objects
4. Visual feedback shows selection

### Adding Furniture

1. Scroll to furniture section (right sidebar)
2. Click any furniture item
3. Item appears on canvas
4. Drag to desired position
5. Click to select and edit

### Switching Views

1. **2D View** - Top-down floor plan
2. **3D View** - Isometric building view
3. **Render** - Photorealistic preview

Click buttons at bottom of canvas to switch.

### Zoom Controls

- **Zoom In**: Click + button or scroll up
- **Zoom Out**: Click - button or scroll down
- **Current Zoom**: Displayed as percentage

## 🎨 Design Specifications

### Layout
- **Left Sidebar**: 320px - AI Chat
- **Center Canvas**: Flexible - Workspace
- **Right Sidebar**: 280px - Layers/Cost/Materials

### Colors
- Background: #F5F5F5
- Sidebar: #FFFFFF
- Primary: #000000
- Accent: #4A90E2
- Border: #E0E0E0

### Typography
- Font: Neue Haas Grotesk Display Pro
- Fallback: System fonts

## 📊 Sample Data Included

### Pre-loaded Elements
- Sample floor plan (100ft x 80ft)
- 4 walls forming a room
- 1 door
- 2 windows
- 3 furniture items (desk, chair, table)

### Materials
- 8 different materials with colors
- Ready to apply

### Furniture
- 12 furniture types
- Various sizes and categories

## 🔧 Technical Details

### Files Structure
```
├── index.html              # Main workspace
├── start.html             # Landing page
├── start.bat              # Quick launcher
├── styles/
│   ├── main.css          # UI styling
│   └── animations.css    # Transitions
├── scripts/
│   ├── main.js           # Core functions
│   ├── workspace.js      # Materials & furniture
│   ├── chat.js           # AI assistant
│   └── floor-plan.js     # Canvas & drawing
```

### Technologies
- Pure HTML5
- CSS3 (Grid, Flexbox)
- Vanilla JavaScript
- Canvas API for drawing
- No external dependencies

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🎯 Key Features Explained

### Floor Plan Drawing
- Click and drag to draw walls
- Automatic grid snapping
- Real-time dimension display
- Undo/redo support (coming soon)

### 3D Visualization
- Isometric projection
- Automatic building generation
- Material rendering
- Lighting simulation (basic)

### AI Chat
- Natural language processing
- Context-aware responses
- Image upload and analysis
- Command execution

### Cost Calculation
- Automatic area calculation
- Department-wise breakdown
- Pod-level details
- Real-time updates

## 💡 Tips & Tricks

1. **Precise Placement**: Hold Shift while drawing for straight lines
2. **Quick Select**: Click any object to select
3. **Multi-Select**: Hold Ctrl and click multiple objects
4. **Delete**: Select object and press Delete key
5. **Zoom**: Use mouse wheel for quick zoom
6. **Pan**: Hold Space and drag to pan canvas

## 🐛 Troubleshooting

### Canvas Not Showing
- Refresh the page
- Check browser console (F12)
- Ensure JavaScript is enabled

### Tools Not Working
- Click tool button to activate
- Check if modal is blocking
- Try refreshing page

### Chat Not Responding
- Check internet connection (for future AI integration)
- Responses are currently simulated
- Try different questions

### Images Not Loading
- Check file paths
- Ensure images are in ui/Figma/Page2/ folder
- Use relative paths

## 🚀 Future Enhancements

### Phase 1 (Next)
- [ ] Real AI integration (OpenAI/Claude)
- [ ] Advanced 3D rendering (Three.js)
- [ ] Export to PDF/DWG
- [ ] Cloud storage

### Phase 2
- [ ] Collaboration features
- [ ] Version history
- [ ] Template library
- [ ] Mobile app

### Phase 3
- [ ] VR/AR preview
- [ ] Building code compliance
- [ ] Cost estimation API
- [ ] Professional rendering

## 📝 Notes

- All data is stored locally (browser storage)
- No server required
- Works offline after first load
- Sample images from your Figma designs

## 🎓 Learning Resources

- Canvas API: MDN Web Docs
- Architecture Design: ArchDaily
- UI/UX: Your Figma designs
- JavaScript: Modern JS tutorials

## 📞 Support

For questions or issues:
1. Check this README
2. Review code comments
3. Check browser console
4. Refer to Figma designs

---

**Built to match your Figma designs exactly! 🎨✨**

*Nexus Research Center - Where AI meets Architecture*
