<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Profile extends Model
{
    use HasFactory;

    protected $fillable = [
        'nama_organisasi', 'visi', 'misi', 'sejarah',
        'alamat', 'email', 'telepon', 'logo', 'favicon',
    ];
}
