<?php

namespace Database\Factories;

use App\Enums\NewsStatus;
use App\Models\Category;
use App\Models\News;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<News>
 */
class NewsFactory extends Factory
{
    protected $model = News::class;

    public function definition(): array
    {
        $judul = fake()->sentence(6, false);
        return [
            'judul' => $judul,
            'slug' => \Illuminate\Support\Str::slug($judul) . '-' . fake()->unique()->randomNumber(5),
            'konten' => fake()->paragraphs(10, true),
            'excerpt' => fake()->paragraph(2),
            'kategori_id' => Category::factory(),
            'penulis' => fake()->name(),
            'status' => NewsStatus::PUBLISHED,
            'published_at' => fake()->dateTimeBetween('-6 months', 'now'),
        ];
    }
}
