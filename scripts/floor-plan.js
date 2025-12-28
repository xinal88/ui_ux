// Floor Plan Creation and Management

let floorPlan = {
    width: 100,
    length: 80,
    height: 12,
    walls: [],
    doors: [],
    windows: [],
    furniture: [],
    dimensions: []
};

let currentTool = 'wall';
let isDrawing = false;
let startPoint = null;
let canvas, ctx;
let zoomLevel = 1;
let selectedFurniture = null;

// Toggle chat sidebar
function toggleChat() {
    const chatSidebar = document.getElementById('chatSidebar');
    chatSidebar.classList.toggle('open');
}

// Toggle panels
function togglePanel(panel) {
    console.log('Toggle panel:', panel);
    const leftPanel = document.getElementById('leftPanel');
    leftPanel.style.display = leftPanel.style.display === 'none' ? 'flex' : 'flex';
}

// Switch tabs
function switchTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Update tab content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(tabName + 'Tab').classList.add('active');
}

// Handle search
function handleSearch(event) {
    const searchTerm = event.target.value.toLowerCase();
    const items = document.querySelectorAll('.item-card');
    
    items.forEach(item => {
        const itemName = item.querySelector('.item-name').textContent.toLowerCase();
        if (itemName.includes(searchTerm)) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

// Drag and drop functionality
let draggedItem = null;

function dragStart(event) {
    draggedItem = event.target.closest('.item-card');
    const itemType = draggedItem.getAttribute('data-type');
    event.dataTransfer.setData('itemType', itemType);
    event.dataTransfer.effectAllowed = 'copy';
    
    // Visual feedback
    setTimeout(() => {
        draggedItem.style.opacity = '0.5';
    }, 0);
}

// Canvas drop zone
const viewport = document.getElementById('viewport');
if (viewport) {
    viewport.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
    });
    
    viewport.addEventListener('drop', (e) => {
        e.preventDefault();
        const itemType = e.dataTransfer.getData('itemType');
        const rect = viewport.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        addItemToCanvas(itemType, x, y);
        
        if (draggedItem) {
            draggedItem.style.opacity = '1';
            draggedItem = null;
        }
    });
    
    viewport.addEventListener('dragleave', () => {
        if (draggedItem) {
            draggedItem.style.opacity = '1';
        }
    });
}

// Add item to canvas
function addItemToCanvas(itemType, x, y) {
    console.log(`Adding ${itemType} at (${x}, ${y})`);
    
    // Add to floor plan based on type
    switch(itemType) {
        case 'sofa':
        case 'table':
        case 'chair':
        case 'desk':
        case 'bed':
        case 'cabinet':
            floorPlan.furniture.push({
                x, y,
                size: 40,
                name: itemType.charAt(0).toUpperCase() + itemType.slice(1),
                color: '#D2B48C',
                type: itemType
            });
            break;
        case 'tree':
        case 'bench':
        case 'fountain':
        case 'lamp':
            floorPlan.furniture.push({
                x, y,
                size: 35,
                name: itemType.charAt(0).toUpperCase() + itemType.slice(1),
                color: '#90EE90',
                type: itemType
            });
            break;
        case 'door':
            floorPlan.doors.push({ x, y });
            break;
        case 'window':
            floorPlan.windows.push({ x, y });
            break;
        default:
            console.log('Unknown item type:', itemType);
    }
    
    redrawCanvas();
}

// Handle OBJ import
function handleObjImport(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            console.log('OBJ file loaded:', file.name);
            alert(`Imported: ${file.name}\nThis feature will load 3D models in the future.`);
            // TODO: Implement actual 3D model loading
        };
        reader.readAsText(file);
    }
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
}

function toggleSettings() {
    console.log('Toggle settings');
}

function toggleFiles() {
    console.log('Toggle files');
}

// Switch view mode (2D/3D toggle)
function switchViewMode(mode) {
    document.querySelectorAll('.view-toggle-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    if (mode === '3d') {
        render3DView();
    } else {
        redrawCanvas();
    }
}

