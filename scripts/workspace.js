// Workspace functionality

let selectedObjects = [];
let canvasObjects = [];

// Sample Materials
const materials = [
    { name: 'Concrete', color: '#808080', texture: 'concrete' },
    { name: 'Wood', color: '#8B4513', texture: 'wood' },
    { name: 'Glass', color: '#87CEEB', texture: 'glass' },
    { name: 'Steel', color: '#C0C0C0', texture: 'steel' },
    { name: 'Brick', color: '#B22222', texture: 'brick' },
    { name: 'Marble', color: '#F5F5DC', texture: 'marble' },
    { name: 'Tile', color: '#FFFFFF', texture: 'tile' },
    { name: 'Carpet', color: '#8B7355', texture: 'carpet' }
];

// Sample Furniture
const furnitureLibrary = [
    { name: 'Office Desk', icon: '🖥️', size: 60, category: 'office' },
    { name: 'Chair', icon: '🪑', size: 30, category: 'seating' },
    { name: 'Sofa', icon: '🛋️', size: 80, category: 'seating' },
    { name: 'Table', icon: '🪑', size: 50, category: 'tables' },
    { name: 'Cabinet', icon: '🗄️', size: 40, category: 'storage' },
    { name: 'Bookshelf', icon: '📚', size: 50, category: 'storage' },
    { name: 'Lamp', icon: '💡', size: 20, category: 'lighting' },
    { name: 'Plant', icon: '🪴', size: 25, category: 'decor' },
    { name: 'Bed', icon: '🛏️', size: 70, category: 'bedroom' },
    { name: 'Wardrobe', icon: '👔', size: 60, category: 'storage' },
    { name: 'Conference Table', icon: '🪑', size: 100, category: 'office' },
    { name: 'Whiteboard', icon: '📋', size: 50, category: 'office' }
];

// Tool Panel Management
function showToolPanel(category) {
    const panel = document.getElementById('toolPanel');
    const panelTitle = document.getElementById('panelTitle');
    const panelContent = document.getElementById('toolPanelContent');
    
    // Update active category button
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.closest('.category-btn').classList.add('active');
    
    // Set panel title
    panelTitle.textContent = category.charAt(0).toUpperCase() + category.slice(1);
    
    // Load content based on category
    let content = '';
    
    switch(category) {
        case 'furniture':
            content = generateFurnitureContent();
            break;
        case 'construction':
            content = generateConstructionContent();
            break;
        case 'import':
            content = generateImportContent();
            break;
    }
    
    panelContent.innerHTML = content;
    panel.classList.add('active');
}

function closeToolPanel() {
    const panel = document.getElementById('toolPanel');
    panel.classList.remove('active');
}

// Generate content for different categories
function generateFurnitureContent() {
    const furnitureItems = [
        { name: 'Chair', icon: '🪑', category: 'seating' },
        { name: 'Table', icon: '🪑', category: 'tables' },
        { name: 'Sofa', icon: '🛋️', category: 'seating' },
        { name: 'Bed', icon: '🛏️', category: 'bedroom' },
        { name: 'Desk', icon: '🖥️', category: 'office' },
        { name: 'Cabinet', icon: '🗄️', category: 'storage' },
        { name: 'Lamp', icon: '💡', category: 'lighting' },
        { name: 'Plant', icon: '🪴', category: 'decor' }
    ];
    
    return `
        <div class="item-grid">
            ${furnitureItems.map(item => `
                <div class="item-card hover-lift" onclick="addObjectToCanvas('${item.name}', '${item.icon}')">
                    <div class="item-icon">${item.icon}</div>
                    <div class="item-name">${item.name}</div>
                </div>
            `).join('')}
        </div>
        <style>
            .item-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
                gap: 1rem;
            }
            .item-card {
                padding: 1.5rem;
                border: 1px solid var(--color-gray-200);
                border-radius: 8px;
                text-align: center;
                cursor: pointer;
                transition: all 0.3s ease;
            }
            .item-card:hover {
                border-color: var(--color-black);
                background-color: var(--color-gray-100);
            }
            .item-icon {
                font-size: 3rem;
                margin-bottom: 0.5rem;
            }
            .item-name {
                font-size: 0.9rem;
                font-weight: 500;
            }
        </style>
    `;
}

function generateConstructionContent() {
    const constructionItems = [
        { name: 'Wall', icon: '🧱', type: 'structure' },
        { name: 'Door', icon: '🚪', type: 'opening' },
        { name: 'Window', icon: '🪟', type: 'opening' },
        { name: 'Stairs', icon: '🪜', type: 'circulation' },
        { name: 'Column', icon: '⬜', type: 'structure' },
        { name: 'Beam', icon: '▬', type: 'structure' }
    ];
    
    return `
        <div class="item-grid">
            ${constructionItems.map(item => `
                <div class="item-card hover-lift" onclick="addObjectToCanvas('${item.name}', '${item.icon}')">
                    <div class="item-icon">${item.icon}</div>
                    <div class="item-name">${item.name}</div>
                </div>
            `).join('')}
        </div>
    `;
}

