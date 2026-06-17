<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class LegalProduct extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'judul', 'deskripsi', 'link', 'status', 'published_at',
    ];

    protected function casts(): array
    {
        return [
            'published_at' => 'datetime',
        ];
    }

    public function scopePublished($query)
    {
        return $query->where('status', 'published');
    }

    public function scopeTerbaru($query)
    {
        return $query->orderBy('published_at', 'desc');
    }

    public function isPublished(): bool
    {
        return $this->status === 'published';
    }

    public function publish(): void
    {
        $this->status = 'published';
        if (!$this->published_at) {
            $this->published_at = now();
        }
    }
}
