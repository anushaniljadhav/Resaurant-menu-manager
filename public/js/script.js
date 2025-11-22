// Check if we should use API or localStorage
const USE_API = window.location.pathname !== '/menu.html' && window.location.pathname !== '/admin.html';
const API_BASE = '/api';

// Data models
let categories = [];
let menuItems = [];

// API Helper Functions (only used when USE_API is true)
async function apiGet(endpoint) {
    const response = await fetch(`${API_BASE}${endpoint}`);
    if (!response.ok) throw new Error('Network response was not ok');
    return await response.json();
}

async function apiPost(endpoint, data) {
    const response = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Network response was not ok');
    return await response.json();
}

async function apiPut(endpoint, data) {
    const response = await fetch(`${API_BASE}${endpoint}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Network response was not ok');
    return await response.json();
}

async function apiPatch(endpoint, data) {
    const response = await fetch(`${API_BASE}${endpoint}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Network response was not ok');
    return await response.json();
}

async function apiDelete(endpoint) {
    const response = await fetch(`${API_BASE}${endpoint}`, {
        method: 'DELETE'
    });
    if (!response.ok) throw new Error('Network response was not ok');
    return await response.json();
}

// Load/Save functions - works with both localStorage and API
async function loadCategories() {
    if (USE_API) {
        try {
            categories = await apiGet('/categories');
        } catch (error) {
            console.error('Error loading categories:', error);
            showAlert('Failed to load categories', 'error');
        }
    } else {
        categories = JSON.parse(localStorage.getItem('categories')) || [];
    }
    populateCategoryDropdowns();
}

async function loadMenuItems(onlyVisible = true) {
    if (USE_API) {
        try {
            const url = onlyVisible ? '/items?visible=true' : '/items?visible=false';
            const items = await apiGet(url);
            // Convert Laravel format to local format
            menuItems = items.map(item => ({
                id: item.id,
                name: item.name,
                price: parseFloat(item.price),
                description: item.description,
                categoryId: item.category_id,
                isSpecial: item.is_special,
                isVisible: item.is_visible,
                imageUrl: item.image_url
            }));
        } catch (error) {
            console.error('Error loading menu items:', error);
            showAlert('Failed to load menu items', 'error');
        }
    } else {
        menuItems = JSON.parse(localStorage.getItem('menuItems')) || [];
        if (onlyVisible) {
            menuItems = menuItems.filter(item => item.isVisible);
        }
    }
}

function saveCategories() {
    if (!USE_API) {
        localStorage.setItem('categories', JSON.stringify(categories));
    }
}

function saveMenuItems() {
    if (!USE_API) {
        localStorage.setItem('menuItems', JSON.stringify(menuItems));
    }
}

// Data models (keeping original structure for localStorage compatibility)
if (!USE_API) {
    categories = JSON.parse(localStorage.getItem('categories')) || [];
    menuItems = JSON.parse(localStorage.getItem('menuItems')) || [];
}

// DOM elements
const menuPage = document.getElementById('menu-page');
const adminPage = document.getElementById('admin-page');
const navLinks = document.querySelectorAll('.nav-link');
const categoryFilter = document.getElementById('category-filter');
const menuContainer = document.getElementById('menu-container');
const categoryForm = document.getElementById('category-form');
const itemForm = document.getElementById('item-form');
const categoriesTable = document.getElementById('categories-table').querySelector('tbody');
const itemsTable = document.getElementById('items-table').querySelector('tbody');
const successAlert = document.getElementById('success-alert');
const errorAlert = document.getElementById('error-alert');
const imageUploadTrigger = document.getElementById('image-upload-trigger');
const itemImageInput = document.getElementById('item-image');
const imagePreview = document.getElementById('image-preview');

// Sample food images (actual images from public/images folder)
const sampleImages = [
    "/images/garlicbread.jpg",
    "/images/Bruschetta.jpg",
    "/images/Spaghetti Carbonara.jpg",
    "/images/Grilled Salmon.jpg",
    "/images/tiramisu.jpg",
    "/images/chocolatecake.jpg",
    "/images/icedtea.jpg",
    "/images/Fresh Lemonade.jpg",
    "/images/butterchicken.jpg"
];

// Populate the image library (thumbnails) so user can click to select an image
function populateImageLibrary() {
    const lib = document.getElementById('image-library');
    if (!lib) return;
    lib.innerHTML = '';
    sampleImages.forEach(src => {
        const img = document.createElement('img');
        img.src = src;
        img.alt = src.split('/').pop();
        img.className = 'lib-thumb';
        img.title = 'Click to use this image';
        img.addEventListener('click', () => {
            imagePreview.src = src;
            imagePreview.style.display = 'block';
            // store selection visually
            lib.querySelectorAll('.lib-thumb').forEach(t => t.classList.remove('selected'));
            img.classList.add('selected');
        });
        lib.appendChild(img);
    });
}


// Navigation
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.getAttribute('data-page');
        
        // Update active nav link
        navLinks.forEach(nav => nav.classList.remove('active'));
        link.classList.add('active');
        
        // Show selected page
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.getElementById(`${page}-page`).classList.add('active');
        
        // Refresh data if needed
        if (page === 'menu') {
            renderMenu();
        } else if (page === 'admin') {
            renderAdminTables();
        }
    });
});

