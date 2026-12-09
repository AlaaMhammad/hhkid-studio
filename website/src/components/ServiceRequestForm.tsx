import { ChevronRight, User, Phone, Mail, MapPin, Users, Calendar, FileText } from 'lucide-react';
import { useState } from 'react';
import { ServiceType } from './ServiceTypeSelection';

export interface ServiceRequestData {
  id?: string;
  date?: string;
  status?: 'pending' | 'in-progress' | 'completed';
  serviceType: ServiceType;
  numberOfPeople?: number;
  duration?: string;
  startDate?: string;
  serviceInfo: {
    propertyType: 'individual' | 'couple' | 'family' | 'group' | 'other';
    area: string;
    roomsCount: string;
    preferredDate: string;
    preferredTime: string;
  };
  contactInfo: {
    name: string;
    phone: string;
    email: string;
    address: string;
    city: string;
  };
  notes?: string;
}

interface ServiceRequestFormProps {
  onBack: () => void;
  onSubmit: (data: ServiceRequestData) => void;
  serviceType: ServiceType;
}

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

const subscriptionTypes = [
  { id: 'individual', name: 'فردي', emoji: '👤', desc: '1 شخص' },
  { id: 'couple', name: 'زوجين', emoji: '👥', desc: '2 أشخاص' },
  { id: 'family', name: 'عائلة', emoji: '👨‍👩‍👧‍👦', desc: '3-4 أشخاص' },
  { id: 'group', name: 'مجموعة', emoji: '👥👥', desc: '5+ أشخاص' },
  { id: 'other', name: 'مخصص', emoji: '⚙️', desc: 'حدد العدد' }
];

