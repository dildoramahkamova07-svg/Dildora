/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Users, 
  Bell, 
  MapPin, 
  Phone, 
  Mail, 
  ChevronRight, 
  Menu, 
  X,
  School,
  Award,
  Calendar,
  Image as ImageIcon
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md z-50 border-bottom border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2">
            <School className="text-blue-600 h-8 w-8" />
            <span className="font-sans font-bold text-xl tracking-tight text-gray-900">
              3-Maktab <span className="text-blue-600">Bekobod</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#home" className="hover:text-blue-600 transition-colors">Bosh sahifa</a>
            <a href="#about" className="hover:text-blue-600 transition-colors">Biz haqimizda</a>
            <a href="#news" className="hover:text-blue-600 transition-colors">Yangiliklar</a>
            <a href="#teachers" className="hover:text-blue-600 transition-colors">O'qituvchilar</a>
            <a href="#contact" className="hover:text-blue-600 transition-colors">Aloqa</a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-gray-600">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 py-6 space-y-4">
              <a href="#home" onClick={() => setIsOpen(false)} className="block text-gray-600">Bosh sahifa</a>
              <a href="#about" onClick={() => setIsOpen(false)} className="block text-gray-600">Biz haqimizda</a>
              <a href="#news" onClick={() => setIsOpen(false)} className="block text-gray-600">Yangiliklar</a>
              <a href="#teachers" onClick={() => setIsOpen(false)} className="block text-gray-600">O'qituvchilar</a>
              <a href="#contact" onClick={() => setIsOpen(false)} className="block text-gray-600">Aloqa</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-12">
    <h2 className="font-sans font-bold text-3xl md:text-4xl text-gray-900 mb-4">{title}</h2>
    {subtitle && <p className="text-gray-500 max-w-2xl">{subtitle}</p>}
    <div className="h-1.5 w-20 bg-blue-600 mt-4 rounded-full" />
  </div>
);

// --- Main App ---

