
import { Project, Experience, Education, Skill, Language } from '@/types/portfolio';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const images = PlaceHolderImages;

export const PROJECTS: Project[] = [
  // DESIGN PROJECTS
  {
    id: 'd1',
    title: 'Bersih Bersama Cipayung',
    description: 'Identitas Visual & Desain Media Sosial untuk Komunitas Lingkungan.',
    thumbnail: '/project/bbc-design.jpg',
    techStack: ['Adobe Illustrator', 'Photoshop', 'Canva'],
    category: 'design',
    link: 'https://www.instagram.com/komunitas.bbc/'
  },
  {
    id: 'd2',
    title: 'Genre Cipayung',
    description: 'Konten Digital Kreatif untuk Forum GenRe Cipayung.',
    thumbnail: '/project/genre-design.jpg',
    techStack: ['Adobe Illustrator', 'Lightroom', 'Canva'],
    category: 'design',
    link: 'https://www.instagram.com/genrecipayung_/'
  },
  {
    id: 'd3',
    title: 'Koleksi Logo',
    description: 'Kumpulan berbagai proyek desain logo untuk organisasi lokal.',
    thumbnail: '/project/logo-project.jpg',
    techStack: ['Adobe Illustrator', 'Figma'],
    category: 'design'
  },
  // VIDEO PROJECTS
  {
    id: 'v1',
    title: 'Bersih Bersama Cipayung',
    description: 'Iklan Layanan Masyarakat: Edukasi Pengelolaan Sampah',
    thumbnail: '/project/bbc-video.jpg',
    techStack: ['Adobe Premiere', 'After Effects'],
    role: 'Sutradara',
    supportBy: ['MDMC', 'Plan Indonesia'],
    category: 'video',
    link: 'https://www.instagram.com/p/DKgeAS0pLff/'
  },
  {
    id: 'v2',
    title: 'Plan Indonesia',
    description: 'Video Animasi: Edukasi Mitigasi Bencana Alam',
    thumbnail: '/project/plan-video.jpg',
    techStack: ['Storyboarding', 'Creative Writing'],
    role: 'Ide Cerita',
    category: 'video',
    link: 'https://www.instagram.com/p/DAdqwvmv8wS/'
  },
  // WEB PROJECTS
  {
    id: 'w1',
    title: 'Bersih Bersama Cipayung',
    description: 'Website Komunitas & Platform Digital untuk BBC.',
    thumbnail: '/project/bbc-web.jpg',
    techStack: ['WordPress', 'Elementor'],
    category: 'web',
    link: 'https://www.instagram.com/komunitas.bbc/'
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp4',
    role: 'Anggota Divisi Software Development',
    roleEn: 'Software Development Division Member',
    company: 'Computer Students Club',
    companyEn: 'Computer Students Club',
    period: 'Feb 2026 - Present',
    summary: 'Aktif berkontribusi dalam pengembangan perangkat lunak dan proyek teknologi di lingkungan kampus.',
    summaryEn: 'Actively contributing to software development and technology projects within the campus environment.',
    details: [
      'Bekerja sama dalam tim untuk merancang dan membangun sebuah website fungsional.',
      'Mempelajari dan menerapkan teknologi web terbaru dalam proyek kelompok.'
    ],
    detailsEn: [
      'Collaborating in a team to design and build a functional website.',
      'Learning and applying the latest web technologies in group projects.'
    ],
    blogLink: '#'
  },
  {
    id: 'exp5',
    role: 'Anggota Divisi Speech',
    roleEn: 'Speech Division Member',
    company: 'Polytechnic English Club',
    companyEn: 'Polytechnic English Club',
    period: 'Feb 2026 - Present',
    summary: 'Meningkatkan kemampuan komunikasi publik dan kefasihan berbahasa Inggris melalui berbagai aktivitas praktis.',
    summaryEn: 'Improving public speaking skills and English fluency through various practical activities.',
    details: [
      'Mengikuti kegiatan Weekly Practice secara rutin untuk mengasah kemampuan berbicara di depan umum.',
      'Berpartisipasi aktif dalam berbagai kegiatan berpidato (speech) dalam bahasa Inggris.'
    ],
    detailsEn: [
      'Regularly participating in Weekly Practice to hone public speaking skills.',
      'Actively participating in various English speech activities.'
    ],
    blogLink: '#'
  },
  {
    id: 'exp1',
    role: 'Staff Kreatif',
    roleEn: 'Creative Staff',
    company: 'Bersih Bersama Cipayung',
    companyEn: 'Bersih Bersama Cipayung',
    period: 'Dec 2023 - Present',
    summary: 'Mengelola akun media sosial Instagram dan website komunitas. Berinovasi membuat produk daur ulang (5+) dan memimpin sosialisasi lingkungan untuk 200+ orang.',
    summaryEn: 'Managing Instagram social media accounts and community website. Innovating in creating recycled products (5+) and leading environmental socialization for 200+ people.',
    details: [
      'Mengelola akun media sosial komunitas di Instagram dan website berbasis WordPress.',
      'Berinovasi membuat 5+ produk dari material daur ulang.',
      'Melakukan sosialisasi lingkungan kepada 200+ pemuda.',
      'Kampanye digital berupa iklan, film, dan poster.',
      'Berkolaborasi dengan 5+ institusi swasta dan pemerintah.'
    ],
    detailsEn: [
      'Managing community social media accounts on Instagram and WordPress-based website.',
      'Innovating 5+ products from recycled materials.',
      'Conducting environmental socialization to 200+ youths.',
      'Digital campaigns in the form of advertisements, films, and posters.',
      'Collaborating with 5+ private and government institutions.'
    ],
    blogLink: '#'
  },
  {
    id: 'exp2',
    role: 'Wakil Ketua',
    roleEn: 'Vice Chairman',
    company: 'Orkadaci (Organisasi Kaum Muda Cipayung)',
    companyEn: 'Orkadaci (Cipayung Youth Organization)',
    period: 'Jan 2025 - Jan 2025',
    summary: 'Membantu ketua dalam merencanakan program kerja dan membangun kemitraan dengan pemerintah tingkat kecamatan Cipayung.',
    summaryEn: 'Assisting the chairman in planning work programs and building partnerships with the Cipayung sub-district government.',
    details: [
      'Membantu ketua dalam merencanakan dan memimpin program kerja mendatang.',
      'Membangun kemitraan dengan pemerintah kecamatan Cipayung dan organisasi swasta.'
    ],
    detailsEn: [
      'Assisting the chairman in planning and leading future work programs.',
      'Building partnerships with the Cipayung sub-district government and private organizations.'
    ],
    blogLink: '#'
  },
  {
    id: 'exp3',
    role: 'Ketua Umum',
    roleEn: 'General Chairman',
    company: 'OSIS MA Al Hidayah Rawadenok',
    companyEn: 'Student Council MA Al Hidayah Rawadenok',
    period: 'Oct 2023 - Nov 2024',
    summary: 'Memimpin tim beranggotakan 25+ orang. Menyelenggarakan 10+ acara sekolah skala besar termasuk latihan kepemimpinan dan kompetisi siswa.',
    summaryEn: 'Leading a team of 25+ people. Organizing 10+ large-scale school events including leadership training and student competitions.',
    details: [
      'Memimpin dan mengoordinasi tim beranggotakan 25+ pengurus OSIS.',
      'Menyelenggarakan 10+ acara sekolah termasuk Hari Kemerdekaan dan LDKS.',
      'Melakukan rapat kerja rutin dan evaluasi performa program.',
      'Menjadi perwakilan sekolah dalam kolaborasi eksternal.'
    ],
    detailsEn: [
      'Leading and coordinating a team of 25+ student council members.',
      'Organizing 10+ school events including Independence Day and LDKS.',
      'Conducting regular work meetings and evaluating program performance.',
      'Acting as a school representative in external collaborations.'
    ],
    blogLink: '#'
  }
];

