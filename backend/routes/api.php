<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\HomeController;
use App\Http\Controllers\Api\ProfileController;
use App\Http\Controllers\Api\NewsController;
use App\Http\Controllers\Api\GalleryController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\Auth\AuthController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\NewsController as AdminNewsController;
use App\Http\Controllers\Admin\CategoryController;
use App\Http\Controllers\Admin\GalleryController as AdminGalleryController;
use App\Http\Controllers\Admin\ContactController as AdminContactController;
use App\Http\Controllers\Admin\ProfileController as AdminProfileController;

Route::post('/login', [AuthController::class, 'login'])->name('api.login');
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum')->name('api.logout');
Route::get('/me', [AuthController::class, 'me'])->middleware('auth:sanctum')->name('api.me');

Route::get('/', [HomeController::class, 'index'])->name('api.home');
Route::get('/profile', [ProfileController::class, 'index'])->name('api.profile');
Route::get('/news', [NewsController::class, 'index'])->name('api.news.index');
Route::get('/news/{slug}', [NewsController::class, 'show'])->name('api.news.show');
Route::get('/galleries', [GalleryController::class, 'index'])->name('api.galleries.index');
Route::get('/contacts', [ContactController::class, 'index'])->name('api.contacts.index');
Route::post('/contacts', [ContactController::class, 'store'])->name('api.contacts.store');

Route::prefix('admin')->middleware(['auth:sanctum', 'admin'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('api.admin.dashboard');

    Route::get('/news', [AdminNewsController::class, 'index'])->name('api.admin.news.index');
    Route::post('/news', [AdminNewsController::class, 'store'])->name('api.admin.news.store');
    Route::get('/news/{news}', [AdminNewsController::class, 'edit'])->name('api.admin.news.show');
    Route::put('/news/{news}', [AdminNewsController::class, 'update'])->name('api.admin.news.update');
    Route::delete('/news/{news}', [AdminNewsController::class, 'destroy'])->name('api.admin.news.destroy');

    Route::get('/categories', [CategoryController::class, 'index'])->name('api.admin.categories.index');
    Route::post('/categories', [CategoryController::class, 'store'])->name('api.admin.categories.store');
    Route::get('/categories/{category}', [CategoryController::class, 'edit'])->name('api.admin.categories.show');
    Route::put('/categories/{category}', [CategoryController::class, 'update'])->name('api.admin.categories.update');
    Route::delete('/categories/{category}', [CategoryController::class, 'destroy'])->name('api.admin.categories.destroy');

    Route::get('/galleries', [AdminGalleryController::class, 'index'])->name('api.admin.galleries.index');
    Route::post('/galleries', [AdminGalleryController::class, 'store'])->name('api.admin.galleries.store');
    Route::get('/galleries/{gallery}', [AdminGalleryController::class, 'edit'])->name('api.admin.galleries.show');
    Route::put('/galleries/{gallery}', [AdminGalleryController::class, 'update'])->name('api.admin.galleries.update');
    Route::delete('/galleries/{gallery}', [AdminGalleryController::class, 'destroy'])->name('api.admin.galleries.destroy');

    Route::get('/contacts', [AdminContactController::class, 'index'])->name('api.admin.contacts.index');
    Route::get('/contacts/{contact}', [AdminContactController::class, 'show'])->name('api.admin.contacts.show');
    Route::delete('/contacts/{contact}', [AdminContactController::class, 'destroy'])->name('api.admin.contacts.destroy');

    Route::get('/profile', [AdminProfileController::class, 'edit'])->name('api.admin.profile.edit');
    Route::post('/profile', [AdminProfileController::class, 'update'])->name('api.admin.profile.update');
});
