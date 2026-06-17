<?php

namespace App\Models;

use App\Enums\NewsStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class News extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'judul', 'slug', 'konten', 'excerpt', 'gambar',
        'kategori_id', 'penulis', 'status', 'published_at',
    ];

    protected function casts(): array
    {
        return [
            'published_at' => 'datetime',
            'status' => NewsStatus::class,
        ];
    }

    public function kategori()
    {
        return $this->belongsTo(Category::class, 'kategori_id');
    }

    public function scopePublished($query)
    {
        return $query->where('status', NewsStatus::PUBLISHED);
    }

    public function scopeTerbaru($query)
    {
        return $query->orderBy('published_at', 'desc');
    }

    public function isPublished(): bool
    {
        return $this->status === NewsStatus::PUBLISHED;
    }

    public function publish(): void
    {
        $this->status = NewsStatus::PUBLISHED;
        if (!$this->published_at) {
            $this->published_at = now();
        }
    }
}