// Initialize
async function init() {
    // Load data
    await loadCategories();
    
    // If no data exists in localStorage, create sample data
    if (!USE_API && categories.length === 0) {
        categories = [
            { id: 1, name: 'Appetizers' },
            { id: 2, name: 'Main Courses' },
            { id: 3, name: 'Desserts' },
            { id: 4, name: 'Beverages' }
        ];
        saveCategories();
    }
    
    if (!USE_API && menuItems.length === 0) {
    menuItems = [
        { id: 1, name: 'Garlic Bread', price: 450, description: 'Freshly baked bread with garlic butter', categoryId: 1, isSpecial: false, isVisible: true, imageUrl: sampleImages[0] },
        { id: 2, name: 'Bruschetta', price: 620, description: 'Toasted bread topped with tomatoes and basil', categoryId: 1, isSpecial: true, isVisible: true, imageUrl: sampleImages[1] },
        { id: 3, name: 'Spaghetti Carbonara', price: 99, description: 'Classic pasta with bacon and creamy sauce', categoryId: 2, isSpecial: false, isVisible: true, imageUrl: sampleImages[2] },
        { id: 4, name: 'Grilled Salmon', price: 99, description: 'Fresh salmon with lemon butter sauce', categoryId: 2, isSpecial: true, isVisible: true, imageUrl: sampleImages[3] },
        { id: 5, name: 'Tiramisu', price: 799, description: 'Classic Italian dessert', categoryId: 3, isSpecial: false, isVisible: true, imageUrl: sampleImages[4] },
        { id: 6, name: 'Chocolate Cake', price: 69, description: 'Rich chocolate cake with frosting', categoryId: 3, isSpecial: false, isVisible: true, imageUrl: sampleImages[5] },
        { id: 7, name: 'Iced Tea', price: 200, description: 'Refreshing iced tea', categoryId: 4, isSpecial: false, isVisible: true, imageUrl: sampleImages[6] },
        { id: 8, name: 'Fresh Lemonade', price: 399, description: 'Homemade lemonade', categoryId: 4, isSpecial: false, isVisible: true, imageUrl: sampleImages[7] }
    ];

    saveMenuItems();
}
    
    // Load menu items
    if (USE_API) {
        const isAdminPage = document.getElementById('admin-page');
        await loadMenuItems(!isAdminPage);
    }
    
    // Populate category dropdowns
    populateCategoryDropdowns();
    // Populate image thumbnails library
    populateImageLibrary();
    
    // Render initial views
    renderMenu();
    renderAdminTables();
    
    // Set up event listeners
    setupEventListeners();
}

// Set up event listeners
function setupEventListeners() {
    // Category form submission
    categoryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        addCategory();
    });
    
    // Item form submission
    itemForm.addEventListener('submit', (e) => {
        e.preventDefault();
        addMenuItem();
    });
    
    // Category filter change
    categoryFilter.addEventListener('change', renderMenu);
    
    // Image upload handling
    imageUploadTrigger.addEventListener('click', () => {
        itemImageInput.click();
    });
    
    itemImageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                imagePreview.src = e.target.result;
                imagePreview.style.display = 'block';
            };
            reader.readAsDataURL(file);
        }
    });
}

