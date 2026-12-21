const common = {
  name: 'Muhamad Fajar Ramadhan',
  web: 'fjarmdhn.github.io',
  github: 'github.com/fjarmdhn',
  linkedin: 'linkedin.com/in/fjarmdhn',
  location: 'Bogor',
  skills: [
    ['Backend', 'PHP (Laravel), MySQL (relational design, query optimization), REST API, CodeIgniter'],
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
      'Developer web berfokus back-end dari Bogor. Membangun sistem bisnis dengan Laravel, dari modul ERP hingga SaaS multi-tenant, beserta layar React di atasnya. Lulusan SMK Rekayasa Perangkat Lunak (2021), kini menempuh S1 Sistem Informasi sambil bekerja. Senang bekerja sama dengan orang lain untuk merilis proyek web yang dipakai setiap hari.',
    experience: [
      {
        role: 'Back End Developer',
        org: 'PT. Andalan Fluid Sistem · Kontrak',
        period: 'Feb 2024 – Sekarang',
        bullets: [
          'Mengembangkan fitur baru dan memelihara berbagai modul inti pada sistem ERP dan Cylinder Management System (CMS) internal perusahaan menggunakan Laravel, MySQL, dan React.',
          'Mengerjakan fitur secara end-to-end, dari database dan API hingga layar React, bersama developer lain dan tim bisnis.',
          'Menganalisis dan mengoptimalkan endpoint yang lambat dengan Postman dan optimasi query; memindahkan koleksi data besar dari transform ke each menurunkan pemakaian memori hingga ~30%.',
          'Berkolaborasi dalam tim Agile dengan Git dan Trello.',
        ],
      },
      {
        role: 'Freelance Full Stack Developer',
        org: 'Web Development · Freelance',
        period: 'Jun 2023 – Sekarang',
        bullets: [
          'Merancang, membangun, dan merilis lebih dari 5 aplikasi web kustom end-to-end dengan Laravel di back-end serta Bootstrap, Tailwind, atau React di antarmuka, termasuk SaaS POS multi-tenant dan website profil perusahaan.',
          'Menerapkan dasar keamanan web: validasi data, sanitasi input, enkripsi, dan autentikasi pengguna.',
          'Membangun aplikasi dinamis sesuai kebutuhan klien, termasuk CMS untuk website profil perusahaan dan fitur interaktif.',
        ],
      },
    ],
    education: [
      ['Universitas Terbuka', 'S1 Sistem Informasi', '2024 – Sekarang'],
      ['SMKN 1 Ciomas', 'Rekayasa Perangkat Lunak · nilai rata-rata 84', '2018 – 2021'],
    ],
    portfolio: [
      ['Web Dev · Andalan', 'Sistem ERP (Laravel, React) · Cylinder Management System, web internal perusahaan (Laravel, React)'],
      ['Web Dev · Freelance', 'SaaS POS multi-tenant (Laravel, React) · Website Profil AFS Manufacture (Laravel, Tailwind)'],
      ['Proyek lain', 'Sistem Service AC (Laravel, Bootstrap) · Website Pengaduan Masyarakat (Laravel, Bootstrap) · Website Profil Hotel & Resort (Laravel, Bootstrap)'],
      ['Web Design (UI/UX)', 'Website Furniture · Website Agency · Website Boarding House · Website Coffee Shop (Figma, lihat dribbble.com/fjarmdhn)'],
    ],
  },
  en: {
    ...common,
    lang: 'en',
    title: 'Full-Stack Developer',
    labels: { profile: 'Profile', experience: 'Experience', education: 'Education', portfolio: 'Portfolio', skills: 'Skills' },
    profile:
      'Backend-focused web developer from Bogor. I build business systems with Laravel, from ERP modules to multi-tenant SaaS, plus the React screens on top of them. Software engineering graduate from vocational school (2021), now pursuing a Bachelor of Information Systems while working. I like working with other people to ship web projects that are used every day.',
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
      ['Web Dev · Freelance', 'Multi-tenant SaaS POS (Laravel, React) · AFS Manufacture company profile (Laravel, Tailwind)'],
      ['Other projects', 'Air-conditioner service system (Laravel, Bootstrap) · Public complaints website (Laravel, Bootstrap) · Hotel & resort website (Laravel, Bootstrap)'],
      ['Web Design (UI/UX)', 'Furniture website · Agency website · Boarding house website · Coffee shop website (Figma, see dribbble.com/fjarmdhn)'],
    ],
  },
}
