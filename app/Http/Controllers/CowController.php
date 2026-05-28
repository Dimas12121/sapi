<?php

namespace App\Http\Controllers;

use App\Models\Cow;
use Illuminate\Http\Request;

class CowController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $activeYear = \App\Models\Setting::where('key', 'active_year')->value('value') ?? date('Y');
        $cows = Cow::where('year', $activeYear)->get();
        return inertia('Cows/Index', compact('cows', 'activeYear'));
    }

    public function create() { }

    public function store(Request $request)
    {
        $request->validate(['name' => 'required', 'weight' => 'nullable|numeric', 'group' => 'nullable', 'price' => 'nullable|numeric', 'year' => 'required|integer']);
        Cow::create($request->all());
        return back()->with('success', 'Sapi berhasil ditambahkan.');
    }

    public function show(Cow $cow) { }

    public function edit(Cow $cow) { }

    public function update(Request $request, Cow $cow)
    {
        $oldStatus = $cow->status;
        $cow->update($request->all());

        if ($request->has('status') && $request->status !== $oldStatus) {
            // Find all mudhohi linked to this cow
            $mudhohis = \App\Models\Mudhohi::where('cow_id', $cow->id)
                ->whereNotNull('contact')
                ->get();

            foreach ($mudhohis as $mudhohi) {
                $message = "Assalamu'alaikum Bpk/Ibu *{$mudhohi->name}*,\n\nPemberitahuan dari Panitia Qurban Masjid Al-Ikhlas.\n\nAlhamdulillah, hewan qurban Anda (Sapi Kelompok {$mudhohi->group_number}) saat ini telah masuk pada tahap: *{$cow->status}*.\n\nTerima kasih, semoga berkah.";
                \App\Services\FonnteService::sendMessage($mudhohi->contact, $message);
            }
        }

        return back()->with('success', 'Status sapi berhasil diupdate.');
    }

    public function destroy(Cow $cow)
    {
        $cow->delete();
        return back()->with('success', 'Sapi dihapus.');
    }
}