export const VOLUNTEERING: Experience[] = [
  {
    id: 'vol1',
    role: 'Relawan – Urban Nexus Program',
    roleEn: 'Volunteer – Urban Nexus Program',
    company: 'Yayasan Plan International Indonesia',
    companyEn: 'Plan International Indonesia Foundation',
    period: 'Dec 2023 - May 2025',
    summary: 'Berpartisipasi aktif dalam program lingkungan Urban Nexus.',
    summaryEn: 'Actively participating in the Urban Nexus environmental program.',
    details: ['Terlibat dalam inisiatif lingkungan dan program pemberdayaan masyarakat.'],
    detailsEn: ['Involved in environmental initiatives and community empowerment programs.'],
    blogLink: '#'
  },
  {
    id: 'vol2',
    role: 'Dokumentasi',
    roleEn: 'Documentation',
    company: 'MDMC',
    companyEn: 'MDMC',
    period: 'Feb 2025 - Feb 2025',
    summary: 'Dokumentasi untuk bantuan kemanusiaan dan penanggulangan bencana.',
    summaryEn: 'Documentation for humanitarian aid and disaster response.',
    details: ['Mendokumentasikan kegiatan bantuan kemanusiaan dan respon bencana di lapangan.'],
    detailsEn: ['Documenting humanitarian aid activities and disaster response in the field.'],
    blogLink: '#'
  }
];

