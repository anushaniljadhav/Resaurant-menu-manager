<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="<?php echo e(csrf_token()); ?>">
    <title>Restaurant Menu Manager</title>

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

        <!-- ================= MENU PREVIEW PAGE ================= -->
        <div id="menu-page" class="page active">

            <h1 class="section-title">Our Menu</h1>

            <div class="filter-controls">
                <select id="category-filter" class="dropdown">
                    <option value="all">All Categories</option>
                </select>
            </div>

            <div id="menu-container" class="menu-grid">
                <!-- dynamic items -->
            </div>
        </div>

    </div>

    <!-- JS -->
    <script src="<?php echo e(asset('js/app.js')); ?>"></script>
</body>
</html>
<?php /**PATH C:\Users\FRIENDS INFOTECH\Downloads\Restaurant-Menu-Manager-main\resources\views/index.blade.php ENDPATH**/ ?>