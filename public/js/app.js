// API base URL
const API_BASE = '/api';

// Data models
let categories = [];
let menuItems = [];

// DOM elements
const menuPage = document.getElementById('menu-page');
const adminPage = document.getElementById('admin-page');
const navLinks = document.querySelectorAll('.nav-link');
const categoryFilter = document.getElementById('category-filter');
const menuContainer = document.getElementById('menu-container');
const categoryForm = document.getElementById('category-form');
const itemForm = document.getElementById('item-form');
const categoriesTable = document.getElementById('categories-table')?.querySelector('tbody');
const itemsTable = document.getElementById('items-table')?.querySelector('tbody');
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

// API Helper Functions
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

// Load data from API
async function loadCategories() {
    try {
        categories = await apiGet('/categories');
        populateCategoryDropdowns();
    } catch (error) {
        console.error('Error loading categories:', error);
        showAlert('Failed to load categories', 'error');
    }
}

async function loadMenuItems(onlyVisible = true) {
    try {
        const url = onlyVisible ? '/items?visible=true' : '/items?visible=false';
        menuItems = await apiGet(url);
    } catch (error) {
        console.error('Error loading menu items:', error);
        showAlert('Failed to load menu items', 'error');
    }
}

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

// Navigation - only for single-page mode (when data-page attribute exists)
navLinks.forEach(link => {
    const dataPage = link.getAttribute('data-page');
    if (dataPage) {
        // Single-page navigation (original HTML)
        link.addEventListener('click', async (e) => {
            e.preventDefault();
            
            // Update active nav link
            navLinks.forEach(nav => nav.classList.remove('active'));
            link.classList.add('active');
            
            // Show selected page
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            const targetPage = document.getElementById(`${dataPage}-page`);
            if (targetPage) {
                targetPage.classList.add('active');
            }
            
            // Refresh data if needed
            if (dataPage === 'menu') {
                await loadMenuItems(true);
                renderMenu();
            } else if (dataPage === 'admin') {
                await loadCategories();
                await loadMenuItems(false);
                renderAdminTables();
            }
        });
    }
    // If no data-page attribute, allow normal link navigation (Laravel Blade views)
});

// Initialize
async function init() {
    try {
        await loadCategories();
        await loadMenuItems(true);
        
        // Populate image thumbnails library
        populateImageLibrary();
        
        // Render initial views
        renderMenu();
        if (adminPage) {
            await loadMenuItems(false);
            renderAdminTables();
        }
        
        // Set up event listeners
        setupEventListeners();
    } catch (error) {
        console.error('Error initializing app:', error);
        showAlert('Failed to initialize application', 'error');
    }
}

// Set up event listeners
function setupEventListeners() {
    if (categoryForm) {
        categoryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            addCategory();
        });
    }
    
    if (itemForm) {
        itemForm.addEventListener('submit', (e) => {
            e.preventDefault();
            addMenuItem();
        });
    }
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', renderMenu);
    }
    
    if (imageUploadTrigger && itemImageInput) {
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
}

