<?php

namespace App\Http\Controllers;

use App\Models\Mudhohi;
use Illuminate\Http\Request;

class MudhohiController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $activeYear = \App\Models\Setting::where('key', 'active_year')->value('value') ?? date('Y');
        $mudhohis = Mudhohi::with('cow')->where('year', $activeYear)->get();
        $cows = \App\Models\Cow::where('year', $activeYear)->get();
        return inertia('Mudhohis/Index', compact('mudhohis', 'activeYear', 'cows'));
    }

    public function create() { }

    public function store(Request $request)
    {
        $request->validate(['name' => 'required', 'year' => 'required|integer']);
        $mudhohi = Mudhohi::create($request->all());

        if ($mudhohi->contact) {
            $message = "Assalamu'alaikum Bpk/Ibu *{$mudhohi->name}*,\n\nTerima kasih telah mendaftar sebagai peserta Qurban (Mudhohi) tahun {$mudhohi->year} di Masjid Al-Ikhlas.\nID Pendaftaran Anda: MUDHOHI-{$mudhohi->id}\n\nSemoga amal ibadah qurban Anda diterima oleh Allah SWT. Amin.";
            \App\Services\FonnteService::sendMessage($mudhohi->contact, $message);
        }

        return back()->with('success', 'Mudhohi berhasil ditambahkan.');
    }

    public function show(Mudhohi $mudhohi) { }

    public function edit(Mudhohi $mudhohi) { }

    public function update(Request $request, Mudhohi $mudhohi)
    {
        $mudhohi->update($request->all());
        return back()->with('success', 'Mudhohi berhasil diupdate.');
    }

    public function destroy(Mudhohi $mudhohi)
    {
        $mudhohi->delete();
        return back()->with('success', 'Mudhohi dihapus.');
    }
}
