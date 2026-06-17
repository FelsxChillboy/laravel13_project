<?php

namespace Database\Seeders;

use App\Models\News;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        $this->call([
            ProfileSeeder::class,
            CategorySeeder::class,
        ]);

        User::create([
            'name' => 'Admin PMII',
            'email' => 'admin@pmii.or.id',
            'password' => bcrypt('password'),
            'is_admin' => true,
        ]);

        User::create([
            'name' => 'Kader PMII',
            'email' => 'kader@pmii.or.id',
            'password' => bcrypt('password'),
            'is_admin' => false,
        ]);

        $this->call(GallerySeeder::class);

        News::factory(20)->create();
    }
}
