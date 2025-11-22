<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('categories')->insert([
            ['name' => 'Starters', 'description' => 'Appetizers and small plates', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Main Course', 'description' => 'Hearty mains', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Desserts', 'description' => 'Sweet treats', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Beverages', 'description' => 'Drinks and shakes', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