// Furniture actions
function furnitureAction(action) {
    if (!selectedFurniture) return;
    
    switch(action) {
        case 'delete':
            const index = floorPlan.furniture.indexOf(selectedFurniture);
            if (index > -1) {
                floorPlan.furniture.splice(index, 1);
            }
            hideFurnitureActions();
            redrawCanvas();
            break;
        case 'rotate':
            selectedFurniture.rotation = (selectedFurniture.rotation || 0) + 45;
            redrawCanvas();
            break;
        case 'copy':
            const copy = {...selectedFurniture, x: selectedFurniture.x + 50, y: selectedFurniture.y + 50};
            floorPlan.furniture.push(copy);
            redrawCanvas();
            break;
        case 'material':
        case 'texture':
        case 'paint':
            const color = prompt('Enter color (hex or name):');
            if (color) {
                selectedFurniture.color = color;
                redrawCanvas();
            }
            break;
        case 'favorite':
            selectedFurniture.favorite = !selectedFurniture.favorite;
            alert(selectedFurniture.favorite ? 'Added to favorites' : 'Removed from favorites');
            break;
        case 'view':
            alert(`Viewing ${selectedFurniture.name}\nSize: ${selectedFurniture.size}\nPosition: (${Math.round(selectedFurniture.x)}, ${Math.round(selectedFurniture.y)})`);
            break;
    }
}

function showFurnitureActions(furniture, x, y) {
    selectedFurniture = furniture;
    const actionsMenu = document.getElementById('furnitureActions');
    actionsMenu.style.left = x + 'px';
    actionsMenu.style.top = y + 'px';
    actionsMenu.classList.add('active');
}

function hideFurnitureActions() {
    selectedFurniture = null;
    document.getElementById('furnitureActions').classList.remove('active');
}

// Initialize canvas
function initCanvas() {
    canvas = document.getElementById('mainCanvas');
    if (!canvas) return;
    
    ctx = canvas.getContext('2d');
    resizeCanvas();
    drawGrid();
    
    // Show dimension modal on first load
    setTimeout(() => {
        document.getElementById('dimensionModal').classList.add('active');
    }, 500);
    
    // Add event listeners
    canvas.addEventListener('mousedown', handleMouseDown);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseup', handleMouseUp);
    canvas.addEventListener('wheel', handleWheel);
}

function resizeCanvas() {
    const viewport = document.getElementById('viewport');
    canvas.width = viewport.clientWidth;
    canvas.height = viewport.clientHeight;
    redrawCanvas();
}

function drawGrid() {
    if (!ctx) return;
    
    const gridSize = 20 * zoomLevel;
    ctx.strokeStyle = '#E0E0E0';
    ctx.lineWidth = 0.5;
    
    // Vertical lines
    for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
    
    // Horizontal lines
    for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }
}

function redrawCanvas() {
    if (!ctx) return;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw grid
    drawGrid();
    
    // Draw floor plan boundary
    drawFloorBoundary();
    
    // Draw walls
    floorPlan.walls.forEach(wall => drawWall(wall));
    
    // Draw doors
    floorPlan.doors.forEach(door => drawDoor(door));
    
    // Draw windows
    floorPlan.windows.forEach(window => drawWindow(window));
    
    // Draw furniture
    floorPlan.furniture.forEach(item => drawFurniture(item));
    
    // Draw dimensions
    floorPlan.dimensions.forEach(dim => drawDimension(dim));
}

function drawFloorBoundary() {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const scale = 5 * zoomLevel;
    
    const width = floorPlan.width * scale;
    const length = floorPlan.length * scale;
    
    const x = centerX - width / 2;
    const y = centerY - length / 2;
    
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 3;
    ctx.strokeRect(x, y, width, length);
    
    // Draw dimensions on boundary
    ctx.fillStyle = '#666666';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    
    // Width dimension
    ctx.fillText(`${floorPlan.width} ft`, centerX, y - 10);
    
    // Length dimension
    ctx.save();
    ctx.translate(x - 20, centerY);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(`${floorPlan.length} ft`, 0, 0);
    ctx.restore();
}

function drawWall(wall) {
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 8 * zoomLevel;
    ctx.beginPath();
    ctx.moveTo(wall.x1, wall.y1);
    ctx.lineTo(wall.x2, wall.y2);
    ctx.stroke();
}

function drawDoor(door) {
    const width = 40 * zoomLevel;
    const height = 8 * zoomLevel;
    
    ctx.fillStyle = '#8B4513';
    ctx.fillRect(door.x - width/2, door.y - height/2, width, height);
    
    // Door arc
    ctx.strokeStyle = '#8B4513';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(door.x, door.y, width/2, 0, Math.PI/2);
    ctx.stroke();
}

