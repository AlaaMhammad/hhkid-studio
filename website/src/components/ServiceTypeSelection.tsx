import { ChevronRight, ArrowLeft } from 'lucide-react';
import healthyBowl from 'figma:asset/75f661a5d3681d91a6cb3ac3f32bfe4dc9484210.png';
import snackPlate from 'figma:asset/46d35f53476bc34fc475bb6f1d28de23bf2e8fbc.png';

export type ServiceType = 'weight-loss' | 'muscle-gain' | 'balanced' | 'vegan' | 'keto' | 'athlete';

interface ServiceTypeSelectionProps {
  onBack: () => void;
  onSelectServiceType: (type: ServiceType) => void;
}

const services = [
  {
    type: 'weight-loss' as ServiceType,
    title: 'برنامج تخسيس',
    description: 'خطة غذائية متوازنة لفقدان الوزن بشكل صحي',
    emoji: '🔥',
    color: 'from-[#E23D28] to-[#F59121]',
    image: healthyBowl,
    features: ['سعرات أقل', 'وجبات متوازنة', 'متابعة يومية']
  },
  {
    type: 'muscle-gain' as ServiceType,
    title: 'برنامج تضخيم',
    description: 'نظام غذائي غني بالبروتين لبناء العضلات',
    emoji: '💪',
    color: 'from-[#A8D158] to-[#5F8C31]',
    image: snackPlate,
    features: ['بروتين عالي', 'وجبات كبيرة', 'قوة وطاقة']
  },
  {
    type: 'balanced' as ServiceType,
    title: 'برنامج متوازن',
    description: 'نظام غذائي شامل للحفاظ على الصحة العامة',
    emoji: '⚖️',
    color: 'from-[#F59121] to-[#A8D158]',
    image: healthyBowl,
    features: ['توازن مثالي', 'صحة شاملة', 'طاقة دائمة']
  },
  {
    type: 'vegan' as ServiceType,
    title: 'برنامج نباتي',
    description: 'وجبات نباتية 100% غنية بالعناصر الغذائية',
    emoji: '🌱',
    color: 'from-[#5F8C31] to-[#558B2F]',
    image: snackPlate,
    features: ['نباتي كامل', 'صحي وطبيعي', 'خالي من اللحوم']
  },
  {
    type: 'keto' as ServiceType,
    title: 'برنامج كيتو',
    description: 'نظام منخفض الكربوهيدرات عالي الدهون الصحية',
    emoji: '🥑',
    color: 'from-[#9BA182] to-[#8D8F75]',
    image: healthyBowl,
    features: ['قليل الكربوهيدرات', 'دهون صحية', 'حرق سريع']
  },
  {
    type: 'athlete' as ServiceType,
    title: 'برنامج رياضي',
    description: 'تغذية متخصصة للرياضيين والأنشطة المكثفة',
    emoji: '🏃',
    color: 'from-[#F59121] to-[#E23D28]',
    image: snackPlate,
    features: ['طاقة عالية', 'استشفاء سريع', 'أداء أفضل']
  }
];

export function ServiceTypeSelection({ onBack, onSelectServiceType }: ServiceTypeSelectionProps) {
  return (
    <div className="min-h-screen bg-[#FAFAF5] pb-28 max-w-[430px] mx-auto" dir="rtl">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#A8D158] via-[#5F8C31] to-[#A8D158] bg-[length:200%_auto] animate-gradient">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20"></div>
        
        <div className="relative text-white p-6 pb-8">
          <div className="max-w-md mx-auto">
            <button
              onClick={onBack}
              className="mb-6 flex items-center gap-2 group"
            >
              <div className="p-2 bg-white/10 rounded-xl group-hover:bg-white/20 transition-all backdrop-blur-xl">
                <ChevronRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </div>
              <span className="font-bold">رجوع</span>
            </button>

            <div>
              <h1 className="text-3xl font-black mb-2">اختر برنامجك</h1>
              <p className="text-white/90 text-base">اختر البرنامج الغذائي المناسب لأهدافك</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-md mx-auto px-6 -mt-4 relative z-10">
        <div className="space-y-4">
          {services.map((service) => (
            <button
              key={service.type}
              onClick={() => onSelectServiceType(service.type)}
              className="w-full relative overflow-hidden rounded-3xl shadow-lg group"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                {/* Subtle overlay for text readability */}
                <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]"></div>
              </div>

              {/* Content */}
              <div className="relative p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <h3 className="text-white font-black text-xl mb-1 drop-shadow-lg">{service.title}</h3>
                      <p className="text-white/95 text-sm drop-shadow-md">{service.description}</p>
                    </div>
                  </div>
                  <div className="flex-shrink-0 w-10 h-10 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center group-hover:bg-white/30 transition-all">
                    <ArrowLeft className="w-5 h-5 text-white group-hover:-translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Features */}
                <div className="flex items-center gap-2 flex-wrap">
                  {service.features.map((feature, index) => (
                    <div key={index} className="px-3 py-1.5 bg-white/25 backdrop-blur-md rounded-full border border-white/40">
                      <span className="text-white text-xs font-bold drop-shadow-md">✓ {feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </button>
          ))}
        </div>

        {/* Info Card */}
        <div className="mt-6 bg-white rounded-2xl p-5 shadow-md border border-gray-100">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 p-2 bg-[#A8D158]/10 rounded-xl">
              <span className="text-2xl">💡</span>
            </div>
            <div>
              <h3 className="text-[#2D2D2D] font-bold text-base mb-2">نصيحة مهمة</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                اختر البرنامج بناءً على هدفك الصحي. يمكنك دائماً تغيير البرنامج أو تخصيصه لاحقاً حسب احتياجاتك.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}