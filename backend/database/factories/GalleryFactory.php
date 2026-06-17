<?php

namespace Database\Factories;

use App\Models\Gallery;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Gallery>
 */
class GalleryFactory extends Factory
{
    protected $model = Gallery::class;

    public function definition(): array
    {
        return [
            'judul' => fake()->sentence(3, false),
            'deskripsi' => fake()->paragraph(),
            'gambar' => 'galleries/placeholder.jpg',
            'is_featured' => fake()->boolean(20),
        ];
    }
}
