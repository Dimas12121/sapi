<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Mustahiq extends Model
{
    use HasFactory;
    
    protected $fillable = ['name', 'rt_rw', 'session_time', 'qr_code', 'status', 'year'];
}
