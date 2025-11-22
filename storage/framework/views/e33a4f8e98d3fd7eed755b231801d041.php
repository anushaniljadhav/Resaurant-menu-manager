<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="<?php echo e(csrf_token()); ?>">
    <title>Admin Panel - Restaurant Menu Manager</title>

    <!-- Google Font -->
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet">

    <!-- Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

    <!-- CSS -->
    <link rel="stylesheet" href="<?php echo e(asset('css/styles.css')); ?>">
</head>

<body>

    <!-- Header -->
    <header class="main-header">
        <div class="header-content">
            <div class="logo">
                <i class="fa-solid fa-utensils"></i> Restaurant Menu Manager
            </div>

            <nav>
                <ul>
                    <li><a href="<?php echo e(url('/')); ?>" class="nav-link <?php echo e(Request::is('/') ? 'active' : ''); ?>">Menu Preview</a></li>
                    <li><a href="<?php echo e(url('/admin')); ?>" class="nav-link <?php echo e(Request::is('admin') ? 'active' : ''); ?>">Admin Panel</a></li>
                </ul>
            </nav>
        </div>
    </header>

    <div class="container">

        <!-- ================= ADMIN PANEL PAGE ================= -->
        <div id="admin-page" class="page active">

            <h1 class="section-title">Menu Admin Panel</h1>

            <!-- Alerts -->
            <div class="alert success" id="success-alert"></div>
            <div class="alert error" id="error-alert"></div>

            <!-- Add Category -->
            <div class="card">
                <h2 class="card-title"><i class="fa-solid fa-folder-plus"></i> Add New Category</h2>

                <form id="category-form">
                    <div class="form-group">
                        <label>Category Name</label>
                        <input type="text" id="category-name" class="input" required>
                    </div>

                    <div class="form-group">
                        <label>Description (Optional)</label>
                        <input type="text" id="category-description" class="input">
                    </div>

                    <button class="btn-primary" type="submit">
                        <i class="fa-solid fa-plus"></i> Add Category
                    </button>
                </form>
            </div>

            <!-- Add Item -->
            <div class="card">
                <h2 class="card-title"><i class="fa-solid fa-circle-plus"></i> Add New Menu Item</h2>

                <form id="item-form">
                    <div class="form-group">
                        <label>Item Name</label>
                        <input type="text" id="item-name" class="input" required>
                    </div>

                    <div class="form-group">
                        <label>Price (₹)</label>
                        <input type="number" id="item-price" class="input" step="0.01" min="0" required>
                    </div>

                    <div class="form-group">
                        <label>Description</label>
                        <textarea id="item-description" rows="3" class="textarea"></textarea>
                    </div>

                    <div class="form-group">
                        <label>Category</label>
                        <select id="item-category" class="dropdown" required>
                            <option value="">Select a category</option>
                        </select>
                    </div>

                    <!-- Image Upload -->
                    <div class="form-group">
                        <label>Item Image</label>

                        <div class="image-upload-container">
                            <div class="image-upload-btn" id="image-upload-trigger">
                                <i class="fa-solid fa-upload"></i> Choose Image
                            </div>

                            <input type="file" id="item-image" accept="image/*" hidden>

                            <img id="image-preview" class="image-preview" />
                        </div>
                        <!-- Image library: clickable thumbnails from public/images -->
                        <div class="form-group">
                            <label>Image Library</label>
                            <div id="image-library" class="image-library"></div>
                        </div>
                    </div>

                    <div class="form-group checkbox-row">
                        <label><input type="checkbox" id="item-special"> Today's Special ⭐</label>
                        <label><input type="checkbox" id="item-visible" checked> Visible on Menu</label>
                    </div>

                    <button class="btn-primary" type="submit">
                        <i class="fa-solid fa-check"></i> Add Item
                    </button>
                </form>
            </div>

            <!-- Categories Table -->
            <div class="card">
                <h2 class="card-title"><i class="fa-solid fa-layer-group"></i> Manage Categories</h2>

                <table id="categories-table" class="table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Items</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody></tbody>
                </table>
            </div>

            <!-- Items Table -->
            <div class="card">
                <h2 class="card-title"><i class="fa-solid fa-list"></i> Manage Menu Items</h2>

                <table id="items-table" class="table">
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Category</th>
                            <th>Special</th>
                            <th>Visible</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody></tbody>
                </table>
            </div>

        </div>
    </div>

    <!-- JS -->
    <script src="<?php echo e(asset('js/app.js')); ?>"></script>
</body>
</html>
<?php /**PATH C:\Users\FRIENDS INFOTECH\Downloads\Restaurant-Menu-Manager-main\resources\views/admin.blade.php ENDPATH**/ ?>