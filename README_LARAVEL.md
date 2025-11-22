# Restaurant Menu Manager - Laravel

This is a Laravel-based restaurant menu management system converted from Node.js/Express.

## Requirements

- PHP >= 8.1
- Composer
- MySQL >= 5.7
- Apache/Nginx web server

## Installation Steps

### 1. Install Dependencies

```bash
composer install
```

### 2. Environment Configuration

Copy the `.env.example` file to `.env`:

```bash
copy .env.example .env
```

Update the database configuration in `.env`:

```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=restaurant_db
DB_USERNAME=root
DB_PASSWORD=your_password
```

### 3. Generate Application Key

```bash
php artisan key:generate
```

### 4. Run Migrations

Create the database tables:

```bash
php artisan migrate
```

### 5. Seed Database (Optional)

Populate the database with sample data:

```bash
php artisan db:seed
```

### 6. Start the Development Server

```bash
php artisan serve
```

The application will be available at `http://localhost:8000`

## Features

- **Menu Preview**: Public-facing menu display with category filtering
- **Admin Panel**: Manage categories and menu items
- **Category Management**: Add, edit, and delete food categories
- **Menu Item Management**: 
  - Add, edit, and delete menu items
  - Set items as "Today's Special"
  - Toggle item visibility
  - Upload item images
  - Set prices and descriptions

## API Endpoints

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create a new category
- `PUT /api/categories/{id}` - Update a category
- `DELETE /api/categories/{id}` - Delete a category

### Menu Items
- `GET /api/items` - Get all menu items (with optional visibility filter)
- `POST /api/items` - Create a new menu item
- `GET /api/items/{id}` - Get a specific menu item
- `PUT /api/items/{id}` - Update a menu item
- `DELETE /api/items/{id}` - Delete a menu item
- `PATCH /api/items/{id}/special` - Toggle special status
- `PATCH /api/items/{id}/visibility` - Toggle visibility
- `GET /api/items/category/{categoryId}` - Get items by category

## Project Structure

```
app/
├── Http/
│   └── Controllers/
│       ├── CategoryController.php
│       └── MenuItemController.php
└── Models/
    ├── Category.php
    └── MenuItem.php
config/
├── app.php
└── database.php
database/
├── migrations/
│   ├── 2024_01_01_000001_create_categories_table.php
│   └── 2024_01_01_000002_create_menu_items_table.php
└── seeders/
    ├── CategorySeeder.php
    ├── MenuItemSeeder.php
    └── DatabaseSeeder.php
public/
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── images/
resources/
└── views/
    ├── index.blade.php
    └── admin.blade.php
routes/
├── api.php
└── web.php
```

## Key Differences from Node.js Version

1. **Backend Framework**: Changed from Express.js to Laravel
2. **Database Layer**: Using Laravel Eloquent ORM instead of mysql2
3. **Routing**: Laravel routing system with separate API and web routes
4. **Views**: Blade templating engine instead of static HTML
5. **Configuration**: Laravel `.env` configuration instead of Node.js dotenv
6. **Migrations**: Laravel migrations for database schema management
7. **Validation**: Built-in Laravel request validation
8. **API Structure**: RESTful API with Laravel controllers

## Configuration Files

- `composer.json` - PHP dependencies
- `.env` - Environment configuration
- `config/database.php` - Database configuration
- `config/app.php` - Application configuration

## Development

To make changes:

1. **Models**: Edit files in `app/Models/`
2. **Controllers**: Edit files in `app/Http/Controllers/`
3. **Routes**: Edit `routes/api.php` and `routes/web.php`
4. **Views**: Edit Blade templates in `resources/views/`
5. **Frontend**: Edit JavaScript in `public/js/app.js` and CSS in `public/css/styles.css`

## Production Deployment

1. Set `APP_ENV=production` and `APP_DEBUG=false` in `.env`
2. Run `php artisan config:cache`
3. Run `php artisan route:cache`
4. Set proper file permissions on `storage/` and `bootstrap/cache/`
5. Configure your web server to point to the `public/` directory

## License

MIT
