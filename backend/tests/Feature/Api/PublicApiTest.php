<?php

namespace Tests\Feature\Api;

use App\Models\Category;
use App\Models\Contact;
use App\Models\Gallery;
use App\Models\News;
use App\Models\Profile;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PublicApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_home_endpoint_returns_data(): void
    {
        News::factory()->count(3)->create(['status' => 'published']);
        Gallery::factory()->count(2)->create();

        $response = $this->getJson('/api/');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'success',
                'data' => ['berita_terbaru', 'gallery_terbaru'],
            ]);
    }

    public function test_news_list_is_paginated(): void
    {
        News::factory()->count(15)->create(['status' => 'published']);

        $response = $this->getJson('/api/news');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'success',
                'data',
                'meta' => ['page', 'per_page', 'total', 'total_pages'],
            ]);
    }

    public function test_news_can_be_filtered_by_category(): void
    {
        $category = Category::factory()->create();
        News::factory()->count(3)->create([
            'kategori_id' => $category->id,
            'status' => 'published',
        ]);
        News::factory()->count(2)->create(['status' => 'published']);

        $response = $this->getJson('/api/news?kategori=' . $category->slug);

        $response->assertStatus(200);
        $this->assertCount(3, $response->json('data'));
    }

    public function test_news_can_be_searched(): void
    {
        News::factory()->create(['judul' => 'Berita Pemrograman', 'status' => 'published']);
        News::factory()->create(['judul' => 'Berita Lainnya', 'status' => 'published']);

        $response = $this->getJson('/api/news?cari=Pemrograman');

        $response->assertStatus(200);
        $this->assertCount(1, $response->json('data'));
    }

    public function test_single_news_by_slug(): void
    {
        $news = News::factory()->create([
            'slug' => 'berita-pertama',
            'status' => 'published',
        ]);

        $response = $this->getJson('/api/news/berita-pertama');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'success',
                'data' => ['news', 'related'],
            ]);
    }

    public function test_single_news_returns_404_for_invalid_slug(): void
    {
        $response = $this->getJson('/api/news/tidak-ada');

        $response->assertStatus(404);
    }

    public function test_galleries_endpoint(): void
    {
        Gallery::factory()->count(5)->create();

        $response = $this->getJson('/api/galleries');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'success',
                'data',
                'meta' => ['page', 'per_page', 'total', 'total_pages'],
            ]);
    }

    public function test_profile_endpoint(): void
    {
        Profile::factory()->create([
            'nama_organisasi' => 'Test Organisasi',
        ]);

        $response = $this->getJson('/api/profile');

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'data' => ['nama_organisasi' => 'Test Organisasi'],
            ]);
    }

    public function test_contact_submission(): void
    {
        $response = $this->postJson('/api/contacts', [
            'nama' => 'John Doe',
            'email' => 'john@example.com',
            'subjek' => 'Test Subjek',
            'pesan' => 'Test pesan.',
        ]);

        $response->assertStatus(201)
            ->assertJson(['success' => true]);
    }

    public function test_contact_submission_validates_required_fields(): void
    {
        $response = $this->postJson('/api/contacts', []);

        $response->assertStatus(422);
    }
}
