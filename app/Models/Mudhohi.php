<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Mudhohi extends Model
{
    use HasFactory;
    
    protected $fillable = ['name', 'address', 'contact', 'cow_id', 'group_number', 'qr_code', 'year'];
    
    public function cow()
    {
        return $this->belongsTo(Cow::class);
    }
}
