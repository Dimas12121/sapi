<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Cow extends Model
{
    use HasFactory;
    
    protected $fillable = ['name', 'weight', 'group', 'price', 'status', 'year'];
}
