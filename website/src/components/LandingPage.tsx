import { ArrowLeft, Star, Download, MessageCircle, BookOpen, CheckCircle, Users, Clock, Shield, Smartphone, Globe, TrendingUp, ChevronRight, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

interface LandingPageProps {
  onGetStarted: () => void;
  onBlog: () => void;
}

const reviews = [
  {
    name: 'سارة أحمد',
    rating: 5,
    text: 'تطبيق رائع! الوجبات طازجة وصحية والتوصيل سريع جداً. أنصح به بشدة.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100'
  },
  {
    name: 'محمد الغامدي',
    rating: 5,
    text: 'أفضل تطبيق توصيل أكل صحي جربته. الأسعار معقولة والجودة ممتازة.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'
  },
  {
    name: 'نورة العتيبي',
    rating: 5,
    text: 'التطبيق سهل الاستخدام ومريح. الوجبات لذيذة ومغذية. شكراً HHKid Studio!',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100'
  }
];

const features = [
  {
    icon: Clock,
    title: 'توصيل سريع',
    description: 'نوصل طلبك خلال 30 دقيقة'
  },
  {
    icon: Shield,
    title: 'مكونات طبيعية',
    description: 'جميع وجباتنا من مكونات طبيعية 100%'
  },
  {
    icon: Users,
    title: 'فريق محترف',
    description: 'طهاة متخصصون في الطعام الصحي'
  },
  {
    icon: Star,
    title: 'جودة عالية',
    description: 'نضمن أعلى معايير الجودة'
  }
];

const stats = [
  { number: '10K+', label: 'عميل سعيد' },
  { number: '50K+', label: 'وجبة تم توصيلها' },
  { number: '4.9', label: 'تقييم العملاء' },
  { number: '30', label: 'دقيقة متوسط التوصيل' }
];

export function LandingPage({ onGetStarted, onBlog }: LandingPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setFormSubmitted(false);
    }, 3000);
  };

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white w-full mx-auto" dir="rtl">
      {/* Fixed Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                isScrolled ? 'bg-[#4CAF50]' : 'bg-white/20 backdrop-blur-xl'
              }`}>
                <span className="text-2xl">🥗</span>
              </div>
              <div>
                <h2 className={`font-black text-lg ${
                  isScrolled ? 'text-[#2D2D2D]' : 'text-white'
                }`}>
                  HHKid Studio
                </h2>
                <p className={`text-xs ${
                  isScrolled ? 'text-gray-500' : 'text-white/80'
                }`}>
                  أكل صحي وطازج
                </p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection('home')}
                className={`font-semibold transition-colors ${
                  isScrolled ? 'text-gray-700 hover:text-[#4CAF50]' : 'text-white hover:text-[#FFC107]'
                }`}
              >
                الرئيسية
              </button>
              <button
                onClick={() => scrollToSection('features')}
                className={`font-semibold transition-colors ${
                  isScrolled ? 'text-gray-700 hover:text-[#4CAF50]' : 'text-white hover:text-[#FFC107]'
                }`}
              >
                المميزات
              </button>
              <button
                onClick={() => scrollToSection('reviews')}
                className={`font-semibold transition-colors ${
                  isScrolled ? 'text-gray-700 hover:text-[#4CAF50]' : 'text-white hover:text-[#FFC107]'
                }`}
              >
                الآراء
              </button>
              <button
                onClick={onBlog}
                className={`font-semibold transition-colors ${
                  isScrolled ? 'text-gray-700 hover:text-[#4CAF50]' : 'text-white hover:text-[#FFC107]'
                }`}
              >
                المدونة
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className={`font-semibold transition-colors ${
                  isScrolled ? 'text-gray-700 hover:text-[#4CAF50]' : 'text-white hover:text-[#FFC107]'
                }`}
              >
                تواصل معنا
              </button>
              <button
                onClick={onGetStarted}
                className={`font-bold px-6 py-2.5 rounded-xl transition-all ${
                  isScrolled 
                    ? 'bg-[#4CAF50] text-white hover:bg-[#388E3C]' 
                    : 'bg-white text-[#4CAF50] hover:bg-gray-50'
                }`}
              >
                ابدأ الآن
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 py-4 border-t border-gray-200/20">
              <div className="flex flex-col gap-4">
                <button
                  onClick={() => scrollToSection('home')}
                  className={`text-right font-semibold py-2 transition-colors ${
                    isScrolled ? 'text-gray-700 hover:text-[#4CAF50]' : 'text-white hover:text-[#FFC107]'
                  }`}
                >
                  الرئيسية
                </button>
                <button
                  onClick={() => scrollToSection('features')}
                  className={`text-right font-semibold py-2 transition-colors ${
                    isScrolled ? 'text-gray-700 hover:text-[#4CAF50]' : 'text-white hover:text-[#FFC107]'
                  }`}
                >
                  المميزات
                </button>
                <button
                  onClick={() => scrollToSection('reviews')}
                  className={`text-right font-semibold py-2 transition-colors ${
                    isScrolled ? 'text-gray-700 hover:text-[#4CAF50]' : 'text-white hover:text-[#FFC107]'
                  }`}
                >
                  الآراء
                </button>
                <button
                  onClick={onBlog}
                  className={`text-right font-semibold py-2 transition-colors ${
                    isScrolled ? 'text-gray-700 hover:text-[#4CAF50]' : 'text-white hover:text-[#FFC107]'
                  }`}
                >
                  المدونة
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className={`text-right font-semibold py-2 transition-colors ${
                    isScrolled ? 'text-gray-700 hover:text-[#4CAF50]' : 'text-white hover:text-[#FFC107]'
                  }`}
                >
                  تواصل معنا
                </button>
                <button
                  onClick={onGetStarted}
                  className="bg-[#4CAF50] text-white font-bold py-3 rounded-xl hover:bg-[#388E3C] transition-colors"
                >
                  ابدأ الآن
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <div id="home" className="relative overflow-hidden bg-gradient-to-br from-[#4CAF50] via-[#45a049] to-[#388E3C] min-h-[90vh] md:min-h-screen flex items-center">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/20 rounded-full blur-3xl"></div>
        </div>

        {/* Floating Food Icons */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 text-6xl md:text-7xl animate-float opacity-20">🥗</div>
          <div className="absolute top-40 left-20 text-5xl md:text-6xl animate-float-delayed opacity-20">🥑</div>
          <div className="absolute bottom-32 right-32 text-6xl md:text-7xl animate-float opacity-20">🍓</div>
          <div className="absolute top-1/3 left-10 text-5xl md:text-6xl animate-float-delayed opacity-20">🥤</div>
          <div className="absolute bottom-20 left-1/4 text-6xl md:text-7xl animate-float opacity-20">🥙</div>
        </div>

        <div className="relative z-10 w-full px-6 py-16 md:py-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left Side - Text Content */}
              <div className="text-center md:text-right space-y-6 md:space-y-8">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-xl px-4 py-2 rounded-full text-white text-sm md:text-base font-semibold">
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                  الأكل الصحي في بابك
                </div>

                <h1 className="text-white text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
                  طعام صحي
                  <br />
                  <span className="text-[#FFC107]">لذيذ وطازج</span>
                  <br />
                  يصلك أينما كنت
                </h1>

                <p className="text-white/90 text-lg md:text-xl lg:text-2xl leading-relaxed max-w-xl mx-auto md:mx-0">
                  اختر من 6 فئات متنوعة من الوجبات الصحية واستمتع بتوصيل سريع خلال 30 دقيقة فقط
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <button
                    onClick={onGetStarted}
                    className="group bg-white hover:bg-gray-50 text-[#4CAF50] font-bold py-4 md:py-5 px-8 md:px-10 text-lg md:text-xl rounded-2xl transition-all shadow-2xl hover:shadow-white/50 hover:scale-105 flex items-center justify-center gap-2"
                  >
                    <span>ابدأ الطلب الآن</span>
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button
                    onClick={onBlog}
                    className="border-2 border-white text-white hover:bg-white/10 font-bold py-4 md:py-5 px-8 md:px-10 text-lg md:text-xl rounded-2xl transition-all flex items-center justify-center gap-2 backdrop-blur-sm"
                  >
                    <BookOpen className="w-5 h-5 md:w-6 md:h-6" />
                    <span>المدونة التقنية</span>
                  </button>
                </div>

                {/* Quick Stats */}
                <div className="flex items-center justify-center md:justify-start gap-6 md:gap-8 pt-4">
                  <div className="text-center">
                    <p className="text-white text-2xl md:text-3xl font-black">10K+</p>
                    <p className="text-white/80 text-xs md:text-sm">عميل راضٍ</p>
                  </div>
                  <div className="w-px h-12 bg-white/30"></div>
                  <div className="text-center">
                    <p className="text-white text-2xl md:text-3xl font-black">4.9</p>
                    <p className="text-white/80 text-xs md:text-sm">تقييم ممتاز</p>
                  </div>
                  <div className="w-px h-12 bg-white/30"></div>
                  <div className="text-center">
                    <p className="text-white text-2xl md:text-3xl font-black">30</p>
                    <p className="text-white/80 text-xs md:text-sm">دقيقة توصيل</p>
                  </div>
                </div>
              </div>

              {/* Right Side - Visual */}
              <div className="relative hidden md:block">
                <div className="relative">
                  {/* Main Image Container */}
                  <div className="relative w-full aspect-square max-w-lg mx-auto">
                    {/* Background Circle */}
                    <div className="absolute inset-0 bg-white/10 backdrop-blur-2xl rounded-full"></div>
                    
                    {/* Food Images in Circle */}
                    <div className="absolute inset-8 rounded-full overflow-hidden bg-white shadow-2xl">
                      <img
                        src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600"
                        alt="طعام صحي"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Floating Cards */}
                    <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-2xl p-4 animate-float">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-[#4CAF50]/10 rounded-xl flex items-center justify-center">
                          <span className="text-2xl">🥗</span>
                        </div>
                        <div>
                          <p className="font-bold text-[#2D2D2D] text-sm">إفطار صحي</p>
                          <p className="text-xs text-gray-500">طازج يومياً</p>
                        </div>
                      </div>
                    </div>

                    <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-2xl p-4 animate-float-delayed">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-[#FF9800]/10 rounded-xl flex items-center justify-center">
                          <span className="text-2xl">🥤</span>
                        </div>
                        <div>
                          <p className="font-bold text-[#2D2D2D] text-sm">سموذي طبيعي</p>
                          <p className="text-xs text-gray-500">بدون سكر مضاف</p>
                        </div>
                      </div>
                    </div>

                    <div className="absolute top-1/2 -right-8 transform -translate-y-1/2 bg-white rounded-2xl shadow-2xl p-3 animate-float">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-[#4CAF50]" />
                        <span className="font-bold text-[#2D2D2D] text-sm">100% طبيعي</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Powered by Hoska Dev */}
            <div className="mt-12 md:mt-16 text-center">
              <p className="text-white/70 text-sm md:text-base mb-3">تطوير وتصميم بواسطة</p>
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-xl px-6 md:px-8 py-3 md:py-4 rounded-2xl hover:bg-white/30 transition-all group"
              >
                <Globe className="w-5 h-5 md:w-6 md:h-6 text-white group-hover:rotate-12 transition-transform" />
                <span className="text-white font-bold text-lg md:text-xl">Hoska Dev</span>
                <ArrowLeft className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="px-6 mt-22 mb-12 md:mb-16">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-8 max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl md:text-4xl lg:text-5xl font-black text-[#4CAF50] mb-1">{stat.number}</p>
                <p className="text-gray-500 text-sm md:text-base">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div id="features" className="px-6 mb-12 md:mb-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#2D2D2D] mb-6 md:mb-8 text-center">لماذا HHKid Studio؟</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="border border-gray-200 rounded-2xl p-4 md:p-6 text-center hover:border-[#4CAF50] transition-colors">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-[#4CAF50]/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-6 h-6 md:w-8 md:h-8 text-[#4CAF50]" />
                  </div>
                  <h3 className="font-bold text-[#2D2D2D] text-sm md:text-base mb-1">{feature.title}</h3>
                  <p className="text-gray-500 text-xs md:text-sm">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div id="reviews" className="px-6 mb-12 md:mb-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#2D2D2D] mb-6 md:mb-8 text-center">آراء عملائنا</h2>
          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            {reviews.map((review, index) => (
              <div key={index} className="border border-gray-200 rounded-2xl p-4 md:p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-3 mb-3">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-[#2D2D2D] text-sm md:text-base">{review.name}</h3>
                    <div className="flex gap-1">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-[#FF9800] fill-[#FF9800]" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm md:text-base">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Download App */}
      <div className="px-6 mb-12 md:mb-16">
        <div className="bg-gradient-to-br from-[#4CAF50] to-[#388E3C] rounded-2xl p-6 md:p-10 text-center max-w-2xl mx-auto">
          <Smartphone className="w-16 h-16 md:w-20 md:h-20 text-white mx-auto mb-4" />
          <h2 className="text-white text-2xl md:text-3xl font-bold mb-2">حمّل التطبيق الآن</h2>
          <p className="text-white/90 text-sm md:text-base mb-6">متوفر قريباً على</p>
          <div className="grid md:grid-cols-2 gap-3 max-w-md mx-auto">
            <button className="w-full bg-white hover:bg-gray-50 text-[#2D2D2D] font-bold py-3 md:py-4 rounded-xl transition-colors flex items-center justify-center gap-2">
              <Download className="w-5 h-5 md:w-6 md:h-6" />
              <span className="text-base md:text-lg">App Store</span>
            </button>
            <button className="w-full bg-white hover:bg-gray-50 text-[#2D2D2D] font-bold py-3 md:py-4 rounded-xl transition-colors flex items-center justify-center gap-2">
              <Download className="w-5 h-5 md:w-6 md:h-6" />
              <span className="text-base md:text-lg">Google Play</span>
            </button>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div id="contact" className="px-6 mb-12 md:mb-16">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#2D2D2D] mb-6 md:mb-8 text-center">تواصل معنا</h2>
          {formSubmitted ? (
            <div className="border border-[#4CAF50] bg-[#4CAF50]/10 rounded-2xl p-6 md:p-8 text-center">
              <CheckCircle className="w-12 h-12 md:w-16 md:h-16 text-[#4CAF50] mx-auto mb-3" />
              <h3 className="font-bold text-[#2D2D2D] text-lg md:text-xl mb-2">تم الإرسال بنجاح!</h3>
              <p className="text-gray-600 text-sm md:text-base">سنتواصل معك قريباً</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="الاسم"
                  className="w-full border border-gray-200 rounded-2xl py-3 md:py-4 px-4 md:px-6 text-base md:text-lg focus:border-[#4CAF50] focus:outline-none"
                  required
                />
              </div>
              <div>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="البريد الإلكتروني"
                  className="w-full border border-gray-200 rounded-2xl py-3 md:py-4 px-4 md:px-6 text-base md:text-lg focus:border-[#4CAF50] focus:outline-none"
                  required
                />
              </div>
              <div>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="رسالتك"
                  rows={4}
                  className="w-full border border-gray-200 rounded-2xl py-3 md:py-4 px-4 md:px-6 text-base md:text-lg focus:border-[#4CAF50] focus:outline-none resize-none"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#4CAF50] hover:bg-[#388E3C] text-white font-bold py-4 md:py-5 text-lg md:text-xl rounded-2xl transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />
                <span>إرسال الرسالة</span>
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Technology Partner */}
      <div className="px-6 mb-12 md:mb-16">
        <div className="border border-gray-200 rounded-2xl p-6 md:p-10 max-w-2xl mx-auto">
          <div className="text-center">
            <TrendingUp className="w-12 h-12 md:w-16 md:h-16 text-[#4CAF50] mx-auto mb-4" />
            <h3 className="font-bold text-[#2D2D2D] text-lg md:text-xl mb-2">شريك التقنية</h3>
            <p className="text-gray-600 text-sm md:text-base mb-4">
              تم تطوير HHKid Studio بواسطة فريق Hoska Dev المتخصص في بناء التطبيقات الحديثة
            </p>
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#4CAF50] hover:bg-[#388E3C] text-white font-bold px-6 md:px-8 py-3 md:py-4 text-base md:text-lg rounded-xl transition-colors"
            >
              <Globe className="w-5 h-5 md:w-6 md:h-6" />
              <span>زيارة موقع Hoska Dev</span>
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-50 px-6 py-8 md:py-12 border-t border-gray-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-6">
            <h3 className="font-bold text-[#2D2D2D] text-base md:text-lg mb-3">تابعنا</h3>
            <div className="flex justify-center gap-4 md:gap-6">
              <a href="https://twitter.com/hoskadev" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-[#4CAF50] transition-colors">
                <span className="text-2xl md:text-3xl">𝕏</span>
              </a>
              <a href="https://linkedin.com/company/hoskadev" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-[#4CAF50] transition-colors">
                <span className="text-2xl md:text-3xl">in</span>
              </a>
              <a href="https://instagram.com/hoskadev" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-[#4CAF50] transition-colors">
                <span className="text-2xl md:text-3xl">📷</span>
              </a>
            </div>
          </div>
          <div className="text-center text-gray-500 text-sm md:text-base space-y-2">
            <p>+966 50 123 4567</p>
            <p className="pt-4 border-t border-gray-200">
              © 2026 HHKid Studio. جميع الحقوق محفوظة.
            </p>
            <p className="text-xs md:text-sm">
              Developed by{' '}
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4CAF50] font-semibold hover:underline"
              >
                Hoska Dev
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}