function drawWindow(window) {
    const width = 40 * zoomLevel;
    const height = 6 * zoomLevel;
    
    ctx.fillStyle = '#87CEEB';
    ctx.fillRect(window.x - width/2, window.y - height/2, width, height);
    
    // Window frame
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.strokeRect(window.x - width/2, window.y - height/2, width, height);
    
    // Window divider
    ctx.beginPath();
    ctx.moveTo(window.x, window.y - height/2);
    ctx.lineTo(window.x, window.y + height/2);
    ctx.stroke();
}

function drawFurniture(item) {
    const size = item.size * zoomLevel;
    
    ctx.save();
    ctx.translate(item.x, item.y);
    
    if (item.rotation) {
        ctx.rotate(item.rotation * Math.PI / 180);
    }
    
    // Draw furniture with selection highlight
    if (item === selectedFurniture) {
        ctx.strokeStyle = '#4A90E2';
        ctx.lineWidth = 4;
        ctx.strokeRect(-size/2 - 8, -size/2 - 8, size + 16, size + 16);
    }
    
    ctx.fillStyle = item.color || '#D2B48C';
    ctx.fillRect(-size/2, -size/2, size, size);
    
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1;
    ctx.strokeRect(-size/2, -size/2, size, size);
    
    ctx.restore();
    
    // Label
    ctx.fillStyle = '#000000';
    ctx.font = '10px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(item.name, item.x, item.y + size/2 + 15);
}

function drawDimension(dim) {
    ctx.strokeStyle = '#FF0000';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    
    ctx.beginPath();
    ctx.moveTo(dim.x1, dim.y1);
    ctx.lineTo(dim.x2, dim.y2);
    ctx.stroke();
    
    ctx.setLineDash([]);
    
    // Calculate distance
    const dx = dim.x2 - dim.x1;
    const dy = dim.y2 - dim.y1;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const feet = (distance / (5 * zoomLevel)).toFixed(1);
    
    // Draw measurement text
    const midX = (dim.x1 + dim.x2) / 2;
    const midY = (dim.y1 + dim.y2) / 2;
    
    ctx.fillStyle = '#FF0000';
    ctx.font = 'bold 12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(`${feet} ft`, midX, midY - 5);
}

// Mouse event handlers
function handleMouseDown(e) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Check if clicking on furniture
    const clickedFurniture = floorPlan.furniture.find(item => {
        const size = item.size * zoomLevel;
        return x >= item.x - size/2 && x <= item.x + size/2 &&
               y >= item.y - size/2 && y <= item.y + size/2;
    });
    
    if (clickedFurniture) {
        showFurnitureActions(clickedFurniture, e.clientX, e.clientY);
        redrawCanvas();
        return;
    } else {
        hideFurnitureActions();
    }
    
    isDrawing = true;
    startPoint = { x, y };
}

function handleMouseMove(e) {
    if (!isDrawing || !startPoint) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Redraw canvas with preview
    redrawCanvas();
    
    // Draw preview based on current tool
    ctx.strokeStyle = '#4A90E2';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(startPoint.x, startPoint.y);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.setLineDash([]);
}

function handleMouseUp(e) {
    if (!isDrawing || !startPoint) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Add element based on current tool
    switch(currentTool) {
        case 'wall':
            floorPlan.walls.push({
                x1: startPoint.x,
                y1: startPoint.y,
                x2: x,
                y2: y
            });
            break;
        case 'door':
            floorPlan.doors.push({ x, y });
            break;
        case 'window':
            floorPlan.windows.push({ x, y });
            break;
        case 'dimension':
            floorPlan.dimensions.push({
                x1: startPoint.x,
                y1: startPoint.y,
                x2: x,
                y2: y
            });
            break;
        case 'furniture':
            showFurnitureMenu(x, y);
            break;
    }
    
    isDrawing = false;
    startPoint = null;
    redrawCanvas();
}

function handleWheel(e) {
    e.preventDefault();
    
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    zoomLevel = Math.max(0.5, Math.min(2, zoomLevel + delta));
    
    document.getElementById('zoomLevel').textContent = Math.round(zoomLevel * 100) + '%';
    redrawCanvas();
}

