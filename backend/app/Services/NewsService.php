<?php

namespace App\Services;

use App\Enums\NewsStatus;
use App\Models\News;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class NewsService
{
    public function listPublished(int $perPage = 9): \Illuminate\Contracts\Pagination\LengthAwarePaginator
    {
        return News::published()->terbaru()->paginate($perPage);
    }

    public function listAll(int $perPage = 10): \Illuminate\Contracts\Pagination\LengthAwarePaginator
    {
        return News::with('kategori')->latest()->paginate($perPage);
    }

    public function findBySlug(string $slug): ?News
    {
        return News::published()->where('slug', $slug)->first();
    }

    public function findRelated(News $news, int $limit = 3): \Illuminate\Database\Eloquent\Collection
    {
        return News::published()
            ->where('kategori_id', $news->kategori_id)
            ->where('id', '!=', $news->id)
            ->terbaru()
            ->take($limit)
            ->get();
    }

    public function create(array $data, ?UploadedFile $gambar = null): News
    {
        $data['slug'] = $this->makeUniqueSlug($data['judul']);

        if ($gambar) {
            $data['gambar'] = $gambar->store('news', 'public');
        }

        if (($data['status'] ?? null) === NewsStatus::PUBLISHED->value) {
            $data['published_at'] = now();
        }

        return News::create($data);
    }

    public function update(News $news, array $data, ?UploadedFile $gambar = null): News
    {
        $data['slug'] = $this->makeUniqueSlug($data['judul'], $news->id);

        if ($gambar) {
            if ($news->gambar) {
                Storage::disk('public')->delete($news->gambar);
            }
            $data['gambar'] = $gambar->store('news', 'public');
        }

        if (($data['status'] ?? null) === NewsStatus::PUBLISHED->value && !$news->published_at) {
            $data['published_at'] = now();
        }

        $news->update($data);
        return $news->fresh();
    }

    public function delete(News $news): void
    {
        if ($news->gambar) {
            Storage::disk('public')->delete($news->gambar);
        }

        $news->delete();
    }

    private function makeUniqueSlug(string $judul, ?int $ignoreId = null): string
    {
        $slug = Str::slug($judul);
        $original = $slug;
        $counter = 1;

        while (News::where('slug', $slug)->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))->exists()) {
            $slug = $original . '-' . $counter++;
        }

        return $slug;
    }
}
