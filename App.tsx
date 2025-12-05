
import React, { useState, useEffect } from 'react';
import { ProjectCard } from './components/ProjectCard';
import { PitchModal } from './components/PitchModal';
import { Project, User, PitchGenerationResult } from './types';

// Mock Data
const currentUser: User = {
  id: 'u1',
  name: 'أحمد صالح',
  avatar: 'https://picsum.photos/seed/u1/100',
  role: 'innovator'
};

const initialProjects: Project[] = [
  {
    id: 'p1',
    title: 'مخبز الحي التعاوني',
    shortDescription: 'مخبز صغير يعمل فيه نساء الحي لتوفير الخبز الطازج بأسعار مدعومة للأسر المحتاجة.',
    fullPitch: 'Full details here...',
    category: 'خدمات',
    fundingGoal: 5000,
    currentFunding: 3200,
    author: { id: 'u2', name: 'مريم العلي', avatar: 'https://picsum.photos/seed/u2/100', role: 'innovator' },
    socialImpact: 'توفير فرص عمل لـ 5 نساء وتأمين الغذاء لـ 50 أسرة.',
    imageUrl: 'https://picsum.photos/seed/bakery/600/400',
    likes: 45
  },
  {
    id: 'p2',
    title: 'تطبيق "تعليم" المجاني',
    shortDescription: 'منصة تعليمية مبسطة تعمل بدون إنترنت لتعليم الأطفال في المناطق النائية.',
    fullPitch: 'Full details here...',
    category: 'تعليم',
    fundingGoal: 12000,
    currentFunding: 1500,
    author: { id: 'u3', name: 'سعيد جمال', avatar: 'https://picsum.photos/seed/u3/100', role: 'innovator' },
    socialImpact: 'محو أمية 500 طفل سنويًا.',
    imageUrl: 'https://picsum.photos/seed/edu/600/400',
    likes: 120
  },
  {
    id: 'p3',
    title: 'حرف يدوية من النخيل',
    shortDescription: 'إحياء التراث وتصنيع منتجات صديقة للبيئة من مخلفات النخيل وتصديرها.',
    fullPitch: 'Full details here...',
    category: 'حرف يدوية',
    fundingGoal: 3000,
    currentFunding: 800,
    author: { id: 'u4', name: 'فاطمة الزهراء', avatar: 'https://picsum.photos/seed/u4/100', role: 'innovator' },
    socialImpact: 'حماية البيئة وتشغيل الشباب.',
    imageUrl: 'https://picsum.photos/seed/palm/600/400',
    likes: 30
  }
];

