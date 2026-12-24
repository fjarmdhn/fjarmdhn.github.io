const common = {
  name: 'Muhamad Fajar Ramadhan',
  web: 'fjarmdhn.github.io',
  github: 'github.com/fjarmdhn',
  linkedin: 'linkedin.com/in/fjarmdhn',
  location: 'Bogor',
  skills: [
    ['Backend', 'PHP (Laravel), MySQL (relational design, query optimization), PostgreSQL, REST API, CodeIgniter'],
    ['Frontend', 'React, TypeScript, Tailwind CSS, JavaScript, HTML/CSS, Bootstrap'],
    ['Tools', 'Git (GitHub/GitLab), Postman, Trello, Figma'],
  ],
}

export const content = {
  id: {
    ...common,
    lang: 'id',
    title: 'Full-Stack Developer',
    labels: { profile: 'Profil', experience: 'Pengalaman', education: 'Pendidikan', portfolio: 'Portofolio', skills: 'Kemampuan' },
    profile:
      'Saya developer web dari Bogor, lebih banyak di sisi back-end. Sehari-hari saya membangun sistem bisnis dengan Laravel, dari modul ERP sampai SaaS multi-tenant, lalu menyambungkannya ke tampilan React. Saya lulusan SMK jurusan Rekayasa Perangkat Lunak (2021) dan sekarang kuliah S1 Sistem Informasi sambil bekerja. Saya paling senang membuat aplikasi yang benar-benar dipakai orang setiap hari, dan belajar bareng tim.',
    experience: [
      {
        role: 'Back End Developer',
        org: 'PT. Andalan Fluid Sistem · Kontrak',
        period: 'Feb 2024 – Sekarang',
        bullets: [
          'Mengembangkan fitur baru dan merawat modul-modul inti di ERP serta Cylinder Management System (CMS) internal perusahaan, dengan Laravel, MySQL, dan React.',
          'Mengerjakan fitur dari awal sampai akhir, mulai dari database dan API sampai tampilan React, bersama developer lain dan tim bisnis.',
          'Mencari penyebab dan mempercepat endpoint yang lambat dengan Postman dan optimasi query. Salah satunya, mengganti transform dengan each pada koleksi data besar, yang menekan pemakaian memori hingga ~30%.',
          'Bekerja dalam tim Agile, memakai Git untuk kode dan Trello untuk membagi tugas.',
        ],
      },
      {
        role: 'Freelance Full Stack Developer',
        org: 'Web Development · Freelance',
        period: 'Jun 2023 – Sekarang',
        bullets: [
          'Merancang, membangun, dan merilis lebih dari 5 aplikasi web sesuai pesanan, dari awal sampai rilis. Back-end memakai Laravel, tampilannya dengan Bootstrap, Tailwind, atau React, termasuk SaaS POS multi-tenant dan website profil perusahaan.',
          'Menerapkan dasar keamanan web: validasi data, sanitasi input, enkripsi, dan autentikasi pengguna.',
          'Membangun aplikasi sesuai kebutuhan klien, termasuk CMS untuk website profil perusahaan dan fitur-fitur interaktif.',
        ],
      },
    ],
    education: [
      ['Universitas Terbuka', 'S1 Sistem Informasi', '2024 – Sekarang'],
      ['SMKN 1 Ciomas', 'Rekayasa Perangkat Lunak · nilai rata-rata 84', '2018 – 2021'],
    ],
    portfolio: [
      ['Web Dev · Andalan', 'Sistem ERP (Laravel, React) · Cylinder Management System, web internal perusahaan (Laravel, React)'],
      ['Web Dev · Freelance', 'SaaS POS multi-tenant (Laravel, React) · Website Profil AFS Manufacture (Laravel, React, Tailwind) · Website Profil Hotel & Resort (Laravel, Bootstrap)'],
      ['Proyek lain', 'Sistem Service AC (Laravel, Bootstrap) · Website Pengaduan Masyarakat (Laravel, Bootstrap)'],
      ['Web Design (UI/UX)', 'Website Furniture · Website Agency · Website Boarding House · Website Coffee Shop (Figma, lihat dribbble.com/fjarmdhn)'],
    ],
  },
  en: {
    ...common,
    lang: 'en',
    title: 'Full-Stack Developer',
    labels: { profile: 'Profile', experience: 'Experience', education: 'Education', portfolio: 'Portfolio', skills: 'Skills' },
    profile:
      'I am a web developer from Bogor, mostly on the back-end side. Day to day I build business systems with Laravel, from ERP modules to multi-tenant SaaS, and connect them to React front ends. I graduated from vocational school in software engineering (2021) and am now studying for a Bachelor of Information Systems while working. I enjoy building apps that people really use every day, and learning alongside a team.',
    experience: [
      {
        role: 'Back End Developer',
        org: 'PT. Andalan Fluid Sistem · Contract',
        period: 'Feb 2024 – Present',
        bullets: [
          'Develop new features and maintain core modules of the company’s internal ERP and Cylinder Management System (CMS) using Laravel, MySQL and React.',
          'Own features end to end, from database and API to React screens, working with other developers and the business team.',
          'Troubleshoot and tune slow endpoints with Postman and query optimisation; moving large collections from transform to each cut memory use by up to ~30%.',
          'Work in an Agile team using Git and Trello.',
        ],
      },
      {
        role: 'Freelance Full Stack Developer',
        org: 'Web Development · Freelance',
        period: 'Jun 2023 – Present',
        bullets: [
          'Designed, built and shipped more than 5 custom web applications end to end, with Laravel on the back end and Bootstrap, Tailwind or React on the front end, including a multi-tenant SaaS POS and a company-profile website.',
          'Applied web security basics: input validation and sanitisation, encryption and user authentication.',
          'Built dynamic applications for client requirements, including a CMS for a company-profile website and interactive features.',
        ],
      },
    ],
    education: [
      ['Universitas Terbuka', 'B.Sc. Information Systems', '2024 – Present'],
      ['SMKN 1 Ciomas', 'Software Engineering · average grade 84', '2018 – 2021'],
    ],
    portfolio: [
      ['Web Dev · Andalan', 'ERP system (Laravel, React) · Cylinder Management System, internal company web app (Laravel, React)'],
      ['Web Dev · Freelance', 'Multi-tenant SaaS POS (Laravel, React) · AFS Manufacture company profile (Laravel, React, Tailwind) · Hotel & resort website (Laravel, Bootstrap)'],
      ['Other projects', 'Air-conditioner service system (Laravel, Bootstrap) · Public complaints website (Laravel, Bootstrap)'],
      ['Web Design (UI/UX)', 'Furniture website · Agency website · Boarding house website · Coffee shop website (Figma, see dribbble.com/fjarmdhn)'],
    ],
  },
}