// Save categories to localStorage
function saveCategories() {
    localStorage.setItem('categories', JSON.stringify(categories));
}

// Save menu items to localStorage
function saveMenuItems() {
    localStorage.setItem('menuItems', JSON.stringify(menuItems));
}

// Populate category dropdowns
function populateCategoryDropdowns() {
    const categorySelects = [
        document.getElementById('category-filter'),
        document.getElementById('item-category')
    ];
    
    categorySelects.forEach(select => {
        // Clear existing options except the first one
        while (select.options.length > 1) {
            select.remove(1);
        }
        
        // Add categories
        categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category.id;
            option.textContent = category.name;
            select.appendChild(option);
        });
    });
}

// Add a new category
async function addCategory() {
    const nameInput = document.getElementById('category-name');
    const name = nameInput.value.trim();
    
    if (!name) {
        showAlert('Please enter a category name', 'error');
        return;
    }
    
    // Check if category already exists
    if (categories.some(cat => cat.name.toLowerCase() === name.toLowerCase())) {
        showAlert('Category already exists', 'error');
        return;
    }
    
    if (USE_API) {
        try {
            await apiPost('/categories', { name, description: '' });
            await loadCategories();
            await loadMenuItems(false);
            renderAdminTables();
            nameInput.value = '';
            showAlert('Category added successfully', 'success');
        } catch (error) {
            console.error('Error adding category:', error);
            showAlert('Failed to add category', 'error');
        }
    } else {
        // Create new category
        const newCategory = {
            id: categories.length > 0 ? Math.max(...categories.map(c => c.id)) + 1 : 1,
            name: name
        };
        
        categories.push(newCategory);
        saveCategories();
        
        // Reset form and update UI
        nameInput.value = '';
        populateCategoryDropdowns();
        renderAdminTables();
        showAlert('Category added successfully', 'success');
    }
}

// Add a new menu item
function addMenuItem() {
    const name = document.getElementById('item-name').value.trim();
    const price = parseFloat(document.getElementById('item-price').value);
    const description = document.getElementById('item-description').value.trim();
    const categoryId = parseInt(document.getElementById('item-category').value);
    const isSpecial = document.getElementById('item-special').checked;
    const isVisible = document.getElementById('item-visible').checked;
    
    // Validation
    if (!name) {
        showAlert('Please enter an item name', 'error');
        return;
    }
    
    if (isNaN(price) || price <= 0) {
        showAlert('Please enter a valid price', 'error');
        return;
    }
    
    if (!categoryId) {
        showAlert('Please select a category', 'error');
        return;
    }
    
    // Get image (for demo, we'll use a placeholder if no image selected)
    let imageUrl = '';
    if (imagePreview.src && imagePreview.style.display !== 'none') {
        imageUrl = imagePreview.src;
    } else {
        // Use a random sample image if none selected
        imageUrl = sampleImages[Math.floor(Math.random() * sampleImages.length)];
    }
    
    // Create new menu item
    const newItem = {
        id: menuItems.length > 0 ? Math.max(...menuItems.map(i => i.id)) + 1 : 1,
        name: name,
        price: price,
        description: description,
        categoryId: categoryId,
        isSpecial: isSpecial,
        isVisible: isVisible,
        imageUrl: imageUrl
    };
    
    menuItems.push(newItem);
    saveMenuItems();
    
    // Reset form and update UI
    itemForm.reset();
    document.getElementById('item-visible').checked = true;
    imagePreview.style.display = 'none';
    imagePreview.src = '';
    renderAdminTables();
    showAlert('Menu item added successfully', 'success');
}