export default function App() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'feed' | 'about'>('feed');
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsStandalone(true);
    }

    // Handle PWA Install Prompt
    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    
    // Handle Online/Offline Status
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    if (!process.env.API_KEY) {
      console.warn("API Key is missing from environment variables.");
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      alert("لتثبيت التطبيق يدويًا:\n1. اضغط على زر الخيارات في متصفحك (أو زر المشاركة في iPhone).\n2. اختر 'إضافة إلى الشاشة الرئيسية' (Add to Home Screen).");
      return;
    }
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  const handleCreateProject = (result: PitchGenerationResult) => {
    const newProject: Project = {
      id: Date.now().toString(),
      title: result.title,
      shortDescription: result.shortDescription,
      fullPitch: result.fullPitch,
      category: result.category,
      fundingGoal: result.suggestedFundingGoal,
      currentFunding: 0,
      author: currentUser,
      socialImpact: result.socialImpact,
      imageUrl: `https://picsum.photos/seed/${Date.now()}/600/400`, // Placeholder
      likes: 0
    };
    
    setProjects([newProject, ...projects]);
  };

  const handleDonate = (id: string) => {
    setProjects(projects.map(p => 
      p.id === id ? { ...p, currentFunding: p.currentFunding + 100 } : p
    ));
    alert("شكرًا لك! تم تسجيل دعمك المبدئي.");
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Offline Warning */}
      {!isOnline && (
        <div className="bg-amber-100 text-amber-800 p-2 text-center text-sm font-medium sticky top-0 z-50">
          أنت غير متصل بالإنترنت، يعمل التطبيق في وضع عدم الاتصال.
        </div>
      )}

      {/* Navbar */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                ج
              </div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">جسور</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-500">
              <button 
                onClick={() => setActiveTab('feed')} 
                className={`${activeTab === 'feed' ? 'text-primary-600' : 'hover:text-gray-900'}`}
              >
                تصفح المشاريع
              </button>
              <button 
                onClick={() => setActiveTab('about')}
                className={`${activeTab === 'about' ? 'text-primary-600' : 'hover:text-gray-900'}`}
              >
                كيف نعمل
              </button>
              <a href="#" className="hover:text-gray-900">قصص نجاح</a>
            </div>

            <div className="flex items-center gap-3">
              {!isStandalone && (
                <button 
                  onClick={handleInstallClick}
                  className="bg-primary-50 text-primary-700 px-3 py-2 md:px-4 md:py-2 rounded-xl text-xs md:text-sm font-bold hover:bg-primary-100 transition-colors gap-2 items-center flex"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <span className="hidden sm:inline">تحميل التطبيق</span>
                  <span className="sm:hidden">تحميل</span>
                </button>
              )}
              <button className="text-gray-400 hover:text-gray-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              <img src={currentUser.avatar} alt="Profile" className="w-8 h-8 rounded-full border border-gray-200" />
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'feed' ? (
          <>
            {/* Hero / Action Section */}
            <div className="bg-gradient-to-l from-primary-600 to-emerald-800 rounded-3xl p-8 mb-10 text-white shadow-xl relative overflow-hidden">
              <div className="relative z-10 max-w-xl">
                <h1 className="text-3xl font-bold mb-4">لا تدع أفكارك تموت..</h1>
                <p className="text-primary-100 text-lg mb-8 leading-relaxed">
                  منصة جسور تساعدك على صياغة فكرتك البسيطة وتحويلها إلى مشروع احترافي باستخدام الذكاء الاصطناعي، لربطك بالمستثمرين الذين يهتمون بالأثر الاجتماعي.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="bg-white text-primary-700 px-8 py-3 rounded-xl font-bold shadow-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                    </svg>
                    ابدأ مشروعك الآن
                  </button>
                </div>
              </div>
              
              {/* Decorative Circle */}
              <div className="absolute -left-10 -bottom-20 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
            </div>

            {/* Filter Tabs (Visual Only) */}
            <div className="flex gap-4 overflow-x-auto pb-4 mb-6 scrollbar-hide">
              {['الكل', 'زراعة', 'تعليم', 'صحة', 'حرف يدوية', 'تكنولوجيا'].map((cat, idx) => (
                <button 
                  key={cat} 
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    idx === 0 
                      ? 'bg-gray-900 text-white' 
                      : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} onDonate={handleDonate} />
              ))}
            </div>
          </>
        ) : (
          <div className="max-w-3xl mx-auto bg-white rounded-3xl p-10 shadow-sm border border-gray-100 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">عن جسور</h2>
            <p className="text-gray-600 leading-8 mb-8 text-lg">
              نؤمن بأن الفقر لا يعني غياب الإبداع. الملايين من الأفكار العظيمة تموت يوميًا بسبب نقص التمويل وصعوبة التواصل مع الجهات الداعمة. 
              <br/><br/>
              جاءت "جسور" لتكسر هذا الحاجز. نحن نستخدم التكنولوجيا لتمكين البسطاء من عرض أفكارهم بطريقة احترافية يفهمها عالم الأعمال، ونربطهم برؤوس الأموال الجريئة والجهات المانحة التي تبحث عن أثر حقيقي ومستدام.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div>
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">صياغة بالذكاء الاصطناعي</h3>
                <p className="text-sm text-gray-500">لا تحتاج لخبرة في كتابة المشاريع، نحن نقوم بذلك عنك.</p>
              </div>
              <div>
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">تمويل شفاف</h3>
                <p className="text-sm text-gray-500">نظام يضمن وصول الدعم لمستحقيه ومتابعة التنفيذ.</p>
              </div>
              <div>
                <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">مجتمع داعم</h3>
                <p className="text-sm text-gray-500">شبكة من المتطوعين والخبراء لمساعدة المشاريع الناشئة.</p>
              </div>
            </div>
          </div>
        )}
      </main>

      <PitchModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        onSave={handleCreateProject}
        currentUser={currentUser}
      />
    </div>
  );
}
