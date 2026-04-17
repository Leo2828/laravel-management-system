<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use App\Http\Controllers\AuthController;

// Public routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Restrict routes
Route::group(['middleware' => ['auth:sanctum']], function(){
    Route::post('/logout/{user}', [AuthController::class, 'logout']);
    Route::apiResource('users', UserController::class)->except(['store']);
    Route::apiResource('boards', UserController::class);
    Route::apiResource('columns', UserController::class);
    Route::apiResource('cards', UserController::class);
});
