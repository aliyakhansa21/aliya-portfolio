import React from 'react';
import Navbar from '@/components/Navbar';
import ProjectCard from '@/components/ProjectCard';
import SkillCard from '@/components/SkillCard';
import Footer from '@/components/Footer';

const projectsData = [
  {
    title: 'Monitoring PAD (MonPAD)',
    tagline: 'Digitalisasi Penilaian Mata Kuliah Proyek Aplikasi Dasar: Lebih Efisien, Akurat, dan Terintegrasi.',
    description: 'Sistem web yang dirancang untuk mengotomatisasi dan menyederhanakan seluruh proses pengelolaan penilaian mahasiswa.',
    fullDescription: 'Sistem Monitoring PAD adalah aplikasi yang mengatasi tantangan signifikan dalam pengelolaan nilai praktikum yang masih dilakukan secara manual. Metode saat ini menimbulkan masalah integrasi data, kesalahan perhitungan, dan kurangnya validasi nilai. Sistem ini menyediakan platform terpadu untuk pengelolaan data mahasiswa dan kelompok, pencatatan progres mingguan oleh asisten, input nilai, serta otomatisasi perhitungan nilai akhir secara otomatis dan akurat. Tujuan utamanya adalah meningkatkan produktivitas dosen dan asisten, memastikan proses evaluasi transparan, akurat, dan mendukung kualitas pembelajaran secara menyeluruh.',
    icon: '📊',
    techStack: ['Next.js', 'Tailwind CSS', 'REST API'],
    features: [
      'Dashboard Interaktif: Menyajikan ringkasan progres dan status penilaian (nilai total, tugas yang dinilai/belum) untuk Dosen dan Asisten.',
      'Form Input Nilai Terstruktur: Antarmuka yang intuitif dan tervalidasi untuk penginputan nilai mingguan/tugas oleh asisten dan nilai akhir oleh dosen.',
      'Tampilan Laporan & Rekapitulasi: Visualisasi data nilai per mahasiswa/kelompok (misalnya dalam bentuk grafik atau tabel yang dapat di-sort dan di-filter).',
      'Sistem Feedback Terdokumentasi: Fitur untuk asisten memberikan umpan balik (feedback) yang konsisten pada setiap progress report.',
      'Responsif & Multi-Peran UI: Desain antarmuka yang adaptif untuk berbagai perangkat, dengan tampilan yang disesuaikan berdasarkan peran pengguna (Dosen dan Asisten).'
    ],
    duration: '5 bulan',
    team: '1 PM, 1 UI/UX Designer, 2 Developers',
    challenges: 'Integrasi Data & Akurasi: Memastikan data yang ditampilkan selalu real-time dan akurat dari back-end. Solusi: Menggunakan React Query untuk caching, sinkronisasi state, dan penanganan loading/error yang baik, serta menerapkan validasi client-side yang ketat pada form input.',
    liveLink: 'https://monpad-two.vercel.app/',
    githubLink: 'https://github.com/aliyakhansa21/monpad',
  },
  {
    title: 'StudyHub',
    tagline: 'Aplikasi web untuk reservasi dan manajemen co-working space secara real-time.',
    description: 'Platform digital yang menyediakan layanan reservasi dan pemantauan ketersediaan co-working space secara efisien',
    fullDescription: 'Studyhub dirancang sebagai solusi untuk mengatasi inefisiensi dalam pengelolaan dan pemesanan ruang kerja fleksibel. Aplikasi ini mengotomatisasi seluruh alur reservasi, dari pencarian hingga konfirmasi pemesanan. Aplikasi ini memiliki dua sisi utama yaitu dari sisi pengguna yang dapat melihat detail fasilitas, ketersediaan slot waktu secara real-time, dan menyelesaikan proses reservasi dengan cepat. Sedangkan admin memiliki dashboard untuk mengelola data ruang (create, read, update, delete), memantau status booking yang masuk, dan melihat riwayat reservasi.',
    icon: '🛍',
    techStack: ['HTML', 'CSS', 'Bootstrap', 'Javascript', 'PHP', 'MySQL'],
    features: [
      'Reservasi Slot Waktu Real-time: Memastikan hanya slot yang tersedia yang dapat dipesan',
      'CRUD Ruang Kerja: Dashboard Admin untuk manajemen data ruang (tambah, edit, hapus, kelola fasilitas).',
      'Alur Checkout Terintegrasi: Proses pemesanan yang cepat dan notifikasi konfirmasi otomatis.',
      'Order tracking dan shipment integration',
    ],
    duration: '2 bulan',
    team: 'Solo Project',
    challenges: 'Integritas Data Reservasi: Mencegah double-booking saat banyak pengguna mencoba memesan slot yang sama.',
    // liveLink: '',
    githubLink: 'https://github.com/aliyakhansa21/PROJECT-AKHIR-PPW1/tree/Main',
  },
  {
    title: 'WallDash (Wall Jumper Game)',
    tagline: 'Game Platformer 2D Wall Kickers Style dengan Sistem Level Progresif di Java.',
    description: 'Permainan platformer 2D berbasis Java Swing/AWT yang menantang pemain untuk melompat vertikal setinggi mungkin.',
    fullDescription: 'WallDash adalah proyek pengembangan game yang berfokus pada implementasi fisika dan mekanik platformer 2D klasik dalam lingkungan Java. Tujuan utama game ini adalah mencapai platform kemenangan di ketinggian maksimum world (WORLD_HEIGHT 2400) melalui serangkaian rintangan dinding dan platform.',
    icon: '🧱',
    techStack: ['Java', 'Java Swing', 'Java AWT'],
    features: [
      'Mekanik Wall-Jump & Air Jump: Implementasi triple-action jump (tanah, dinding, udara) dengan cooldown lompatan dinding.',
      'Sistem Leveling Pemain (RPG-lite): Pemain mengumpulkan EXP dan Level, yang secara langsung memengaruhi Player Stats seperti kekuatan lompatan dan kecepatan meluncur di dinding.',
      'Manajemen Layout Level: Game memiliki 3 layout level yang dimuat secara sekuensial setelah pemain mencapai puncak.',
      'Collision Handler: Logika deteksi tabrakan yang detail untuk membedakan antara pendaratan di atas, tabrakan samping, dan wall-sliding.',
      'Kamera Dinamis: Implementasi kamera yang mengikuti pemain dengan smooth motion.',
    ],
    duration: '2 bulan',
    team: '1 UI/UX Designer, 2 Developer',
    challenges: 'Fisika Dinding yang Realistis (Wall Kickers): Karakter harus menempel, meluncur, dan melompat balik arah. Solusi: Logika touchingWall, wallSide, dan wall sliding yang membatasi velocityY saat menyentuh dinding. Wall jump memberikan dorongan velocityX yang berlawanan dengan dinding.',
    // liveLink: '',
    githubLink: 'https://github.com/aliyakhansa21/WallDash',
  },
];

