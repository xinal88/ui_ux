# Development Guide

## 🛠️ Project Structure

```
ai-architecture-studio/
├── index.html              # Main application entry point
├── demo.html              # Demo/landing page
├── README.md              # Project documentation
├── QUICKSTART.md          # User quick start guide
├── FEATURES.md            # Feature showcase
├── DEVELOPMENT.md         # This file
│
├── styles/
│   ├── main.css          # Core styles and layout
│   └── animations.css    # Transitions and effects
│
├── scripts/
│   ├── main.js          # Navigation and utilities
│   ├── workspace.js     # Workspace functionality
│   └── chat.js          # AI chat assistant
│
└── ui/                   # Your original UI designs
    ├── Figma/
    └── references/
```

## 🎯 Architecture Overview

### Design Principles
1. **Vanilla JavaScript**: No frameworks for maximum compatibility
2. **Modular Code**: Separate concerns into different files
3. **Progressive Enhancement**: Works without JavaScript (basic HTML)
4. **Mobile-First**: Responsive design from the ground up

### Key Components

#### 1. Navigation System (`main.js`)
- Section-based navigation
- Smooth transitions between pages
- Active state management
- Scroll reveal animations

#### 2. Workspace (`workspace.js`)
- Canvas management
- Object creation and manipulation
- Drag-and-drop functionality
- Properties panel
- Tool panels (modals)

#### 3. Chat System (`chat.js`)
- Message handling
- AI response generation
- Command parsing
- Context awareness

## 🔧 Customization Guide

### Adding New Furniture Items

Edit `scripts/workspace.js`:

```javascript
const furnitureItems = [
    { name: 'Your Item', icon: '🎨', category: 'your-category' },
    // Add more items here
];
```

### Adding New Construction Elements

```javascript
const constructionItems = [
    { name: 'Your Element', icon: '🏗️', type: 'your-type' },
    // Add more elements here
];
```

### Customizing Colors

Edit `styles/main.css`:

```css
:root {
    --color-black: #000000;      /* Primary dark */
    --color-white: #FFFFFF;      /* Primary light */
    --color-gray-100: #F5F5F5;   /* Lightest gray */
    /* Modify as needed */
}
```

### Customizing Animations

Edit `styles/animations.css`:

```css
:root {
    --transition-fast: 0.2s ease;
    --transition-normal: 0.3s ease;
    --transition-slow: 0.5s ease;
}
```

### Adding AI Responses

Edit `scripts/chat.js`:

```javascript
function generateAIResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('your-keyword')) {
        return "Your custom response";
    }
    
    // Add more conditions
}
```

## 🚀 Enhancement Ideas

### Phase 1: Core Improvements
- [ ] Add undo/redo functionality
- [ ] Implement object snapping to grid
- [ ] Add keyboard shortcuts
- [ ] Improve mobile touch interactions
- [ ] Add object grouping
- [ ] Implement layers system

### Phase 2: 3D Integration
- [ ] Integrate Three.js for 3D rendering
- [ ] Add camera controls (orbit, pan, zoom)
- [ ] Implement real 3D model loading
- [ ] Add lighting system
- [ ] Implement material editor
- [ ] Add shadow rendering

### Phase 3: Advanced Features
- [ ] Real AI integration (OpenAI API)
- [ ] Cloud storage (Firebase/Supabase)
- [ ] User authentication
- [ ] Project sharing
- [ ] Collaboration features
- [ ] Export to various formats

### Phase 4: Professional Tools
- [ ] Measurement tools
- [ ] Dimension annotations
- [ ] Building code compliance
- [ ] Cost estimation
- [ ] Material quantities
- [ ] Rendering engine

## 📚 Adding Three.js for 3D

### Installation

Add to `index.html` before closing `</body>`:

```html
<script src="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/three@0.160.0/examples/js/controls/OrbitControls.js"></script>
```

### Basic Setup

Create `scripts/3d-renderer.js`:

```javascript
let scene, camera, renderer, controls;

function init3DView() {
    // Scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);
    
    // Camera
    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.set(5, 5, 5);
    
    // Renderer
    const canvas = document.getElementById('canvas');
    renderer = new THREE.WebGLRenderer({ 
        canvas: canvas,
        antialias: true 
    });
    renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
    
    // Controls
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    
    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    scene.add(directionalLight);
    
    // Grid
    const gridHelper = new THREE.GridHelper(20, 20);
    scene.add(gridHelper);
    
    animate();
}

function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}
```

## 🔌 API Integration

### OpenAI Integration

Create `scripts/ai-service.js`:

```javascript
const OPENAI_API_KEY = 'your-api-key';

async function getAIResponse(message) {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${OPENAI_API_KEY}`
        },
        body: JSON.stringify({
            model: 'gpt-4',
            messages: [
                {
                    role: 'system',
                    content: 'You are an AI assistant for architectural design.'
                },
                {
                    role: 'user',
                    content: message
                }
            ]
        })
    });
    
    const data = await response.json();
    return data.choices[0].message.content;
}
```

### Firebase Integration

Add to `index.html`:

```html
<script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js"></script>
```

Create `scripts/firebase-service.js`:

```javascript
const firebaseConfig = {
    apiKey: "your-api-key",
    authDomain: "your-app.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-app.appspot.com",
    messagingSenderId: "your-sender-id",
    appId: "your-app-id"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

async function saveProjectToCloud(projectData) {
    await db.collection('projects').add({
        ...projectData,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
}

async function loadProjectFromCloud(projectId) {
    const doc = await db.collection('projects').doc(projectId).get();
    return doc.data();
}
```

## 🧪 Testing

### Manual Testing Checklist

- [ ] Navigation between sections works
- [ ] Furniture items can be added
- [ ] Objects can be dragged
- [ ] Properties panel opens on click
- [ ] Chat widget opens/closes
- [ ] Search input works
- [ ] Save button stores data
- [ ] Responsive on mobile
- [ ] All animations smooth
- [ ] No console errors

### Browser Testing

Test on:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile Safari (iOS)
- Chrome Mobile (Android)

## 📝 Code Style Guide

### JavaScript
- Use `const` and `let`, avoid `var`
- Use arrow functions for callbacks
- Use template literals for strings
- Add comments for complex logic
- Use meaningful variable names

### CSS
- Use CSS variables for colors
- Mobile-first media queries
- BEM naming convention (optional)
- Group related properties
- Use shorthand when possible

### HTML
- Semantic HTML5 elements
- Proper heading hierarchy
- Alt text for images
- ARIA labels for accessibility
- Proper form labels

## 🐛 Debugging Tips

### Common Issues

**Objects not appearing:**
- Check console for errors
- Verify object creation code
- Check CSS display properties

**Drag not working:**
- Verify event listeners attached
- Check z-index conflicts
- Test mouse event propagation

**Chat not responding:**
- Check message handling function
- Verify DOM element IDs
- Test with console.log

### Debug Mode

Add to `scripts/main.js`:

```javascript
const DEBUG = true;

function debug(message, data) {
    if (DEBUG) {
        console.log(`[DEBUG] ${message}`, data);
    }
}
```

## 📦 Deployment

### GitHub Pages
1. Push code to GitHub repository
2. Go to Settings > Pages
3. Select branch and folder
4. Save and wait for deployment

### Netlify
1. Drag and drop folder to Netlify
2. Or connect GitHub repository
3. Configure build settings (none needed)
4. Deploy

### Vercel
1. Import GitHub repository
2. Configure project (auto-detected)
3. Deploy

## 🤝 Contributing

### Adding Features
1. Create feature branch
2. Implement feature
3. Test thoroughly
4. Update documentation
5. Submit pull request

### Reporting Issues
- Describe the problem
- Steps to reproduce
- Expected vs actual behavior
- Browser and OS information
- Screenshots if applicable

## 📄 License

This is a demonstration project for educational purposes.

---

**Happy coding! Build something amazing! 🚀**