// Tool selection
function setTool(tool) {
    currentTool = tool;
    
    // Update button states
    document.querySelectorAll('.tool-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.closest('.tool-btn').classList.add('active');
}

// View switching
let currentView = '2d';

function switchView(view) {
    currentView = view;
    
    // Update button states
    document.querySelectorAll('.view-mode-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    if (view === '3d') {
        render3DView();
    } else if (view === 'render') {
        renderPhotoRealistic();
    } else {
        redrawCanvas();
    }
}

function render3DView() {
    // Simulate 3D view
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#E8F4F8';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw isometric building
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    // Base
    ctx.fillStyle = '#CCCCCC';
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(centerX + 200, centerY - 100);
    ctx.lineTo(centerX + 200, centerY - 200);
    ctx.lineTo(centerX, centerY - 100);
    ctx.closePath();
    ctx.fill();
    
    // Front face
    ctx.fillStyle = '#AAAAAA';
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(centerX, centerY - 100);
    ctx.lineTo(centerX - 200, centerY - 200);
    ctx.lineTo(centerX - 200, centerY - 100);
    ctx.closePath();
    ctx.fill();
    
    // Top face
    ctx.fillStyle = '#DDDDDD';
    ctx.beginPath();
    ctx.moveTo(centerX, centerY - 100);
    ctx.lineTo(centerX + 200, centerY - 200);
    ctx.lineTo(centerX, centerY - 300);
    ctx.lineTo(centerX - 200, centerY - 200);
    ctx.closePath();
    ctx.fill();
    
    ctx.fillStyle = '#000000';
    ctx.font = '16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('3D View - Nexus Research Center', centerX, 50);
}

function renderPhotoRealistic() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Gradient sky
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#87CEEB');
    gradient.addColorStop(1, '#E0F6FF');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#000000';
    ctx.font = '16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Photorealistic Render - Coming Soon', canvas.width/2, canvas.height/2);
}

// Zoom controls
function zoomIn() {
    zoomLevel = Math.min(2, zoomLevel + 0.1);
    document.getElementById('zoomLevel').textContent = Math.round(zoomLevel * 100) + '%';
    redrawCanvas();
}

function zoomOut() {
    zoomLevel = Math.max(0.5, zoomLevel - 0.1);
    document.getElementById('zoomLevel').textContent = Math.round(zoomLevel * 100) + '%';
    redrawCanvas();
}

// Floor dimension modal
function closeDimensionModal() {
    document.getElementById('dimensionModal').classList.remove('active');
}

function createFloorPlan() {
    floorPlan.width = parseInt(document.getElementById('floorWidth').value);
    floorPlan.length = parseInt(document.getElementById('floorLength').value);
    floorPlan.height = parseInt(document.getElementById('floorHeight').value);
    
    closeDimensionModal();
    redrawCanvas();
    
    // Add sample elements
    addSampleElements();
}

function addSampleElements() {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    // Add sample walls
    floorPlan.walls.push(
        { x1: centerX - 200, y1: centerY - 150, x2: centerX + 200, y2: centerY - 150 },
        { x1: centerX + 200, y1: centerY - 150, x2: centerX + 200, y2: centerY + 150 },
        { x1: centerX + 200, y1: centerY + 150, x2: centerX - 200, y2: centerY + 150 },
        { x1: centerX - 200, y1: centerY + 150, x2: centerX - 200, y2: centerY - 150 }
    );
    
    // Add sample door
    floorPlan.doors.push({ x: centerX, y: centerY - 150 });
    
    // Add sample windows
    floorPlan.windows.push(
        { x: centerX + 200, y: centerY - 50 },
        { x: centerX + 200, y: centerY + 50 }
    );
    
    // Add sample furniture
    floorPlan.furniture.push(
        { x: centerX - 100, y: centerY - 50, size: 40, name: 'Desk', color: '#8B4513' },
        { x: centerX - 100, y: centerY + 50, size: 30, name: 'Chair', color: '#4A4A4A' },
        { x: centerX + 100, y: centerY, size: 60, name: 'Table', color: '#D2691E' }
    );
    
    redrawCanvas();
}

function showFurnitureMenu(x, y) {
    const furniture = prompt('Enter furniture type (desk, chair, table, sofa):');
    if (furniture) {
        floorPlan.furniture.push({
            x, y,
            size: 40,
            name: furniture.charAt(0).toUpperCase() + furniture.slice(1),
            color: '#D2B48C'
        });
        redrawCanvas();
    }
}

// Initialize on load
window.addEventListener('load', initCanvas);
window.addEventListener('resize', resizeCanvas);
