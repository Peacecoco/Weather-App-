<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\WeatherController;

Route::get('/', function () {
    return response()->json(['message' => 'Laravel Weather API is running ✅']);
});