function generateImportContent() {
    return `
        <div class="import-container">
            <div class="import-section">
                <h3>Import 3D Model</h3>
                <div class="file-upload-area" onclick="document.getElementById('fileInput').click()">
                    <div class="upload-icon">📁</div>
                    <p>Click to upload or drag and drop</p>
                    <p class="upload-hint">Supports: OBJ, FBX, GLTF, STL</p>
                </div>
                <input type="file" id="fileInput" style="display: none;" accept=".obj,.fbx,.gltf,.glb,.stl" onchange="handleFileUpload(event)">
            </div>
            
            <div class="import-section">
                <h3>Import from URL</h3>
                <input type="text" class="url-input" placeholder="Enter model URL..." id="modelUrl">
                <button class="btn-primary" onclick="importFromUrl()">Import</button>
            </div>
        </div>
        <style>
            .import-container {
                display: flex;
                flex-direction: column;
                gap: 2rem;
            }
            .import-section h3 {
                margin-bottom: 1rem;
                font-size: 1.1rem;
            }
            .file-upload-area {
                border: 2px dashed var(--color-gray-300);
                border-radius: 8px;
                padding: 3rem;
                text-align: center;
                cursor: pointer;
                transition: all 0.3s ease;
            }
            .file-upload-area:hover {
                border-color: var(--color-black);
                background-color: var(--color-gray-100);
            }
            .upload-icon {
                font-size: 3rem;
                margin-bottom: 1rem;
            }
            .upload-hint {
                font-size: 0.85rem;
                color: var(--color-gray-500);
                margin-top: 0.5rem;
            }
            .url-input {
                width: 100%;
                padding: 0.75rem;
                border: 1px solid var(--color-gray-300);
                border-radius: 4px;
                margin-bottom: 1rem;
                font-family: var(--font-primary);
            }
        </style>
    `;
}

// Add object to canvas
function addObjectToCanvas(name, icon) {
    const canvas = document.getElementById('canvas');
    const placeholder = canvas.querySelector('.canvas-placeholder');
    
    // Remove placeholder if it exists
    if (placeholder) {
        placeholder.remove();
    }
    
    // Create object element
    const object = document.createElement('div');
    object.className = 'canvas-object';
    object.innerHTML = `
        <div class="object-icon">${icon}</div>
        <div class="object-label">${name}</div>
    `;
    
    // Random position
    const x = Math.random() * (canvas.offsetWidth - 100);
    const y = Math.random() * (canvas.offsetHeight - 100);
    
    object.style.cssText = `
        position: absolute;
        left: ${x}px;
        top: ${y}px;
        padding: 1rem;
        background: white;
        border: 2px solid var(--color-gray-300);
        border-radius: 8px;
        cursor: move;
        user-select: none;
        transition: all 0.2s ease;
    `;
    
    // Add to canvas
    canvas.appendChild(object);
    
    // Make draggable
    makeDraggable(object);
    
    // Add click handler
    object.addEventListener('click', (e) => {
        e.stopPropagation();
        selectObject(object, name);
    });
    
    // Store object data
    canvasObjects.push({
        element: object,
        name: name,
        icon: icon,
        x: x,
        y: y
    });
    
    // Close tool panel
    closeToolPanel();
    
    // Show success message
    showNotification(`${name} added to workspace`);
}

// Make object draggable
function makeDraggable(element) {
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    
    element.onmousedown = dragMouseDown;
    
    function dragMouseDown(e) {
        e.preventDefault();
        pos3 = e.clientX;
        pos4 = e.clientY;
        document.onmouseup = closeDragElement;
        document.onmousemove = elementDrag;
        element.style.zIndex = 1000;
    }
    
    function elementDrag(e) {
        e.preventDefault();
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;
        element.style.top = (element.offsetTop - pos2) + "px";
        element.style.left = (element.offsetLeft - pos1) + "px";
    }
    
    function closeDragElement() {
        document.onmouseup = null;
        document.onmousemove = null;
        element.style.zIndex = 1;
    }
}

// Select object
function selectObject(element, name) {
    // Deselect all
    document.querySelectorAll('.canvas-object').forEach(obj => {
        obj.style.borderColor = 'var(--color-gray-300)';
    });
    
    // Select this one
    element.style.borderColor = 'var(--color-black)';
    element.style.borderWidth = '3px';
    
    // Show properties
    showObjectProperties(name);
}

