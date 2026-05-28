<?php

namespace App\Console\Commands;

use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('qurban:import-patungan')]
#[Description('Import data patungan Sapi dan Domba/Kambing')]
class ImportPatungan extends Command
{
    /**
     * Execute the console command.
     */
    public function handle()
    {
        $year = \App\Models\Setting::where('key', 'active_year')->value('value') ?? date('Y');

        $sapis = [
            1 => [
                "Pa Supandi Pinus",
                "Pa Saman Amarilis",
                "Abu Yasser Mahoni",
                "Abu Ubaid Hijau",
                "Pa Nur Asnawi Pinus",
                "H.Rustam /Pinus",
                "Abdullah Jonggol"
            ],
            2 => [
                "Pa Rozi Menteng",
                "Pa Surahman Yulianto Agave",
                "Pa Lukas Aster",
                "Pa Heri Irawan Belafonte",
                "Pa Harmono Alamanda",
                "Pa Choirul Syafrie Bkt Bunga",
                "Catur Rio Jasmine"
            ],
            3 => [
                "Abu Meiza Alamanda",
                "Pa Alkaf Bunga",
                "Ibu Merry Meriam Bunga",
                "Ibu Emma Fatimah Aster",
                "Ade Permana Aster",
                "Pa Sutarto Bkt Bunga",
                "Endang Hidayat Menteng"
            ],
            4 => [
                "Keluarga Haryadi Budi Kuncoro Bin Siswondo Bukit Bunga"
            ]
        ];

        $kambings = [
            "Pa Zulfikar Anas Alamanda",
            "Pa Didi Q Pinus",
            "Abu Azmi Hijau",
            "Abdullah Cempaka",
            "Abdullah Cempaka",
            "Pa Hermanto Rasamala",
            "Abdullah  Angsana",
            "Setyo Adi Nugroho Harvest",
            "Nur Indah Natalia Citra Indah",
            "Pa Edi Heliconia",
            "Pa Andiko Agave",
            "Muhammad Lutfi Aster",
            "Jajat M Vignolia",
            "Fadhal Salvia",
            "Firdaus Bunga",
            "Siti Maryanti binti Suwardan Alamanda",
            "Gilang Tegar bin Sachroni Alamanda",
            "Zakaria Alamanda",
            "Irawan Ardianto Menteng",
            "Abu Galur",
            "Pa Darman Bkt Bunga",
            "Pa Darman Bkt Bunga",
            "Pa Darman Bkt Bunga",
            "Pa Darman Bkt Bunga",
            "Abu Qania Bunga",
            "Aries Raflesia",
            "Nastono Rosella",
            "Sugianto Bunga",
            "Aji P Bunga",
            "Hendra Aster",
            "Enggar Alamanda",
            "Abu Zaid Gardenia",
            "Sanny Sanjaya Menteng",
            "Naulia Adam K Bunga",
            "Taufik Akasia",
            "Sugeng K Angsana",
            "Sukirmin Haryanto Widelia",
            "Hilmanie Ramadhan Gladiola",
            "Abu Ramadhan Chrysant"
        ];

        $this->info("Menghapus data Mudhohi & Sapi yang lama...");
        \App\Models\Mudhohi::query()->delete();
        \App\Models\Cow::query()->delete();

        $this->info("Importing Sapi...");
        foreach ($sapis as $groupNumber => $mudhohis) {
            $cow = \App\Models\Cow::create([
                'name' => 'Sapi Kelompok ' . $groupNumber,
                'group' => 'S' . $groupNumber,
                'year' => $year,
                'status' => 'Pending'
            ]);
            foreach ($mudhohis as $m) {
                \App\Models\Mudhohi::create([
                    'name' => trim($m),
                    'group_number' => 'S' . $groupNumber,
                    'year' => $year,
                    'cow_id' => $cow->id
                ]);
            }
        }

        $this->info("Importing Domba/Kambing...");
        $dombaCount = 1;
        foreach ($kambings as $m) {
            $cow = \App\Models\Cow::create([
                'name' => 'Domba/Kambing ' . $dombaCount,
                'group' => 'D' . $dombaCount,
                'year' => $year,
                'status' => 'Pending'
            ]);
            \App\Models\Mudhohi::create([
                'name' => trim($m),
                'group_number' => 'D' . $dombaCount,
                'year' => $year,
                'cow_id' => $cow->id
            ]);
            $dombaCount++;
        }

        $this->info("Data import completed successfully!");
    }
}
