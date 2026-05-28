<?php

namespace App\Services;

use App\Models\Setting;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class FonnteService
{
    /**
     * Send a WhatsApp message using Fonnte API.
     *
     * @param string $target Phone number(s) (comma separated for multiple)
     * @param string $message The message body
     * @return bool
     */
    public static function sendMessage(string $target, string $message): bool
    {
        $token = Setting::where('key', 'fonnte_token')->value('value');

        if (!$token) {
            Log::warning('Fonnte token not configured. Skipping WhatsApp message.');
            return false;
        }

        try {
            $response = Http::withHeaders([
                'Authorization' => $token,
            ])->post('https://api.fonnte.com/send', [
                'target' => $target,
                'message' => $message,
                'countryCode' => '62', // Default Indonesia
            ]);

            if ($response->successful()) {
                Log::info("Fonnte success to {$target}");
                return true;
            }

            Log::error("Fonnte error to {$target}: " . $response->body());
            return false;
        } catch (\Exception $e) {
            Log::error("Fonnte exception: " . $e->getMessage());
            return false;
        }
    }
}
