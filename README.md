# Website Organisasi

Website profil organisasi berbasis monorepo dengan **Next.js 14** (frontend) dan **Laravel 13** (backend API).

## Tech Stack

| Frontend | Backend | Database |
|----------|---------|----------|
| Next.js 14 (App Router) | Laravel 13 | PostgreSQL |
| TypeScript | PHP 8.3 | |
| Tailwind CSS 4 | Sanctum Auth | |
| TanStack Query | Eloquent ORM | |
| Zustand | | |
| shadcn/ui | | |

## Fitur

- **Berita** — Publikasi artikel dengan kategori, slug, dan pagination
- **Galeri** — Foto dengan lightbox viewer
- **Profil Organisasi** — Informasi dan visi-misi organisasi
- **Kontak** — Form kontak publik dengan penyimpanan
- **Admin Panel** — Dashboard, CRUD berita/kategori/galeri/kontak/profil
- **Autentikasi** — Login via Laravel Sanctum (token-based)
- **Dark Mode** — Dukungan tema gelap/terang

## Prerequisites

- PHP 8.3+
- Composer
- Node.js 20+
- PostgreSQL
- Redis (opsional)

## Setup & Instalasi

```bash
# 1. Clone repository
git clone <repo-url>
cd website-organisasi

# 2. Setup backend
cp backend/.env.example backend/.env
# Edit backend/.env sesuai konfigurasi database PostgreSQL Anda
cd backend
composer install
php artisan key:generate
php artisan migrate
php artisan storage:link
cd ..

# 3. Setup frontend
cp frontend/.env.example frontend/.env.local
cd frontend
npm install
cd ..

# 4. Jalankan development
npm run dev
# Backend: http://localhost:8000
# Frontend: http://localhost:3000
```

## Struktur Project

```
website-organisasi/
├── frontend/                # Next.js 14 App Router
│   ├── app/
│   │   ├── (admin)/         # Admin dashboard (protected)
│   │   ├── berita/          # Halaman berita publik
│   │   ├── gallery/         # Halaman galeri
│   │   ├── profil/          # Halaman profil organisasi
│   │   ├── kontak/          # Halaman kontak
│   │   └── login/           # Halaman login
│   ├── components/
│   │   ├── layout/          # Navbar, Footer, AdminLayout
│   │   ├── shared/          # WhatsAppButton, PageHero, dll
│   │   └── ui/              # shadcn/ui components
│   ├── lib/                 # API client, validasi, utility
│   └── stores/              # Zustand auth store
│
└── backend/                 # Laravel 13 API
    ├── app/Http/Controllers/
    │   ├── Api/             # Public endpoints
    │   ├── Admin/           # Admin CRUD endpoints
    │   └── Auth/            # Sanctum auth
    ├── app/Models/          # Eloquent models
    ├── database/migrations/ # Database schema
    └── routes/
        ├── api.php          # API routes
        └── auth.php         # Auth routes
```

## API Endpoints

### Public
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/` | Homepage |
| GET | `/api/profile` | Profil organisasi |
| GET | `/api/news` | Daftar berita |
| GET | `/api/news/{slug}` | Detail berita |
| GET | `/api/galleries` | Daftar galeri |
| POST | `/api/contacts` | Kirim pesan kontak |
| POST | `/api/login` | Login |

### Admin (memerlukan token)
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/admin/dashboard` | Statistik dashboard |
| CRUD | `/api/admin/news` | Manajemen berita |
| CRUD | `/api/admin/categories` | Manajemen kategori |
| CRUD | `/api/admin/galleries` | Manajemen galeri |
| GET/DELETE | `/api/admin/contacts` | Kelola pesan kontak |
| GET/POST | `/api/admin/profile` | Edit profil |

## Deployment

```bash
# Build frontend
npm run build

# Production serve backend
cd backend && php artisan serve --host=0.0.0.0 --port=8000
```

## Lisensi

MIT
