<?php

namespace Database\Seeders;

use App\Models\Profile;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProfileSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        Profile::create([
            'nama_organisasi' => 'PMII — Pergerakan Mahasiswa Islam Indonesia',
            'visi' => 'Terwujudnya kader PMII yang beriman, berilmu, berakhlaqul karimah, serta mampu mengemban amanah risalah Islamiyah untuk kejayaan bangsa dan negara.',
            'misi' => implode("\n", [
                '- Membentuk kader yang memiliki integritas keislaman dan keilmuan',
                '- Mengembangkan potensi intelektual dan kepemimpinan mahasiswa',
                '- Mendorong pengabdian masyarakat sebagai implementasi tridharma perguruan tinggi',
                '- Memperkuat jaringan pergerakan mahasiswa Islam di tingkat nasional dan internasional',
            ]),
            'sejarah' => 'PMII (Pergerakan Mahasiswa Islam Indonesia) didirikan pada tanggal 17 April 1960 di Surabaya. Berawal dari keprihatinan para mahasiswa terhadap kondisi bangsa, PMII lahir sebagai wadah perjuangan mahasiswa Islam yang berlandaskan Ahlussunnah wal Jamaah. Organisasi ini telah melahirkan banyak tokoh nasional dan terus berkontribusi dalam pembangunan bangsa melalui kaderisasi intelektual dan pengabdian masyarakat.',
            'alamat' => 'Jl. Pemuda No. 123, Jakarta Pusat',
            'email' => 'info@pmii.or.id',
            'telepon' => '(021) 1234-5678',
        ]);
    }
}