// Populate category dropdowns
function populateCategoryDropdowns() {
    const categorySelects = [
        document.getElementById('category-filter'),
        document.getElementById('item-category')
    ];
    
    categorySelects.forEach(select => {
        if (!select) return;
        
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
    const descInput = document.getElementById('category-description');
    const name = nameInput.value.trim();
    const description = descInput?.value.trim() || '';
    
    if (!name) {
        showAlert('Please enter a category name', 'error');
        return;
    }
    
    try {
        await apiPost('/categories', { name, description });
        
        // Reset form and update UI
        nameInput.value = '';
        if (descInput) descInput.value = '';
        await loadCategories();
        await loadMenuItems(false);
        renderAdminTables();
        showAlert('Category added successfully', 'success');
    } catch (error) {
        console.error('Error adding category:', error);
        showAlert('Failed to add category', 'error');
    }
}

// Add a new menu item
async function addMenuItem() {
    const name = document.getElementById('item-name').value.trim();
    const price = parseFloat(document.getElementById('item-price').value);
    const description = document.getElementById('item-description').value.trim();
    const categoryId = parseInt(document.getElementById('item-category').value);
    const isSpecial = document.getElementById('item-special')?.checked || false;
    const isVisible = document.getElementById('item-visible')?.checked ?? true;
    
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
    
    // Get image
    let imageUrl = '';
    if (imagePreview.src && imagePreview.style.display !== 'none') {
        imageUrl = imagePreview.src;
    }
    
    try {
        await apiPost('/items', {
            category_id: categoryId,
            name: name,
            description: description,
            price: price,
            is_special: isSpecial,
            is_visible: isVisible,
            image_url: imageUrl
        });
        
        // Reset form and update UI
        itemForm.reset();
        if (document.getElementById('item-visible')) {
            document.getElementById('item-visible').checked = true;
        }
        imagePreview.style.display = 'none';
        imagePreview.src = '';
        await loadMenuItems(false);
        renderAdminTables();
        showAlert('Menu item added successfully', 'success');
    } catch (error) {
        console.error('Error adding menu item:', error);
        showAlert('Failed to add menu item', 'error');
    }
}

// Edit a menu item
function editMenuItem(id) {
    const item = menuItems.find(i => i.id === id);
    if (!item) return;
    
    // Populate form with item data
    document.getElementById('item-name').value = item.name;
    document.getElementById('item-price').value = item.price;
    document.getElementById('item-description').value = item.description || '';
    document.getElementById('item-category').value = item.category_id;
    if (document.getElementById('item-special')) {
        document.getElementById('item-special').checked = item.is_special;
    }
    if (document.getElementById('item-visible')) {
        document.getElementById('item-visible').checked = item.is_visible;
    }
    
    if (item.image_url) {
        imagePreview.src = item.image_url;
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
    itemForm.scrollIntoView({ behavior: 'smooth' });
}

// Update a menu item
async function updateMenuItem(id) {
    const name = document.getElementById('item-name').value.trim();
    const price = parseFloat(document.getElementById('item-price').value);
    const description = document.getElementById('item-description').value.trim();
    const categoryId = parseInt(document.getElementById('item-category').value);
    const isSpecial = document.getElementById('item-special')?.checked || false;
    const isVisible = document.getElementById('item-visible')?.checked ?? true;
    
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
    
    // Get image
    const item = menuItems.find(i => i.id === id);
    let imageUrl = item?.image_url || '';
    if (imagePreview.src && imagePreview.style.display !== 'none' && imagePreview.src !== imageUrl) {
        imageUrl = imagePreview.src;
    }
    
    try {
        await apiPut(`/items/${id}`, {
            category_id: categoryId,
            name: name,
            description: description,
            price: price,
            is_special: isSpecial,
            is_visible: isVisible,
            image_url: imageUrl
        });
        
        // Reset form and update UI
        itemForm.reset();
        if (document.getElementById('item-visible')) {
            document.getElementById('item-visible').checked = true;
        }
        imagePreview.style.display = 'none';
        imagePreview.src = '';
        const submitButton = itemForm.querySelector('button[type="submit"]');
        submitButton.textContent = 'Add Item';
        submitButton.onclick = (e) => {
            e.preventDefault();
            addMenuItem();
        };
        
        await loadMenuItems(false);
        renderAdminTables();
        showAlert('Menu item updated successfully', 'success');
    } catch (error) {
        console.error('Error updating menu item:', error);
        showAlert('Failed to update menu item', 'error');
    }
}

// Delete a menu item
async function deleteMenuItem(id) {
    if (confirm('Are you sure you want to delete this menu item?')) {
        try {
            await apiDelete(`/items/${id}`);
            await loadMenuItems(false);
            renderAdminTables();
            showAlert('Menu item deleted successfully', 'success');
        } catch (error) {
            console.error('Error deleting menu item:', error);
            showAlert('Failed to delete menu item', 'error');
        }
    }
}

// Delete a category
async function deleteCategory(id) {
    // Check if category has items
    const categoryItems = menuItems.filter(i => i.category_id === id);
    if (categoryItems.length > 0) {
        showAlert('Cannot delete category with existing menu items', 'error');
        return;
    }
    
    if (confirm('Are you sure you want to delete this category?')) {
        try {
            await apiDelete(`/categories/${id}`);
            await loadCategories();
            await loadMenuItems(false);
            renderAdminTables();
            showAlert('Category deleted successfully', 'success');
        } catch (error) {
            console.error('Error deleting category:', error);
            showAlert('Failed to delete category', 'error');
        }
    }
}

// Toggle item visibility
async function toggleItemVisibility(id) {
    const item = menuItems.find(i => i.id === id);
    if (!item) return;
    
    try {
        await apiPatch(`/items/${id}/visibility`, {
            is_visible: !item.is_visible
        });
        
        await loadMenuItems(false);
        renderAdminTables();
        
        const status = !item.is_visible ? 'visible' : 'hidden';
        showAlert(`Item is now ${status}`, 'success');
    } catch (error) {
        console.error('Error toggling visibility:', error);
        showAlert('Failed to update item visibility', 'error');
    }
}

// Toggle special status
async function toggleSpecialStatus(id) {
    const item = menuItems.find(i => i.id === id);
    if (!item) return;
    
    try {
        await apiPatch(`/items/${id}/special`, {
            is_special: !item.is_special
        });
        
        await loadMenuItems(false);
        renderAdminTables();
        
        const status = !item.is_special ? "today's special" : 'regular item';
        showAlert(`Item is now ${status}`, 'success');
    } catch (error) {
        console.error('Error toggling special status:', error);
        showAlert('Failed to update special status', 'error');
    }
}

// Render menu for customers
function renderMenu() {
    if (!menuContainer) return;
    
    const selectedCategory = categoryFilter?.value || 'all';
    
    // Filter items based on category and visibility
    let filteredItems = menuItems.filter(item => item.is_visible);
    
    if (selectedCategory !== 'all') {
        filteredItems = filteredItems.filter(item => item.category_id === parseInt(selectedCategory));
    }
    
    // Group items by category
    const itemsByCategory = {};
    filteredItems.forEach(item => {
        const category = categories.find(c => c.id === item.category_id);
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
                const specialClass = item.is_special ? 'special' : '';
                html += `
                    <div class="menu-item ${specialClass}">
                        ${item.is_special ? '<div class="special-banner">Today\'s Special</div>' : ''}
                        ${item.image_url ? `<img src="${item.image_url}" alt="${item.name} - ${item.description}" class="menu-item-image">` : '<div class="no-image">No image</div>'}
                        <div class="menu-item-header">
                            <div class="menu-item-name">${item.name}</div>
                            <div class="menu-item-price">₹${parseFloat(item.price).toFixed(2)}</div>
                        </div>
                        <div class="menu-item-desc">${item.description || ''}</div>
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
    if (!categoriesTable || !itemsTable) return;
    
    // Render categories table
    let categoriesHtml = '';
    categories.forEach(category => {
        const itemCount = menuItems.filter(item => item.category_id === category.id).length;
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
        const category = categories.find(c => c.id === item.category_id);
        itemsHtml += `
            <tr>
                <td class="item-image-cell">
                    ${item.image_url ? 
                        `<img src="${item.image_url}" alt="${item.name}">` : 
                        '<div class="no-image"><i class="fas fa-image"></i></div>'
                    }
                </td>
                <td>${item.name}</td>
                <td>₹${parseFloat(item.price).toFixed(2)}</td>
                <td>${category ? category.name : 'Unknown'}</td>
                <td>
                    <label class="switch">
                        <input type="checkbox" ${item.is_special ? 'checked' : ''} onchange="toggleSpecialStatus(${item.id})">
                        <span class="slider"></span>
                    </label>
                </td>
                <td>
                    <label class="switch">
                        <input type="checkbox" ${item.is_visible ? 'checked' : ''} onchange="toggleItemVisibility(${item.id})">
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
    if (!alert) return;
    
    alert.textContent = message;
    alert.className = `alert ${type}`;
    alert.style.display = 'block';
    
    // Hide after 3 seconds
    setTimeout(() => {
        alert.style.display = 'none';
    }, 3000);
}

// Initialize the application when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
