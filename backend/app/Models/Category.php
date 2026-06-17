<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Category extends Model
{
    use HasFactory;

    protected $fillable = ['nama', 'slug'];

    public function news()
    {
        return $this->hasMany(News::class, 'kategori_id');
    }
}
