<?php

namespace Database\Factories;

use App\Models\Contact;
use Illuminate\Database\Eloquent\Factories\Factory;

class ContactFactory extends Factory
{
    protected $model = Contact::class;

    public function definition(): array
    {
        return [
            'nama' => fake()->name(),
            'email' => fake()->email(),
            'subjek' => fake()->sentence(),
            'pesan' => fake()->paragraph(),
            'is_read' => false,
        ];
    }
}