export default function App() {
  const [view, setView] = useState<'home' | 'details'>('home');

  if (view === 'details') {
    return (
      <div className="min-h-screen bg-white font-sans selection:bg-blue-100">
        {/* Detail Header */}
        <nav className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
            <button 
              onClick={() => setView('home')}
              className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-bold transition-all group"
            >
              <motion.div whileHover={{ x: -5 }}>
                <ChevronRight className="rotate-180 h-5 w-5" />
              </motion.div>
              Orqaga qaytish
            </button>
            <div className="flex items-center gap-2">
              <School className="text-blue-600 h-6 w-6" />
              <span className="font-bold text-gray-900">3-Maktab Batafsil</span>
            </div>
          </div>
        </nav>

        <main className="pt-32 pb-24 px-4">
          <div className="max-w-4xl mx-auto space-y-20">
            {/* Header */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center space-y-6"
            >
              <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight">Maktabimiz haqida <span className="text-blue-600">to'liq ma'lumot</span></h1>
              <p className="text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto">
                Bekobod shahar 3-umumiy o'rta ta'lim maktabi 1200 dan ortiq o'quvchilarga zamonaviy bilim berish maskani hisoblanadi.
              </p>
            </motion.div>

            {/* Content Sections */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-gray-900">Ta'lim standartlari</h2>
                <p className="text-gray-600 leading-relaxed italic text-lg">
                  Bizning maktabda darslar Davlat Ta'lim Standartlari asosida olib boriladi. Bitiruvchilarimiz mamlakatimiz va xorijdagi nufuzli OTMlariga muvaffaqiyatli kirishmoqda.
                </p>
                <ul className="space-y-3">
                  {["Aniq va tabiiy fanlarga ixtisoslashuv", "Zamonaviy IT laboratoriyalar", "Xorijiy tillarni chuqur o'rganish"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 font-medium text-gray-700">
                      <div className="h-2 w-2 bg-blue-600 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <img src="https://images.unsplash.com/photo-1577896851231-70ef14697593?q=80&w=800&auto=format&fit=crop" alt="Dars jarayoni" className="rounded-[2.5rem] shadow-xl" referrerPolicy="no-referrer" />
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
              <div className="md:order-2 space-y-6">
                <h2 className="text-3xl font-bold text-gray-900">Ma'naviy-ma'rifiy ishlar</h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  O'quvchilarning bo'sh vaqtlarini mazmunli tashkil etish maqsadida 20 dan ortiq to'garaklar faoliyat yuritmoqda. Shuningdek, sportning shaxmat, futbol va voleybol turlari bo'yicha chempionlar yetishib chiqmoqda.
                </p>
              </div>
              <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop" alt="Sport zali" className="rounded-[2.5rem] shadow-xl md:order-1" referrerPolicy="no-referrer" />
            </section>

            {/* Photo Gallery */}
            <section className="space-y-12">
              <h2 className="text-3xl font-bold text-gray-900 text-center">Maktab galereyasi</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  "https://lh3.googleusercontent.com/d/1WzvcmioaoZv3pyK8txHWtO_mu47mN92I",
                  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=400",
                  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=400",
                  "https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=400",
                  "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?q=80&w=400",
                  "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=400"
                ].map((src, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className="aspect-square rounded-2xl overflow-hidden"
                  >
                    <img src={src} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </motion.div>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans selection:bg-blue-100 selection:text-blue-900">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 md:pt-48 md:pb-32 px-4 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full -z-10 bg-[radial-gradient(circle_at_80%_20%,#e0f2fe_0%,transparent_50%)]" />
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold uppercase tracking-wider">
              <Award className="h-3 w-3" />
              Bekobod shahar namunali maktabi
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-[1.1] tracking-tight">
              Kelajak bilimdan <br />
              <span className="text-blue-600">boshlanadi</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
              3-umumiy o'rta ta'lim maktabi o'quvchilarga sifatli ta'lim berish va ularning intellektual salohiyatini oshirishni maqsad qilgan.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={() => setView('details')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg shadow-blue-200 transition-all active:scale-95 flex items-center gap-2"
              >
                Batafsil ma'lumot <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex-1 relative"
          >
            <a 
              href="https://drive.google.com/file/d/1WzvcmioaoZv3pyK8txHWtO_mu47mN92I/view?usp=drivesdk" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl group"
            >
              <img 
                src="https://lh3.googleusercontent.com/d/1WzvcmioaoZv3pyK8txHWtO_mu47mN92I" 
                alt="Bekobod 3-maktab binosi" 
                className="w-full h-full object-cover aspect-[4/3] transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end p-8 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-white font-bold flex items-center gap-2">
                  To'liq ko'rish <ImageIcon className="h-4 w-4" />
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </a>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl z-20 hidden lg:block">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-2xl text-blue-600">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">1200+</p>
                  <p className="text-sm text-gray-500">O'quvchilar</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-y border-gray-100 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "O'qituvchilar", value: "85+", icon: <Users /> },
            { label: "Sinflar", value: "48", icon: <BookOpen /> },
            { label: "Yillik tajriba", value: "30+", icon: <Award /> },
            { label: "Yutuqlar", value: "150+", icon: <Award /> },
          ].map((stat, idx) => (
            <div key={idx} className="text-center space-y-2">
              <div className="text-blue-600 flex justify-center mb-2 opacity-50">{stat.icon}</div>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1 grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=400&auto=format&fit=crop" alt="Sinfxona" className="rounded-3xl shadow-lg mt-8 h-64 object-cover" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=400&auto=format&fit=crop" alt="O'quvchi bilim olmoqda" className="rounded-3xl shadow-lg h-64 object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="flex-1 space-y-6">
              <SectionHeading 
                title="Biz haqimizda" 
                subtitle="Bekobod shahar 3-maktab o'zining boy tarixi va zamonaviy o'qitish metodikasi bilan ajralib turadi." 
              />
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  Maktabimiz 1994-yilda tashkil etilgan bo'lib, o'shandan buyon minglab yoshlarga ta'lim-tarbiya berib kelmoqda. Biz nafaqat bilim berish, balki har bir bolaning shaxs sifatida kamol topishiga alohida e'tibor qaratamiz.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 text-base">
                  <div className="flex gap-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
                    <div className="text-blue-600"><BookOpen className="h-6 w-6" /></div>
                    <div>
                      <h4 className="font-bold text-gray-900">Sifatli ta'lim</h4>
                      <p className="text-sm">Zamonaviy standartlar asosida o'qitish.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
                    <div className="text-green-600"><Award className="h-6 w-6" /></div>
                    <div>
                      <h4 className="font-bold text-gray-900">Barkamol avlod</h4>
                      <p className="text-sm">Vatanparvarlik ruhida tarbiyalash.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section id="news" className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <SectionHeading 
              title="So'nggi yangiliklar" 
              subtitle="Maktab hayotidagi eng muhim voqealar va xabarlar." 
            />
            <button className="hidden md:flex items-center gap-2 text-blue-600 font-bold hover:underline mb-12">
              Hammasini ko'rish <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                date: "24-Aprel, 2024",
                title: "Matematika olimpiadasida g'oliblik",
                text: "Maktabimiz o'quvchilari shahar bosqichida faxrli 1-o'rinni egallashdi.",
                img: "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?q=80&w=600&auto=format&fit=crop"
              },
              {
                date: "20-Aprel, 2024",
                title: "Kimyo laboratoriyasidagi yangiliklar",
                text: "Yangi laboratoriya jihozlari bilan darslar yanada qiziqarli bo'lmoqda.",
                img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=600&auto=format&fit=crop"
              },
              {
                date: "15-Aprel, 2024",
                title: "Yangi kutubxona ochildi",
                text: "O'quvchilar uchun barcha sharoitlarga ega yangi kutubxona foydalanishga topshirildi.",
                img: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=600&auto=format&fit=crop"
              }
            ].map((news, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="rounded-3xl overflow-hidden mb-6 relative aspect-[3/2]">
                  <img src={news.img} alt={news.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-gray-900 flex items-center gap-1.5 shadow-sm">
                    <Calendar className="h-3 w-3" /> {news.date}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">{news.title}</h3>
                <p className="text-gray-500 leading-relaxed line-clamp-2 italic">{news.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Teachers Section */}
      <section id="teachers" className="py-24 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <SectionHeading 
            title="Bizning o'qituvchilar" 
            subtitle="Tajribali va o'z ishining ustalari bo'lgan pedagoglarimiz bilan tanishing." 
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Omonova Zilola", role: "Maktab direktori", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop" },
              { name: "Aliyeva Gulnora", role: "Ona tili va adabiyot", img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=400&auto=format&fit=crop" },
              { name: "Karimov Ahmad", role: "Matematika", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop" },
            ].map((teacher, idx) => (
              <div key={idx} className="bg-white p-4 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all group">
                <div className="aspect-[4/5] rounded-[2rem] overflow-hidden mb-6 relative bg-gray-100 flex items-center justify-center">
                  {teacher.img ? (
                    <img src={teacher.img} alt={teacher.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
                  ) : (
                    <Users className="h-16 w-16 text-gray-300" />
                  )}
                  <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/10 transition-colors" />
                </div>
                <h4 className="font-bold text-gray-900 text-lg">{teacher.name}</h4>
                <p className="text-blue-600 text-sm font-medium">{teacher.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 bg-white relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-blue-50/50 rounded-tl-full -z-10" />
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-12">
              <SectionHeading 
                title="Biz bilan bog'laning" 
                subtitle="Savollaringiz bo'lsa yoki takliflaringiz bo'lsa, biz bilan bog'lanishdan tortinmang." 
              />
              <div className="space-y-8">
                {[
                  { icon: <MapPin />, title: "Manzil", text: "Toshkent viloyati, Bekobod shahri, 13-dahsa, 21-uy" },
                  { icon: <Phone />, title: "Telefon", text: "+998 70 913 21 03" },
                  { icon: <Mail />, title: "E-mail", text: "bekobod3-maktab@mail.uz" },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6 items-start group">
                    <div className="bg-gray-50 p-4 rounded-2xl text-gray-400 group-hover:text-blue-600 group-hover:bg-blue-50 transition-all">
                      {item.icon}
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-900 mb-1">{item.title}</h5>
                      <p className="text-gray-500">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gray-50 p-8 md:p-12 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <form className="space-y-6">
                <div className="space-y-4">
                  <label className="text-sm font-bold text-gray-700 block px-1">Ismingiz</label>
                  <input type="text" placeholder="Azizbek Alimov" className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all font-medium" />
                </div>
                <div className="space-y-4">
                  <label className="text-sm font-bold text-gray-700 block px-1">Telefon raqamingiz</label>
                  <input type="tel" placeholder="+998 90 123 45 67" className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all font-medium" />
                </div>
                <div className="space-y-4">
                  <label className="text-sm font-bold text-gray-700 block px-1">Xabar</label>
                  <textarea rows={4} placeholder="Xabaringizni yozing..." className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all font-medium resize-none" />
                </div>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-5 rounded-2xl font-bold shadow-lg shadow-blue-200 transition-all active:scale-[0.98]">
                  Xabarni yuborish
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 pt-20 pb-10 px-4 text-gray-400">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="space-y-6 col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 text-white">
                <School className="h-8 w-8 text-blue-500" />
                <span className="font-bold text-xl tracking-tight">3-Maktab</span>
              </div>
              <p className="text-sm leading-relaxed">
                Bekobod shahridagi eng ilg'or va zamonaviy umumiy o'rta ta'lim maktablaridan biri. Biz yuqori natijalarga intilamiz.
              </p>
            </div>
            
            <div>
              <h5 className="text-white font-bold mb-6">Tezkor havolalar</h5>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Bosh sahifa</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">Biz haqimizda</a></li>
                <li><a href="#news" className="hover:text-white transition-colors">Yangiliklar</a></li>
                <li><a href="#teachers" className="hover:text-white transition-colors">O'qituvchilar</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="text-white font-bold mb-6">Foydali manbalar</h5>
              <ul className="space-y-4 text-sm">
                <li><a href="https://uzedu.uz" target="_blank" className="hover:text-white transition-colors">Maktabgacha va maktab ta'limi vazirligi</a></li>
                <li><a href="https://ziyonet.uz" target="_blank" className="hover:text-white transition-colors">ZiyoNET ta'lim portali</a></li>
                <li><a href="https://kundalik.com" target="_blank" className="hover:text-white transition-colors">Kundalik.com</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="text-white font-bold mb-6">Ish vaqti</h5>
              <ul className="space-y-4 text-sm cursor-default">
                <li className="flex justify-between"><span>Dushanba - Juma:</span> <span>08:00 - 18:00</span></li>
                <li className="flex justify-between"><span>Shanba:</span> <span>08:00 - 15:00</span></li>
                <li className="flex justify-between"><span>Yakshanba:</span> <span>Dam olish kuni</span></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
            <div className="space-y-1 text-center md:text-left">
              <p>© {new Date().getFullYear()} Bekobod shahar 3-maktab. Barcha huquqlar himoyalangan.</p>
              <p className="text-gray-500 font-medium">Loyiha rahbari: <span className="text-white">Maxkamova Dildora</span></p>
            </div>
            <div className="flex gap-6 italic">
              <span>Sayt "Google AI Studio" yordamida yaratildi.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
