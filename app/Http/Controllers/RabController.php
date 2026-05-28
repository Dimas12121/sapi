<?php

namespace App\Http\Controllers;

use App\Models\Rab;
use Illuminate\Http\Request;

class RabController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $activeYear = \App\Models\Setting::where('key', 'active_year')->value('value') ?? date('Y');
        $rabs = Rab::where('year', $activeYear)->get();
        return inertia('Rabs/Index', compact('rabs', 'activeYear'));
    }

    public function create() { }

    public function store(Request $request)
    {
        $request->validate(['description' => 'required', 'amount' => 'required|numeric', 'type' => 'required', 'year' => 'required|integer']);
        Rab::create($request->all());
        return back()->with('success', 'RAB berhasil ditambahkan.');
    }

    public function show(Rab $rab) { }

    public function edit(Rab $rab) { }

    public function update(Request $request, Rab $rab)
    {
        $rab->update($request->all());
        return back()->with('success', 'RAB diupdate.');
    }

    public function destroy(Rab $rab)
    {
        $rab->delete();
        return back()->with('success', 'RAB dihapus.');
    }
}