export function ServiceRequestForm({ onBack, onSubmit, serviceType }: ServiceRequestFormProps) {
  const [formData, setFormData] = useState<ServiceRequestData>({
    serviceType,
    serviceInfo: {
      propertyType: 'individual',
      area: '1',
      roomsCount: '7',
      preferredDate: '',
      preferredTime: ''
    },
    contactInfo: {
      name: '',
      phone: '',
      email: '',
      address: '',
      city: ''
    },
    notes: ''
  });

  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.contactInfo.name.trim()) newErrors.name = 'الاسم مطلوب';
    if (!formData.contactInfo.phone.trim()) newErrors.phone = 'رقم الهاتف مطلوب';
    if (!formData.contactInfo.address.trim()) newErrors.address = 'العنوان مطلوب';
    if (!formData.serviceInfo.area.trim()) newErrors.area = 'عدد الأشخاص مطلوب';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    
    setTimeout(() => {
      onSubmit(formData);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF5] pb-28 max-w-[430px] mx-auto" dir="rtl">
      {/* Header */}
      <div className="bg-white pt-16 pb-8 px-6 border-b border-gray-100">
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 group"
        >
          <div className="p-2 bg-gray-100 rounded-xl group-hover:bg-gray-200 transition-all">
            <ChevronRight className="w-5 h-5 text-gray-600 group-hover:-translate-x-1 transition-transform" />
          </div>
          <span className="font-semibold text-gray-700">رجوع</span>
        </button>

        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-[#A8D158] rounded-2xl flex items-center justify-center shadow-md text-3xl">
            {serviceTypeEmojis[serviceType]}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#2D2D2D] mb-1">{serviceTypeNames[serviceType]}</h1>
            <p className="text-gray-500 text-sm">املأ البيانات لإكمال طلبك</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="px-6 mt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Subscription Info Section */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="text-[#2D2D2D] font-bold text-base mb-5 pb-3 border-b border-gray-100 flex items-center gap-2">
              <Users className="w-5 h-5 text-gray-400" />
              تفاصيل الاشتراك
            </h2>

            <div className="space-y-4">
              {/* Subscription Type */}
              <div>
                <label className="block text-gray-600 text-sm mb-3 font-medium">نوع الاشتراك</label>
                <div className="grid grid-cols-3 gap-2">
                  {subscriptionTypes.slice(0, 3).map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setFormData({
                        ...formData,
                        serviceInfo: { 
                          ...formData.serviceInfo, 
                          propertyType: type.id as any,
                          area: type.id === 'individual' ? '1' : type.id === 'couple' ? '2' : type.id === 'family' ? '4' : formData.serviceInfo.area
                        }
                      })}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        formData.serviceInfo.propertyType === type.id
                          ? 'bg-[#A8D158]/10 border-[#A8D158] text-[#2D2D2D]'
                          : 'bg-white border-gray-200 text-gray-600 hover:border-[#A8D158]/50'
                      }`}
                    >
                      <div className="text-2xl mb-1">{type.emoji}</div>
                      <div className="text-xs font-semibold mb-0.5">{type.name}</div>
                      <div className="text-[10px] text-gray-400">{type.desc}</div>
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {subscriptionTypes.slice(3).map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setFormData({
                        ...formData,
                        serviceInfo: { ...formData.serviceInfo, propertyType: type.id as any }
                      })}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        formData.serviceInfo.propertyType === type.id
                          ? 'bg-[#A8D158]/10 border-[#A8D158] text-[#2D2D2D]'
                          : 'bg-white border-gray-200 text-gray-600 hover:border-[#A8D158]/50'
                      }`}
                    >
                      <div className="text-2xl mb-1">{type.emoji}</div>
                      <div className="text-xs font-semibold mb-0.5">{type.name}</div>
                      <div className="text-[10px] text-gray-400">{type.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Number of People */}
              <div>
                <label className="block text-gray-600 text-sm mb-2 font-medium">عدد الأشخاص</label>
                <input
                  type="number"
                  min="1"
                  value={formData.serviceInfo.area}
                  onChange={(e) => setFormData({
                    ...formData,
                    serviceInfo: { ...formData.serviceInfo, area: e.target.value }
                  })}
                  className={`w-full px-4 py-3 bg-white border-2 rounded-xl focus:outline-none text-[#2D2D2D] placeholder-gray-400 transition-all ${
                    errors.area ? 'border-red-500' : 'border-gray-200 focus:border-[#A8D158]'
                  }`}
                  placeholder="مثال: 1"
                />
                {errors.area && <p className="text-red-500 text-xs mt-1">{errors.area}</p>}
              </div>

              {/* Duration */}
              <div>
                <label className="block text-gray-600 text-sm mb-2 font-medium">مدة البرنامج (أيام)</label>
                <select
                  value={formData.serviceInfo.roomsCount}
                  onChange={(e) => setFormData({
                    ...formData,
                    serviceInfo: { ...formData.serviceInfo, roomsCount: e.target.value }
                  })}
                  className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#A8D158] text-[#2D2D2D] transition-all"
                >
                  <option value="7">7 أيام (أسبوع)</option>
                  <option value="14">14 يوم (أسبوعين)</option>
                  <option value="21">21 يوم (3 أسابيع)</option>
                  <option value="30">30 يوم (شهر)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Schedule Section */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="text-[#2D2D2D] font-bold text-base mb-5 pb-3 border-b border-gray-100 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-gray-400" />
              تاريخ بدء التوصيل
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-600 text-sm mb-2 font-medium">التاريخ</label>
                <input
                  type="date"
                  value={formData.serviceInfo.preferredDate}
                  onChange={(e) => setFormData({
                    ...formData,
                    serviceInfo: { ...formData.serviceInfo, preferredDate: e.target.value }
                  })}
                  className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#A8D158] text-[#2D2D2D] transition-all"
                />
              </div>

              <div>
                <label className="block text-gray-600 text-sm mb-2 font-medium">الوقت المفضل</label>
                <select
                  value={formData.serviceInfo.preferredTime}
                  onChange={(e) => setFormData({
                    ...formData,
                    serviceInfo: { ...formData.serviceInfo, preferredTime: e.target.value }
                  })}
                  className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#A8D158] text-[#2D2D2D] transition-all"
                >
                  <option value="">اختر الوقت</option>
                  <option value="08:00">8:00 صباحاً</option>
                  <option value="10:00">10:00 صباحاً</option>
                  <option value="12:00">12:00 ظهراً</option>
                  <option value="14:00">2:00 مساءً</option>
                  <option value="16:00">4:00 مساءً</option>
                  <option value="18:00">6:00 مساءً</option>
                </select>
              </div>
            </div>
          </div>

          {/* Contact Info Section */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="text-[#2D2D2D] font-bold text-base mb-5 pb-3 border-b border-gray-100 flex items-center gap-2">
              <User className="w-5 h-5 text-gray-400" />
              معلومات التواصل
            </h2>

            <div className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-gray-600 text-sm mb-2 font-medium">الاسم الكامل</label>
                <div className="relative">
                  <User className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    value={formData.contactInfo.name}
                    onChange={(e) => setFormData({
                      ...formData,
                      contactInfo: { ...formData.contactInfo, name: e.target.value }
                    })}
                    className={`w-full pr-12 pl-4 py-3 bg-white border-2 rounded-xl focus:outline-none text-[#2D2D2D] placeholder-gray-400 transition-all ${
                      errors.name ? 'border-red-500' : 'border-gray-200 focus:border-[#A8D158]'
                    }`}
                    placeholder="أحمد محمد"
                  />
                </div>
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-gray-600 text-sm mb-2 font-medium">رقم الهاتف</label>
                <div className="relative">
                  <Phone className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="tel"
                    value={formData.contactInfo.phone}
                    onChange={(e) => setFormData({
                      ...formData,
                      contactInfo: { ...formData.contactInfo, phone: e.target.value }
                    })}
                    className={`w-full pr-12 pl-4 py-3 bg-white border-2 rounded-xl focus:outline-none text-[#2D2D2D] placeholder-gray-400 transition-all ${
                      errors.phone ? 'border-red-500' : 'border-gray-200 focus:border-[#A8D158]'
                    }`}
                    placeholder="05xxxxxxxx"
                  />
                </div>
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-600 text-sm mb-2 font-medium">البريد الإلكتروني (اختياري)</label>
                <div className="relative">
                  <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    value={formData.contactInfo.email}
                    onChange={(e) => setFormData({
                      ...formData,
                      contactInfo: { ...formData.contactInfo, email: e.target.value }
                    })}
                    className="w-full pr-12 pl-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#A8D158] text-[#2D2D2D] placeholder-gray-400 transition-all"
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="block text-gray-600 text-sm mb-2 font-medium">عنوان التوصيل</label>
                <div className="relative">
                  <MapPin className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    value={formData.contactInfo.address}
                    onChange={(e) => setFormData({
                      ...formData,
                      contactInfo: { ...formData.contactInfo, address: e.target.value }
                    })}
                    className={`w-full pr-12 pl-4 py-3 bg-white border-2 rounded-xl focus:outline-none text-[#2D2D2D] placeholder-gray-400 transition-all ${
                      errors.address ? 'border-red-500' : 'border-gray-200 focus:border-[#A8D158]'
                    }`}
                    placeholder="الشارع والحي"
                  />
                </div>
                {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
              </div>

              {/* City */}
              <div>
                <label className="block text-gray-600 text-sm mb-2 font-medium">المدينة</label>
                <input
                  type="text"
                  value={formData.contactInfo.city}
                  onChange={(e) => setFormData({
                    ...formData,
                    contactInfo: { ...formData.contactInfo, city: e.target.value }
                  })}
                  className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#A8D158] text-[#2D2D2D] placeholder-gray-400 transition-all"
                  placeholder="الرياض، جدة، الدمام..."
                />
              </div>
            </div>
          </div>

          {/* Notes Section */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="text-[#2D2D2D] font-bold text-base mb-5 pb-3 border-b border-gray-100 flex items-center gap-2">
              <FileText className="w-5 h-5 text-gray-400" />
              ملاحظات إضافية (اختياري)
            </h2>

            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={4}
              className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#A8D158] text-[#2D2D2D] placeholder-gray-400 transition-all resize-none"
              placeholder="مثال: حساسية من منتجات الألبان، تفضيل وجبات خفيفة..."
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-[#A8D158] text-white rounded-2xl font-bold hover:bg-[#5F8C31] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-base shadow-md"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                جاري إرسال الطلب...
              </>
            ) : (
              <>
                <span>إرسال الطلب</span>
                <span className="text-xl">🥗</span>
              </>
            )}
          </button>

          {/* Info Box */}
          <div className="bg-[#A8D158]/10 border border-[#A8D158]/20 rounded-2xl p-4">
            <p className="text-xs text-gray-600 text-center leading-relaxed">
              🥗 سيتم التواصل معك خلال 24 ساعة لتأكيد الطلب وجدولة التوصيل
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