// Edit a menu item
function editMenuItem(id) {
    const item = menuItems.find(i => i.id === id);
    if (!item) return;
    
    // Populate form with item data
    document.getElementById('item-name').value = item.name;
    document.getElementById('item-price').value = item.price;
    document.getElementById('item-description').value = item.description;
    document.getElementById('item-category').value = item.categoryId;
    document.getElementById('item-special').checked = item.isSpecial;
    document.getElementById('item-visible').checked = item.isVisible;
    
    if (item.imageUrl) {
        imagePreview.src = item.imageUrl;
        imagePreview.style.display = 'block';
    }
    
    // Change form to update mode
    const submitButton = itemForm.querySelector('button[type="submit"]');
    submitButton.textContent = 'Update Item';
    submitButton.onclick = (e) => {
        e.preventDefault();
        updateMenuItem(id);
    };
    
    // Scroll to form
    document.getElementById('item-form').scrollIntoView({ behavior: 'smooth' });
}

// Update a menu item
function updateMenuItem(id) {
    const itemIndex = menuItems.findIndex(i => i.id === id);
    if (itemIndex === -1) return;
    
    const name = document.getElementById('item-name').value.trim();
    const price = parseFloat(document.getElementById('item-price').value);
    const description = document.getElementById('item-description').value.trim();
    const categoryId = parseInt(document.getElementById('item-category').value);
    const isSpecial = document.getElementById('item-special').checked;
    const isVisible = document.getElementById('item-visible').checked;
    
    // Validation
    if (!name) {
        showAlert('Please enter an item name', 'error');
        return;
    }
    
    if (isNaN(price) || price <= 0) {
        showAlert('Please enter a valid price', 'error');
        return;
    }
    
    if (!categoryId) {
        showAlert('Please select a category', 'error');
        return;
    }
    
    // Get image (keep existing if no new image selected)
    let imageUrl = menuItems[itemIndex].imageUrl;
    if (imagePreview.src && imagePreview.style.display !== 'none' && imagePreview.src !== imageUrl) {
        imageUrl = imagePreview.src;
    }
    
    // Update item
    menuItems[itemIndex] = {
        ...menuItems[itemIndex],
        name: name,
        price: price,
        description: description,
        categoryId: categoryId,
        isSpecial: isSpecial,
        isVisible: isVisible,
        imageUrl: imageUrl
    };
    
    saveMenuItems();
    
    // Reset form and update UI
    itemForm.reset();
    document.getElementById('item-visible').checked = true;
    imagePreview.style.display = 'none';
    imagePreview.src = '';
    const submitButton = itemForm.querySelector('button[type="submit"]');
    submitButton.textContent = 'Add Item';
    submitButton.onclick = (e) => {
        e.preventDefault();
        addMenuItem();
    };
    
    renderAdminTables();
    showAlert('Menu item updated successfully', 'success');
}

// Delete a menu item
function deleteMenuItem(id) {
    if (confirm('Are you sure you want to delete this menu item?')) {
        menuItems = menuItems.filter(i => i.id !== id);
        saveMenuItems();
        renderAdminTables();
        showAlert('Menu item deleted successfully', 'success');
    }
}

// Delete a category
function deleteCategory(id) {
    // Check if category has items
    const categoryItems = menuItems.filter(i => i.categoryId === id);
    if (categoryItems.length > 0) {
        showAlert('Cannot delete category with existing menu items', 'error');
        return;
    }
    
    if (confirm('Are you sure you want to delete this category?')) {
        categories = categories.filter(c => c.id !== id);
        saveCategories();
        populateCategoryDropdowns();
        renderAdminTables();
        showAlert('Category deleted successfully', 'success');
    }
}

// Toggle item visibility
function toggleItemVisibility(id) {
    const itemIndex = menuItems.findIndex(i => i.id === id);
    if (itemIndex === -1) return;
    
    menuItems[itemIndex].isVisible = !menuItems[itemIndex].isVisible;
    saveMenuItems();
    renderAdminTables();
    
    const status = menuItems[itemIndex].isVisible ? 'visible' : 'hidden';
    showAlert(`Item is now ${status}`, 'success');
}

// Toggle special status
function toggleSpecialStatus(id) {
    const itemIndex = menuItems.findIndex(i => i.id === id);
    if (itemIndex === -1) return;
    
    menuItems[itemIndex].isSpecial = !menuItems[itemIndex].isSpecial;
    saveMenuItems();
    renderAdminTables();
    
    const status = menuItems[itemIndex].isSpecial ? "today's special" : 'regular item';
    showAlert(`Item is now ${status}`, 'success');
}

