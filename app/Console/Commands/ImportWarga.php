<?php

namespace App\Console\Commands;

use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('qurban:import-warga')]
#[Description('Copy data Mudhohi ke tabel Warga (Mustahiq)')]
class ImportWarga extends Command
{
    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info("Menyalin data Mudhohi ke daftar Mustahiq...");
        
        $mudhohis = \App\Models\Mudhohi::all();
        $count = 0;
        foreach ($mudhohis as $m) {
            \App\Models\Mustahiq::create([
                'name' => trim($m->name) . ' (Hak Mudhohi)',
                'rt_rw' => 'Hak Mudhohi',
                'session_time' => now(),
                'status' => 'Pending',
                'year' => $m->year
            ]);
            $count++;
        }
        
        $this->info("Berhasil menyalin {$count} data Hak Mudhohi ke daftar Warga!");
    }
}
