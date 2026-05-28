<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

use App\Http\Controllers\CowController;
use App\Http\Controllers\MudhohiController;
use App\Http\Controllers\MustahiqController;
use App\Http\Controllers\RabController;
use App\Http\Controllers\SettingController;
use App\Models\Cow;
use App\Models\Mudhohi;
use App\Models\Mustahiq;

Route::get('/dashboard', function () {
    $activeYear = \App\Models\Setting::where('key', 'active_year')->value('value') ?? date('Y');
    
    return Inertia::render('Dashboard', [
        'activeYear' => $activeYear,
        'totalCows' => Cow::where('year', $activeYear)->count(),
        'totalMudhohi' => Mudhohi::where('year', $activeYear)->count(),
        'mustahiqClaimed' => Mustahiq::where('year', $activeYear)->where('status', 'Claimed')->count(),
        'mustahiqTotal' => Mustahiq::where('year', $activeYear)->count(),
    ]);
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    
    Route::resource('cows', CowController::class);
    Route::resource('mudhohis', MudhohiController::class);
    Route::post('mustahiqs/import', [MustahiqController::class, 'import'])->name('mustahiqs.import');
    Route::get('scanner', [MustahiqController::class, 'scanner'])->name('scanner.index');
    Route::post('scanner/claim', [MustahiqController::class, 'claim'])->name('scanner.claim');
    Route::resource('mustahiqs', MustahiqController::class);
    Route::resource('rabs', RabController::class);
    Route::resource('settings', SettingController::class);
    Route::resource('panitias', App\Http\Controllers\PanitiaController::class);
});

require __DIR__.'/auth.php';
