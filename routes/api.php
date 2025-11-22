<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\MenuItemController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Health check
Route::get('/health', function () {
    return response()->json(['status' => 'ok']);
});

// Category routes
Route::apiResource('categories', CategoryController::class);

// Menu item routes
Route::get('items', [MenuItemController::class, 'index']);
Route::post('items', [MenuItemController::class, 'store']);
Route::get('items/{id}', [MenuItemController::class, 'show']);
Route::put('items/{id}', [MenuItemController::class, 'update']);
Route::delete('items/{id}', [MenuItemController::class, 'destroy']);

// Additional item routes
Route::patch('items/{id}/special', [MenuItemController::class, 'updateSpecial']);
Route::patch('items/{id}/visibility', [MenuItemController::class, 'updateVisibility']);
Route::get('items/category/{categoryId}', [MenuItemController::class, 'byCategory']);
