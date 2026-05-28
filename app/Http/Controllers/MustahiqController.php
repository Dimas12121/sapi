<?php

namespace App\Http\Controllers;

use App\Models\Mustahiq;
use Illuminate\Http\Request;

class MustahiqController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $activeYear = \App\Models\Setting::where('key', 'active_year')->value('value') ?? date('Y');
        $mustahiqs = Mustahiq::where('year', $activeYear)->get();
        return inertia('Mustahiqs/Index', compact('mustahiqs', 'activeYear'));
    }

    public function create() { }

    public function store(Request $request)
    {
        $request->validate(['name' => 'required', 'year' => 'required|integer']);
        Mustahiq::create($request->all());
        return back()->with('success', 'Mustahiq berhasil ditambahkan.');
    }

    public function show(Mustahiq $mustahiq) { }

    public function edit(Mustahiq $mustahiq) { }

    public function update(Request $request, Mustahiq $mustahiq)
    {
        $mustahiq->update($request->all());
        return back()->with('success', 'Mustahiq diupdate.');
    }

    public function destroy(Mustahiq $mustahiq)
    {
        $mustahiq->delete();
        return back()->with('success', 'Mustahiq dihapus.');
    }

    public function import(Request $request)
    {
        $request->validate([
            'data' => 'required|array',
            'data.*.name' => 'required|string',
            'data.*.rt_rw' => 'nullable|string',
            'year' => 'required|integer',
        ]);

        $year = $request->year;
        $insertData = [];

        foreach ($request->data as $row) {
            $insertData[] = [
                'name' => $row['name'],
                'rt_rw' => $row['rt_rw'] ?? null,
                'status' => 'Pending',
                'year' => $year,
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }

        Mustahiq::insert($insertData);

        return back()->with('success', count($insertData) . ' data Mustahiq berhasil diimport.');
    }

    public function scanner()
    {
        $activeYear = \App\Models\Setting::where('key', 'active_year')->value('value') ?? date('Y');
        // Get recent claims for history
        $recentClaims = Mustahiq::where('year', $activeYear)
            ->where('status', 'Claimed')
            ->orderBy('updated_at', 'desc')
            ->take(5)
            ->get();
            
        return inertia('Scanner/Index', compact('activeYear', 'recentClaims'));
    }

    public function claim(Request $request)
    {
        $request->validate(['unique_id' => 'required|string']);
        $uniqueId = $request->unique_id;

        // format is "M-123"
        $id = str_replace('M-', '', strtoupper($uniqueId));

        $mustahiq = Mustahiq::find($id);

        if (!$mustahiq) {
            return back()->withErrors(['message' => 'Kupon tidak ditemukan atau tidak valid.']);
        }

        if ($mustahiq->status === 'Claimed') {
            return back()->withErrors(['message' => "Kupon ini SUDAH DIGUNAKAN oleh {$mustahiq->name} pada {$mustahiq->updated_at}."]);
        }

        $mustahiq->update(['status' => 'Claimed']);

        return back()->with('success', "Berhasil! Daging diserahkan kepada: {$mustahiq->name} ({$mustahiq->rt_rw})");
    }
}
