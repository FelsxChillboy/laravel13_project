<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = ['Kegiatan', 'Pengumuman', 'Prestasi', 'Artikel'];

        foreach ($categories as $nama) {
            Category::firstOrCreate(
                ['slug' => Str::slug($nama)],
                ['nama' => $nama, 'slug' => Str::slug($nama)]
            );
        }
    }
}
