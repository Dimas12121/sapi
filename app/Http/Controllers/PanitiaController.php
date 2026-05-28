<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Setting;

class PanitiaController extends Controller
{
    public function index()
    {
        $activeYear = Setting::where('key', 'active_year')->value('value') ?? date('Y');
        $panitias = User::all();

        return Inertia::render('Panitias/Index', [
            'panitias' => $panitias,
            'activeYear' => $activeYear,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8',
            'role' => 'required|string',
        ]);

        User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => bcrypt($request->password),
            'role' => $request->role,
        ]);

        return redirect()->back()->with('success', 'Panitia berhasil ditambahkan.');
    }

    public function update(Request $request, User $panitia)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,' . $panitia->id,
            'role' => 'required|string',
        ]);

        $panitia->update([
            'name' => $request->name,
            'email' => $request->email,
            'role' => $request->role,
        ]);

        if ($request->filled('password')) {
            $panitia->update(['password' => bcrypt($request->password)]);
        }

        return redirect()->back()->with('success', 'Panitia berhasil diupdate.');
    }

    public function destroy(User $panitia)
    {
        $panitia->delete();
        return redirect()->back()->with('success', 'Panitia berhasil dihapus.');
    }
}
