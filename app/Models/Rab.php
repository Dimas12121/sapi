<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Rab extends Model
{
    use HasFactory;
    
    protected $fillable = ['description', 'amount', 'type', 'year'];
}
