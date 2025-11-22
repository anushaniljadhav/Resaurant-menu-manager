<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

// Laravel Blade views
Route::get('/', function () {
    return view('index');
});

Route::get('/admin', function () {
    return view('admin');
});

// Static HTML files (alternative routes)
Route::get('/menu', function () {
    return response()->file(public_path('index.html'));
});

Route::get('/admin-panel', function () {
    return response()->file(public_path('admin.html'));
});