export const SKILLS: Skill[] = [
  { name: 'HTML', level: 100, category: 'frontend' },
  { name: 'CSS', level: 100, category: 'frontend' },
  { name: 'JavaScript', level: 100, category: 'frontend' },
  { name: 'Java', level: 100, category: 'frontend' },
  { name: 'C++', level: 100, category: 'frontend' },
  { name: 'Python', level: 100, category: 'frontend' },
  { name: 'Firebase', level: 100, category: 'frontend' },
  { name: 'Vercel', level: 100, category: 'frontend' },
  { name: 'Figma', level: 100, category: 'design' },
  { name: 'Canva', level: 100, category: 'design' },
  { name: 'Lightroom', level: 100, category: 'design' },
  { name: 'Adobe Illustrator', level: 100, category: 'design' },
  { name: 'Adobe Photoshop', level: 100, category: 'design' },
  { name: 'Google', level: 100, category: 'tools' },
  { name: 'Team Leadership', level: 100, category: 'tools' },
  { name: 'Social Media Management', level: 100, category: 'tools' },
  { name: 'VS Code', level: 100, category: 'software' },
  { name: 'Apache NetBeans', level: 100, category: 'software' },
  { name: 'Cisco NetAcad', level: 100, category: 'software' },
  { name: 'Cisco Packet Tracer', level: 100, category: 'software' },
  { name: 'Laragon', level: 100, category: 'software' },
  { name: 'XAMPP', level: 100, category: 'software' },
  { name: 'Audacity', level: 100, category: 'software' }
];

export const EDUCATION: Education[] = [
  {
    institution: 'Politeknik Negeri Jakarta',
    degree: 'D4 Teknik Informatika',
    degreeEn: 'B.App.Sc in Informatics Engineering',
    period: '2025 - 2029 (Expected)',
    logo: '/logo_PoliteknikNegeriJakarta.png',
    stats: { label: 'GPA', value: '3.87' }
  },
  {
    institution: 'MA Al Hidayah Rawa Denok',
    degree: 'Ilmu Pengetahuan Sosial',
    degreeEn: 'Social Science',
    period: '2022 - 2025',
    logo: '/logo_MAAlHidayah.png',
    stats: { label: 'Rata-rata', value: '91.2' }
  }
];

export const LANGUAGES: Language[] = [
  { name: 'Bahasa Indonesia', level: 'Native' },
  { name: 'English', level: 'Professional Working' },
  { name: 'Arabic', level: 'Limited Working' }
];
