import { ChevronRight, Calendar, User, Phone, Mail, MapPin, Clock, Utensils } from 'lucide-react';
import { ServiceRequestData } from './ServiceRequestForm';
import tunaSalad from 'figma:asset/9d4000a8061994052d28c98363d3ac06de29ec49.png';
import chickenPlate from 'figma:asset/fcea4d056d65e0fd8f7b9ac28204b757134f3ff6.png';
import healthyBowl from 'figma:asset/47cefe04f55370307c1360e177e969a2109515be.png';
import salmonPlate from 'figma:asset/b3b2e4ce751b09742ca84929f521985ad82aeccc.png';

interface CardPreviewProps {
  onBack: () => void;
  card: ServiceRequestData;
}

const mealImages = [tunaSalad, chickenPlate, healthyBowl, salmonPlate];

const serviceTypeNames = {
  'weight-loss': 'برنامج تخسيس',
  'muscle-gain': 'برنامج تضخيم',
  'balanced': 'برنامج متوازن',
  'vegan': 'برنامج نباتي',
  'keto': 'برنامج كيتو',
  'athlete': 'برنامج رياضي'
};

const serviceTypeEmojis = {
  'weight-loss': '🔥',
  'muscle-gain': '💪',
  'balanced': '⚖️',
  'vegan': '🌱',
  'keto': '🥑',
  'athlete': '🏃'
};

const serviceTypeDescriptions = {
  'weight-loss': 'خطة غذائية متوازنة لفقدان الوزن بشكل صحي',
  'muscle-gain': 'نظام غذائي غني بالبروتين لبناء العضلات',
  'balanced': 'نظام غذائي شامل للحفاظ على الصحة العامة',
  'vegan': 'وجبات نباتية 100% غنية بالعناصر الغذائية',
  'keto': 'نظام منخفض الكربوهيدرات عالي الدهون الصحية',
  'athlete': 'تغذية متخصصة للرياضيين والأنشطة المكثفة'
};

const statusInfo = {
  pending: {
    label: 'قيد الانتظار',
    color: 'from-[#F59121] to-[#EF6C00]',
    icon: '⏳'
  },
  'in-progress': {
    label: 'قيد التنفيذ',
    color: 'from-[#A8D158] to-[#5F8C31]',
    icon: '🔄'
  },
  completed: {
    label: 'مكتمل',
    color: 'from-[#5F8C31] to-[#558B2F]',
    icon: '✅'
  }
};

export function CardPreview({ onBack, card }: CardPreviewProps) {
  const status = statusInfo[card.status || 'pending'];
  const mealImage = mealImages[Math.floor(Math.random() * mealImages.length)];

  return (
    <div className="min-h-screen bg-[#FAFAF5] pb-28 max-w-[430px] mx-auto" dir="rtl">
      {/* Hero Image Section */}
      <div className="relative h-[300px] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={mealImage} 
            alt={serviceTypeNames[card.serviceType]}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#FAFAF5]"></div>
        </div>

        <div className="relative z-10 h-full flex flex-col justify-between p-6">
          {/* Back Button */}
          <button
            onClick={onBack}
            className="self-start flex items-center gap-2 group"
          >
            <div className="p-2 bg-white/10 rounded-xl group-hover:bg-white/20 transition-all backdrop-blur-xl border border-white/30">
              <ChevronRight className="w-5 h-5 text-white group-hover:-translate-x-1 transition-transform" />
            </div>
          </button>

          {/* Program Info */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center border-2 border-white/30 text-4xl">
                {serviceTypeEmojis[card.serviceType]}
              </div>
              <div className="flex-1">
                <h1 className="text-2xl font-black text-white mb-1">
                  {serviceTypeNames[card.serviceType]}
                </h1>
                <p className="text-white/90 text-sm">{serviceTypeDescriptions[card.serviceType]}</p>
              </div>
            </div>

            {/* Status Badge */}
            <div className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${status.color} rounded-full`}>
              <span className="text-xl">{status.icon}</span>
              <span className="text-white text-sm font-bold">{status.label}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 -mt-6 relative z-20">
        {/* Order Details Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 mb-4">
          <h2 className="text-[#2D2D2D] font-black text-xl mb-4">تفاصيل الطلب</h2>
          
          <div className="space-y-4">
            {/* Date */}
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <div className="w-10 h-10 bg-gradient-to-br from-[#A8D158] to-[#5F8C31] rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-gray-500 text-xs mb-1">تاريخ الطلب</p>
                <p className="text-[#2D2D2D] font-bold">{card.date}</p>
              </div>
            </div>

            {/* Number of People */}
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <div className="w-10 h-10 bg-gradient-to-br from-[#F59121] to-[#E23D28] rounded-xl flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-gray-500 text-xs mb-1">عدد الأشخاص</p>
                <p className="text-[#2D2D2D] font-bold">{card.numberOfPeople} {card.numberOfPeople === 1 ? 'شخص' : 'أشخاص'}</p>
              </div>
            </div>

            {/* Duration */}
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <div className="w-10 h-10 bg-gradient-to-br from-[#9BA182] to-[#8D8F75] rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-gray-500 text-xs mb-1">المدة</p>
                <p className="text-[#2D2D2D] font-bold">{card.duration}</p>
              </div>
            </div>

            {/* Start Date */}
            {card.startDate && (
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-gradient-to-br from-[#A8D158] to-[#5F8C31] rounded-xl flex items-center justify-center">
                  <Utensils className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-gray-500 text-xs mb-1">تاريخ البدء</p>
                  <p className="text-[#2D2D2D] font-bold">{card.startDate}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Contact Info Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 mb-4">
          <h2 className="text-[#2D2D2D] font-black text-xl mb-4">معلومات التواصل</h2>
          
          <div className="space-y-4">
            {/* Name */}
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <div className="w-10 h-10 bg-gradient-to-br from-[#A8D158] to-[#5F8C31] rounded-xl flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-gray-500 text-xs mb-1">الاسم</p>
                <p className="text-[#2D2D2D] font-bold">{card.contactInfo.name}</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <div className="w-10 h-10 bg-gradient-to-br from-[#F59121] to-[#E23D28] rounded-xl flex items-center justify-center">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-gray-500 text-xs mb-1">رقم الهاتف</p>
                <p className="text-[#2D2D2D] font-bold" dir="ltr">{card.contactInfo.phone}</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <div className="w-10 h-10 bg-gradient-to-br from-[#9BA182] to-[#8D8F75] rounded-xl flex items-center justify-center">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-gray-500 text-xs mb-1">البريد الإلكتروني</p>
                <p className="text-[#2D2D2D] font-bold text-sm break-all" dir="ltr">{card.contactInfo.email}</p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
              <div className="w-10 h-10 flex-shrink-0 bg-gradient-to-br from-[#A8D158] to-[#5F8C31] rounded-xl flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-gray-500 text-xs mb-1">العنوان</p>
                <p className="text-[#2D2D2D] font-bold leading-relaxed">{card.contactInfo.address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Notes Card */}
        {card.notes && card.notes.trim() && (
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6">
            <h2 className="text-[#2D2D2D] font-black text-xl mb-4">ملاحظات إضافية</h2>
            <div className="p-4 bg-gray-50 rounded-xl">
              <p className="text-[#2D2D2D] leading-relaxed">{card.notes}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
