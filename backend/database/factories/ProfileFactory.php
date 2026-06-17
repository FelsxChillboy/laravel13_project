<?php

namespace Database\Factories;

use App\Models\Profile;
use Illuminate\Database\Eloquent\Factories\Factory;

class ProfileFactory extends Factory
{
    protected $model = Profile::class;

    public function definition(): array
    {
        return [
            'nama_organisasi' => fake()->company(),
            'visi' => fake()->paragraph(),
            'misi' => fake()->paragraph(),
            'sejarah' => fake()->paragraphs(3, true),
            'alamat' => fake()->address(),
            'email' => fake()->companyEmail(),
            'telepon' => fake()->phoneNumber(),
            'logo' => null,
            'favicon' => null,
        ];
    }
}
