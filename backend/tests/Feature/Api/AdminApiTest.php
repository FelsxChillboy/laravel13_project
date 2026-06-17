<?php

namespace Tests\Feature\Api;

use App\Models\Category;
use App\Models\Contact;
use App\Models\Gallery;
use App\Models\News;
use App\Models\Profile;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Tests\TestCase;

class AdminApiTest extends TestCase
{
    use RefreshDatabase;

    private function adminToken(): string
    {
        $user = User::factory()->create(['is_admin' => true]);
        return $user->createToken('test-token')->plainTextToken;
    }

    private function nonAdminToken(): string
    {
        $user = User::factory()->create(['is_admin' => false]);
        return $user->createToken('test-token')->plainTextToken;
    }

    private function authHeaders(string $token): array
    {
        return ['Authorization' => 'Bearer ' . $token];
    }

    public function test_dashboard_requires_admin(): void
    {
        $response = $this->getJson('/api/admin/dashboard');
        $response->assertStatus(401);

        $response = $this->withHeaders($this->authHeaders($this->nonAdminToken()))
            ->getJson('/api/admin/dashboard');
        $response->assertStatus(403);
    }

    public function test_dashboard_returns_stats(): void
    {
        $response = $this->withHeaders($this->authHeaders($this->adminToken()))
            ->getJson('/api/admin/dashboard');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'success',
                'data' => [
                    'total_berita', 'total_gallery',
                    'pesan_belum_dibaca', 'total_pesan',
                    'berita_terbaru', 'pesan_terbaru',
                ],
            ]);
    }

    public function test_admin_can_manage_news(): void
    {
        $headers = $this->authHeaders($this->adminToken());

        // Create
        $response = $this->withHeaders($headers)->postJson('/api/admin/news', [
            'judul' => 'Berita Baru',
            'konten' => 'Konten berita',
            'status' => 'draft',
        ]);

        $response->assertStatus(201)
            ->assertJson(['success' => true]);

        // List
        $response = $this->withHeaders($headers)->getJson('/api/admin/news');
        $response->assertStatus(200);
        $this->assertCount(1, $response->json('data'));

        // Get single
        $newsId = $response->json('data.0.id');
        $response = $this->withHeaders($headers)->getJson("/api/admin/news/{$newsId}");
        $response->assertStatus(200);

        // Update
        $response = $this->withHeaders($headers)->putJson("/api/admin/news/{$newsId}", [
            'judul' => 'Berita Diupdate',
            'konten' => 'Konten diupdate',
            'status' => 'published',
        ]);
        $response->assertStatus(200);

        // Delete
        $response = $this->withHeaders($headers)->deleteJson("/api/admin/news/{$newsId}");
        $response->assertStatus(200);
    }

    public function test_admin_can_manage_categories(): void
    {
        $headers = $this->authHeaders($this->adminToken());

        // Create
        $response = $this->withHeaders($headers)->postJson('/api/admin/categories', [
            'nama' => 'Teknologi',
        ]);
        $response->assertStatus(201);

        // List
        $response = $this->withHeaders($headers)->getJson('/api/admin/categories');
        $response->assertStatus(200);
        $this->assertCount(1, $response->json('data'));

        // Update
        $catId = $response->json('data.0.id');
        $response = $this->withHeaders($headers)->putJson("/api/admin/categories/{$catId}", [
            'nama' => 'Teknologi Updated',
        ]);
        $response->assertStatus(200);

        // Delete
        $response = $this->withHeaders($headers)->deleteJson("/api/admin/categories/{$catId}");
        $response->assertStatus(200);
    }

    public function test_admin_can_manage_galleries(): void
    {
        if (!function_exists('imagecreatetruecolor')) {
            $this->markTestSkipped('GD extension is not installed.');
        }

        $headers = $this->authHeaders($this->adminToken());

        $file = UploadedFile::fake()->image('photo.jpg');
        $response = $this->withHeaders($headers)->post('/api/admin/galleries', [
            'judul' => 'Foto Kegiatan',
            'gambar' => $file,
        ]);
        $response->assertStatus(201);

        $response = $this->withHeaders($headers)->getJson('/api/admin/galleries');
        $response->assertStatus(200);
        $this->assertCount(1, $response->json('data'));
    }

    public function test_admin_can_manage_contacts(): void
    {
        Contact::factory()->count(3)->create();
        $headers = $this->authHeaders($this->adminToken());

        // List
        $response = $this->withHeaders($headers)->getJson('/api/admin/contacts');
        $response->assertStatus(200);
        $this->assertCount(3, $response->json('data'));

        // Show (marks as read)
        $contactId = $response->json('data.0.id');
        $response = $this->withHeaders($headers)->getJson("/api/admin/contacts/{$contactId}");
        $response->assertStatus(200);
        $this->assertTrue($response->json('data.is_read'));

        // Delete
        $response = $this->withHeaders($headers)->deleteJson("/api/admin/contacts/{$contactId}");
        $response->assertStatus(200);
    }

    public function test_admin_can_update_profile(): void
    {
        Profile::factory()->create();
        $headers = $this->authHeaders($this->adminToken());

        $response = $this->withHeaders($headers)->postJson('/api/admin/profile', [
            'nama_organisasi' => 'Organisasi Baru',
            'visi' => 'Visi baru',
            'misi' => 'Misi baru',
            'alamat' => 'Alamat baru',
            'email' => 'email@org.com',
            'telepon' => '08123456789',
        ]);

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'data' => ['nama_organisasi' => 'Organisasi Baru'],
            ]);
    }

    public function test_admin_can_view_profile(): void
    {
        Profile::factory()->create([
            'nama_organisasi' => 'Organisasi Saya',
        ]);
        $headers = $this->authHeaders($this->adminToken());

        $response = $this->withHeaders($headers)->getJson('/api/admin/profile');

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'data' => ['nama_organisasi' => 'Organisasi Saya'],
            ]);
    }
}
