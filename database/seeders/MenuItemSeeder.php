<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MenuItemSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('menu_items')->insert([
            [
                'category_id' => 1,
                'name' => 'Garlic Bread',
                'description' => 'Toasted bread with garlic butter',
                'price' => 220.00,
                'is_special' => false,
                'is_visible' => true,
                'image_url' => '/images/garlicbread.jpg',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'category_id' => 1,
                'name' => 'Bruschetta',
                'description' => 'Tomatoes, basil, olive oil on toasted baguette',
                'price' => 250.00,
                'is_special' => true,
                'is_visible' => true,
                'image_url' => '/images/Bruschetta.jpg',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'category_id' => 2,
                'name' => 'Grilled Chicken',
                'description' => 'Served with veggies and mashed potatoes',
                'price' => 280.00,
                'is_special' => false,
                'is_visible' => true,
                'image_url' => '/images/butterchicken.jpg',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'category_id' => 2,
                'name' => 'Pasta Alfredo',
                'description' => 'Creamy Alfredo sauce with fettuccine',
                'price' => 265.00,
                'is_special' => true,
                'is_visible' => true,
                'image_url' => '/images/Spaghetti Carbonara.jpg',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'category_id' => 2,
                'name' => 'Grilled Salmon',
                'description' => 'Fresh salmon with lemon butter sauce',
                'price' => 295.00,
                'is_special' => true,
                'is_visible' => true,
                'image_url' => '/images/Grilled Salmon.jpg',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'category_id' => 3,
                'name' => 'Chocolate Lava Cake',
                'description' => 'Molten chocolate center',
                'price' => 230.00,
                'is_special' => false,
                'is_visible' => true,
                'image_url' => '/images/chocolatecake.jpg',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'category_id' => 3,
                'name' => 'Tiramisu',
                'description' => 'Classic Italian dessert',
                'price' => 240.00,
                'is_special' => false,
                'is_visible' => true,
                'image_url' => '/images/tiramisu.jpg',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'category_id' => 4,
                'name' => 'Iced Tea',
                'description' => 'Lemon iced tea',
                'price' => 210.00,
                'is_special' => false,
                'is_visible' => true,
                'image_url' => '/images/icedtea.jpg',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'category_id' => 4,
                'name' => 'Fresh Lemonade',
                'description' => 'Homemade lemonade',
                'price' => 215.00,
                'is_special' => false,
                'is_visible' => true,
                'image_url' => '/images/Fresh Lemonade.jpg',
                'created_at' => now(),
                'updated_at' => now()
            ],
        ]);
    }
}
