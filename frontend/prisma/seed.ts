import { PrismaClient, UserRole } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Create admin user
  const adminPassword = await bcrypt.hash('password', 12)
  await prisma.user.upsert({
    where: { email: 'admin@pmii.or.id' },
    update: {},
    create: {
      name: 'Admin PMII',
      email: 'admin@pmii.or.id',
      password: adminPassword,
      role: UserRole.ADMIN,
    },
  })

  // Create regular user
  await prisma.user.upsert({
    where: { email: 'kader@pmii.or.id' },
    update: {},
    create: {
      name: 'Kader PMII',
      email: 'kader@pmii.or.id',
      password: adminPassword,
      role: UserRole.USER,
    },
  })

  console.log('Users created.')

  // Create categories
  const categories = ['Kegiatan', 'Pengumuman', 'Prestasi', 'Artikel']
  for (const nama of categories) {
    const slug = nama.toLowerCase().replace(/\s+/g, '-')
    await prisma.category.upsert({
      where: { slug },
      update: {},
      create: { nama, slug },
    })
  }

  console.log('Categories created.')

  // Create profile
  await prisma.profile.upsert({
    where: { id: 1 },
    update: {},
    create: {
      namaOrganisasi: 'PMII — Pergerakan Mahasiswa Islam Indonesia',
      visi: 'Terwujudnya kader PMII yang beriman, berilmu, berakhlaqul karimah, serta mampu mengemban amanah risalah Islamiyah untuk kejayaan bangsa dan negara.',
      misi: [
        '- Membentuk kader yang memiliki integritas keislaman dan keilmuan',
        '- Mengembangkan potensi intelektual dan kepemimpinan mahasiswa',
        '- Mendorong pengabdian masyarakat sebagai implementasi tridharma perguruan tinggi',
        '- Memperkuat jaringan pergerakan mahasiswa Islam di tingkat nasional dan internasional',
      ].join('\n'),
      sejarah: 'PMII (Pergerakan Mahasiswa Islam Indonesia) didirikan pada tanggal 17 April 1960 di Surabaya. Berawal dari keprihatinan para mahasiswa terhadap kondisi bangsa, PMII lahir sebagai wadah perjuangan mahasiswa Islam yang berlandaskan Ahlussunnah wal Jamaah. Organisasi ini telah melahirkan banyak tokoh nasional dan terus berkontribusi dalam pembangunan bangsa melalui kaderisasi intelektual dan pengabdian masyarakat.',
      alamat: 'Jl. Pemuda No. 123, Jakarta Pusat',
      email: 'info@pmii.or.id',
      telepon: '(021) 1234-5678',
    },
  })

  console.log('Profile created.')
  console.log('Seeding complete!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