const skillsData = [
  { title: 'Next.js', level: 'Front-End Development' },
  { title: 'Tailwind CSS', level: 'Responsive Design, Custom Utilities & Theming' },
  { title: 'React.js', level: 'State Management (Hooks and Context)' },
  { title: 'Laravel', level: 'Basic MVC & Full-Stack Fundamentals' },
  { title: 'Git & GitHub', level: 'Version Control, Branching & Team Collaboration' },
  { title: 'Figma', level: 'UI/UX Design Translation' },
];

const aboutMeData = {
  bio: "Saya adalah Frontend Developer dengan passion dalam menciptakan web experiences yang cepat, intuitif, dan user-friendly. Dengan fokus utama pada Next.js dan Tailwind CSS, saya senang mengeksplorasi teknologi terbaru dan best practices dalam web development.",
  minat: ["Web Development", "Data Science"],
};


export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <section id="home" className="relative min-h-screen flex items-center justify-center px-4 pt-20 overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-20 left-10 w-40 h-40 sm:w-72 sm:h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute top-40 right-10 w-40 h-40 sm:w-72 sm:h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000 hidden sm:block"></div>
            <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 w-40 h-40 sm:w-72 sm:h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
          </div>

          {/* Floating Elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Sparkles */}
            <div className="absolute top-1/4 left-1/4 text-xl sm:text-2xl text-yellow-400 animate-[twinkle_2s_infinite]">✨</div>
            <div className="absolute top-1/3 right-1/4 text-base sm:text-xl text-yellow-400 animate-[twinkle_3s_infinite_0.5s] hidden sm:block">⭐</div>
            <div className="absolute bottom-1/3 left-1/3 text-xl sm:text-3xl text-yellow-400 animate-[twinkle_2.5s_infinite_1s]">💫</div>
            
            {/* Floating Icons */}
            <div className="absolute top-1/2 left-5 sm:left-20 text-3xl sm:text-4xl animate-[float_4s_ease-in-out_infinite]">💻</div>
            <div className="absolute top-1/4 right-5 sm:right-20 text-2xl sm:text-3xl animate-[float_5s_ease-in-out_infinite_1s]">🎨</div>
            <div className="absolute bottom-1/4 right-1/4 sm:right-1/3 text-2xl sm:text-3xl animate-[float_4.5s_ease-in-out_infinite_0.5s] hidden sm:block">🚀</div>
            <div className="absolute bottom-1/3 left-1/4 text-xl sm:text-2xl animate-[float_5s_ease-in-out_infinite_2s]">☕</div>
            
            {/* Hearts */}
            <div className="absolute top-1/3 left-1/2 text-pink-400 text-xl animate-[pulse_2s_infinite] hidden lg:block">💝</div> 
            <div className="absolute bottom-1/4 left-5 sm:left-20 text-lg sm:text-xl text-pink-300 animate-[pulse_2.5s_infinite_0.5s]">💖</div>
          </div>


          <div className="container mx-auto max-w-6xl py-10 lg:py-20 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-20">              
              {/* Kolom Kiri: Teks, Tombol, dan Foto (Hanya di mobile) */}
              <div className="text-center lg:text-left space-y-6 lg:space-y-8 animate-[fadeInUp_0.8s_ease-out]">              
                {/* Foto Profil (Mobile/Tablet) */}
                <div className="flex justify-center mb-6 lg:hidden animate-[slideDown_0.8s_ease-out]">
                  <div className="relative group">
                    {/* Glow effect */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-pink-500 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-300 animate-pulse"></div>
                    
                    {/* Photo container */}
                    <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-white shadow-2xl group-hover:scale-105 transition-transform duration-300">
                      <img 
                        src="/foto-aliya-crop.PNG" 
                        alt="Profile Photo"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    
                    {/* Cute emoji badge */}
                    <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-2 shadow-lg animate-bounce">
                      <span className="text-2xl">🚀</span>
                    </div>
                  </div>
                </div>
                {/* --- END FOTO MOBILE --- */}

                <div className="inline-block px-6 py-2 bg-gradient-to-r from-blue-100 to-pink-100 rounded-full text-blue-700 font-medium text-sm mb-4">
                  👋 Hi, I'm Aliya Khansa!
                </div>

                <div className="space-y-2">
                  <p className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight">
                    Welcome to My
                  </p>
                  <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight -mt-2">
                    <span className="bg-gradient-to-r from-blue-600 to-pink-500 bg-clip-text text-transparent">
                      Portfolio!
                    </span>
                  </h1>
                </div>

                <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl lg:max-w-none mx-auto lg:mx-0">
                  I'm a second year Software Engineering student at Universitas Gadjah Mada, specializing in Frontend Development with a passion for crafting seamless web experiences using Next.js and Tailwind CSS.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center pt-4">
                  <a 
                    href="#projects" 
                    className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-pink-500 text-white rounded-full font-medium hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
                  >
                    My Projects
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </a>
                  <a 
                    href="#about" 
                    className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-full font-medium hover:border-blue-600 hover:text-blue-600 transition-all duration-300"
                  >
                    About Me
                  </a>
                </div>
              </div>

              {/* Kolom Kanan: Foto Profil (Layar Besar) */}
              <div className="hidden lg:flex justify-center items-center relative animate-[slideLeft_0.8s_ease-out]">
                  {/* Container Foto */}
                  <div className="relative group">
                    {/* Glow effect */}
                    <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-pink-500 rounded-full blur-xl opacity-75 group-hover:opacity-100 transition duration-300 animate-pulse"></div>
                    
                    {/* Photo container */}
                    <div className="relative w-72 h-72 rounded-full overflow-hidden border-4 border-white shadow-2xl group-hover:scale-105 transition-transform duration-300">
                      <img 
                        src="/foto-aliya-crop.PNG" 
                        alt="Profile Photo"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>

                    {/* Emoji badge */}
                    <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-3 shadow-xl animate-bounce">
                      <span className="text-2xl">🚀</span>
                    </div>
                  </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-24 px-4 bg-gradient-to-b from-white to-gray-50">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-16 animate-[fadeInUp_0.6s_ease-out]">
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                About Me
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-pink-500 mx-auto rounded-full"></div>
            </div>
            
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 space-y-8">
              <p className="text-lg text-gray-700 leading-relaxed">
                {aboutMeData.bio}
              </p>
              
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  🎯 Area of Interest
                </h3>
                <div className="flex flex-wrap gap-3">
                  {aboutMeData.minat.map((minat, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-gradient-to-r from-blue-50 to-pink-50 text-blue-700 border border-blue-100 rounded-full font-medium hover:shadow-md transition-shadow"
                    >
                      {minat}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="py-24 px-4 bg-gray-50">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                Tech Stack & Skills
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-pink-500 mx-auto rounded-full"></div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {skillsData.map((skill, index) => (
                <div 
                  key={index}
                  className="group hover:scale-105 transition-transform duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <SkillCard title={skill.title} level={skill.level} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-24 px-4 bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                Featured Projects
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-pink-500 mx-auto rounded-full mb-4"></div>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Glad to share some of my recent projects that showcase my skills.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projectsData.map((project, index) => (
                <div 
                  key={index}
                  className="animate-[fadeInUp_0.6s_ease-out]"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          </div>
        </section>
        <Footer />
      </main>

      <style jsx>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideRight {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideLeft {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes scrollDown {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(8px);
          }
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }
        @keyframes twinkle {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.3;
            transform: scale(0.8);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}