// Show object properties
function showObjectProperties(name) {
    const panel = document.getElementById('propertiesPanel');
    const content = document.getElementById('panelContent');
    
    content.innerHTML = `
        <div class="property-group">
            <h4>Object: ${name}</h4>
            
            <div class="property-item">
                <label>Position X</label>
                <input type="number" class="property-input" value="0">
            </div>
            
            <div class="property-item">
                <label>Position Y</label>
                <input type="number" class="property-input" value="0">
            </div>
            
            <div class="property-item">
                <label>Rotation</label>
                <input type="range" class="property-slider" min="0" max="360" value="0">
            </div>
            
            <div class="property-item">
                <label>Scale</label>
                <input type="range" class="property-slider" min="0.5" max="2" step="0.1" value="1">
            </div>
            
            <div class="property-actions">
                <button class="btn-secondary" onclick="duplicateObject()">Duplicate</button>
                <button class="btn-secondary" style="background: #ff4444; color: white; border: none;" onclick="deleteObject()">Delete</button>
            </div>
        </div>
        
        <style>
            .property-group {
                display: flex;
                flex-direction: column;
                gap: 1rem;
            }
            .property-group h4 {
                font-size: 1rem;
                margin-bottom: 0.5rem;
            }
            .property-item {
                display: flex;
                flex-direction: column;
                gap: 0.5rem;
            }
            .property-item label {
                font-size: 0.9rem;
                font-weight: 500;
                color: var(--color-gray-600);
            }
            .property-input,
            .property-slider {
                padding: 0.5rem;
                border: 1px solid var(--color-gray-300);
                border-radius: 4px;
                font-family: var(--font-primary);
            }
            .property-slider {
                padding: 0;
            }
            .property-actions {
                display: flex;
                gap: 0.5rem;
                margin-top: 1rem;
            }
            .property-actions button {
                flex: 1;
            }
        </style>
    `;
    
    panel.classList.add('active');
}

function closePropertiesPanel() {
    const panel = document.getElementById('propertiesPanel');
    panel.classList.remove('active');
}

// Toggle view mode
function toggleView() {
    viewMode = viewMode === '2D' ? '3D' : '2D';
    showNotification(`Switched to ${viewMode} view`);
}

// Save project
function saveProject() {
    const projectData = {
        objects: canvasObjects,
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('aiStudioProject', JSON.stringify(projectData));
    showNotification('Project saved successfully!');
}

// File upload handler
function handleFileUpload(event) {
    const file = event.target.files[0];
    if (file) {
        showNotification(`Importing ${file.name}...`);
        // Simulate import
        setTimeout(() => {
            showNotification(`${file.name} imported successfully!`);
            closeToolPanel();
        }, 1500);
    }
}

// Import from URL
function importFromUrl() {
    const url = document.getElementById('modelUrl').value;
    if (url) {
        showNotification('Importing model from URL...');
        setTimeout(() => {
            showNotification('Model imported successfully!');
            closeToolPanel();
        }, 1500);
    }
}

// Search functionality
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', window.appUtils.debounce((e) => {
            const query = e.target.value.toLowerCase();
            if (query) {
                console.log('Searching for:', query);
                // Implement search logic here
            }
        }, 300));
    }
});

// Notification system
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        left: 50%;
        transform: translateX(-50%);
        background: var(--color-black);
        color: var(--color-white);
        padding: 1rem 2rem;
        border-radius: 8px;
        z-index: 3000;
        animation: fadeInUp 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'fadeIn 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Duplicate object
function duplicateObject() {
    showNotification('Object duplicated');
}

// Delete object
function deleteObject() {
    const selected = document.querySelector('.canvas-object[style*="border-color: var(--color-black)"]');
    if (selected) {
        selected.remove();
        closePropertiesPanel();
        showNotification('Object deleted');
    }
}


// Load materials into grid
function loadMaterials() {
    const grid = document.getElementById('materialsGrid');
    if (!grid) return;
    
    grid.innerHTML = materials.map(material => `
        <div class="material-item" onclick="selectMaterial('${material.name}')" style="background-color: ${material.color};">
            <div class="label">${material.name}</div>
        </div>
    `).join('');
}

// Load furniture into grid
function loadFurniture() {
    const grid = document.getElementById('furnitureGrid');
    if (!grid) return;
    
    grid.innerHTML = furnitureLibrary.map(item => `
        <div class="furniture-item" onclick="addFurnitureToCanvas('${item.name}', '${item.icon}', ${item.size})" title="${item.name}">
            <div style="display: flex; align-items: center; justify-content: center; height: 100%; font-size: 2rem;">
                ${item.icon}
            </div>
            <div class="label">${item.name}</div>
        </div>
    `).join('');
}

// Select material
function selectMaterial(materialName) {
    const material = materials.find(m => m.name === materialName);
    if (material) {
        showNotification(`Selected material: ${material.name}`);
        // Apply material to selected objects
        document.querySelectorAll('.canvas-object.selected').forEach(obj => {
            obj.style.backgroundColor = material.color;
        });
    }
}

// Add furniture to canvas
function addFurnitureToCanvas(name, icon, size) {
    if (!floorPlan) return;
    
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    // Add to floor plan
    floorPlan.furniture.push({
        x: centerX + (Math.random() - 0.5) * 100,
        y: centerY + (Math.random() - 0.5) * 100,
        size: size,
        name: name,
        color: '#D2B48C'
    });
    
    redrawCanvas();
    showNotification(`Added ${name} to workspace`);
}

// Notification system
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        left: 50%;
        transform: translateX(-50%);
        background: var(--color-primary);
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        z-index: 3000;
        animation: fadeInUp 0.3s ease;
        font-size: 0.9rem;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'fadeIn 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Initialize workspace
document.addEventListener('DOMContentLoaded', () => {
    loadMaterials();
    loadFurniture();
});
