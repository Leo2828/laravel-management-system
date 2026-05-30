<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\BoardController;
use App\Http\Controllers\CardController;
use App\Http\Controllers\ColumnController;


Route::prefix('v1')->group(function () {
    // Public routes
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);

    // Restrict routes
    Route::group(['middleware' => ['auth:sanctum']], function(){
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::apiResource('users', UserController::class)->except(['store']);
        Route::apiResource('users.boards', BoardController::class)->only(['index', 'store']);
        Route::get('/boards/{board}/{slug}', [BoardController::class, 'show']);
        Route::patch('/boards/{board}/{slug}',[BoardController::class, 'update']);
        Route::delete('/boards/{board}/{slug}',[BoardController::class, 'destroy']);
        Route::apiResource('users.boards', BoardController::class);
        Route::apiResource('boards.columns', ColumnController::class)->except(['index']);
        Route::apiResource('columns.cards', CardController::class)->except(['index']);
    });
});