// Render menu for customers
function renderMenu() {
    const selectedCategory = categoryFilter.value;
    
    // Filter items based on category and visibility
    let filteredItems = menuItems.filter(item => item.isVisible);
    
    if (selectedCategory !== 'all') {
        filteredItems = filteredItems.filter(item => item.categoryId === parseInt(selectedCategory));
    }
    
    // Group items by category
    const itemsByCategory = {};
    filteredItems.forEach(item => {
        const category = categories.find(c => c.id === item.categoryId);
        if (category) {
            if (!itemsByCategory[category.id]) {
                itemsByCategory[category.id] = {
                    category: category,
                    items: []
                };
            }
            itemsByCategory[category.id].items.push(item);
        }
    });
    
    // Generate HTML
    let html = '';
    
    // Show message if no items found
    if (Object.keys(itemsByCategory).length === 0) {
        html = '<p>No menu items found for the selected category.</p>';
    } else {
        // Render each category
        Object.values(itemsByCategory).forEach(categoryData => {
            html += `
                <div class="menu-category">
                    <h2>${categoryData.category.name}</h2>
                    <div class="menu-items">
            `;
            
            // Render each item in the category
            categoryData.items.forEach(item => {
                const specialClass = item.isSpecial ? 'special' : '';
                html += `
                    <div class="menu-item ${specialClass}">
                        ${item.isSpecial ? '<div class="special-banner">Today\'s Special</div>' : ''}
                        ${item.imageUrl ? `<img src="${item.imageUrl}" alt="${item.name} - ${item.description}" class="menu-item-image">` : '<div class="no-image">No image</div>'}
                        <div class="menu-item-header">
                            <div class="menu-item-name">${item.name}</div>
                            <div class="menu-item-price">₹${item.price.toFixed(2)}</div>
                        </div>
                        <div class="menu-item-desc">${item.description}</div>
                    </div>
                `;
            });
            
            html += `
                    </div>
                </div>
            `;
        });
    }
    
    menuContainer.innerHTML = html;
}

// Render admin tables
function renderAdminTables() {
    // Render categories table
    let categoriesHtml = '';
    categories.forEach(category => {
        const itemCount = menuItems.filter(item => item.categoryId === category.id).length;
        categoriesHtml += `
            <tr>
                <td>${category.name}</td>
                <td>${itemCount}</td>
                <td>
                    <button class="danger" onclick="deleteCategory(${category.id})">Delete</button>
                </td>
            </tr>
        `;
    });
    categoriesTable.innerHTML = categoriesHtml;
    
    // Render items table
    let itemsHtml = '';
    menuItems.forEach(item => {
        const category = categories.find(c => c.id === item.categoryId);
        itemsHtml += `
            <tr>
                <td class="item-image-cell">
                    ${item.imageUrl ? 
                        `<img src="${item.imageUrl}" alt="${item.name}">` : 
                        '<div class="no-image"><i class="fas fa-image"></i></div>'
                    }
                </td>
                <td>${item.name}</td>
                <td>$${item.price.toFixed(2)}</td>
                <td>${category ? category.name : 'Unknown'}</td>
                <td>
                    <label class="switch">
                        <input type="checkbox" ${item.isSpecial ? 'checked' : ''} onchange="toggleSpecialStatus(${item.id})">
                        <span class="slider"></span>
                    </label>
                </td>
                <td>
                    <label class="switch">
                        <input type="checkbox" ${item.isVisible ? 'checked' : ''} onchange="toggleItemVisibility(${item.id})">
                        <span class="slider"></span>
                    </label>
                </td>
                <td class="action-buttons">
                    <button onclick="editMenuItem(${item.id})">Edit</button>
                    <button class="danger" onclick="deleteMenuItem(${item.id})">Delete</button>
                </td>
            </tr>
        `;
    });
    itemsTable.innerHTML = itemsHtml;
}

// Show alert message
function showAlert(message, type) {
    const alert = type === 'success' ? successAlert : errorAlert;
    alert.textContent = message;
    alert.className = `alert ${type}`;
    alert.style.display = 'block';
    
    // Hide after 3 seconds
    setTimeout(() => {
        alert.style.display = 'none';
    }, 3000);
}

// Initialize the application
init();