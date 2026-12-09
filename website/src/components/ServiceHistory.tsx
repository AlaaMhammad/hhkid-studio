import { ChevronRight, Calendar, User, Phone } from 'lucide-react';
import { ServiceRequestData } from './ServiceRequestForm';
import tunaSalad from 'figma:asset/9d4000a8061994052d28c98363d3ac06de29ec49.png';
import chickenPlate from 'figma:asset/fcea4d056d65e0fd8f7b9ac28204b757134f3ff6.png';
import healthyBowl from 'figma:asset/47cefe04f55370307c1360e177e969a2109515be.png';
import salmonPlate from 'figma:asset/b3b2e4ce751b09742ca84929f521985ad82aeccc.png';

interface ServiceHistoryProps {
  onBack: () => void;
  cards: ServiceRequestData[];
  onViewCard: (card: ServiceRequestData) => void;
}

const mealImages = [tunaSalad, chickenPlate, healthyBowl, salmonPlate];

const serviceTypeNames = {
  'weight-loss': 'برنامج تخسيس',
  'muscle-gain': 'برنامج تضخيم',
  'balanced': 'برنامج متوازن',
  'vegan': 'برنامج نباتي',
  'keto': 'برنامج كيتو',
  'athlete': 'برنامج رياضي',
  // Arabic keys
  'تخسيس': 'برنامج تخسيس',
  'تضخيم': 'برنامج تضخيم',
  'متوازن': 'برنامج متوازن',
  'نباتي': 'برنامج نباتي',
  'كيتو': 'برنامج كيتو',
  'رياضي': 'برنامج رياضي'
};

const serviceTypeEmojis = {
  'weight-loss': '🔥',
  'muscle-gain': '💪',
  'balanced': '⚖️',
  'vegan': '🌱',
  'keto': '🥑',
  'athlete': '🏃'
};

const statusInfo = {
  'تحت المراجعة': {
    label: 'قيد الانتظار',
    color: 'from-[#F59121] to-[#EF6C00]',
    bgColor: 'bg-[#F59121]'
  },
  'قيد التنفيذ': {
    label: 'قيد التنفيذ',
    color: 'from-[#A8D158] to-[#5F8C31]',
    bgColor: 'bg-[#A8D158]'
  },
  'مكتمل': {
    label: 'مكتمل',
    color: 'from-[#5F8C31] to-[#558B2F]',
    bgColor: 'bg-[#5F8C31]'
  },
  // Fallback for English keys
  pending: {
    label: 'قيد الانتظار',
    color: 'from-[#F59121] to-[#EF6C00]',
    bgColor: 'bg-[#F59121]'
  },
  'in-progress': {
    label: 'قيد التنفيذ',
    color: 'from-[#A8D158] to-[#5F8C31]',
    bgColor: 'bg-[#A8D158]'
  },
  completed: {
    label: 'مكتمل',
    color: 'from-[#5F8C31] to-[#558B2F]',
    bgColor: 'bg-[#5F8C31]'
  }
};

export function ServiceHistory({ onBack, cards, onViewCard }: ServiceHistoryProps) {
  const sortedCards = [...cards].sort((a, b) => {
    const dateA = new Date(a.date.split('/').reverse().join('-'));
    const dateB = new Date(b.date.split('/').reverse().join('-'));
    return dateB.getTime() - dateA.getTime();
  });

  const stats = {
    total: cards.length,
    pending: cards.filter(c => c.status === 'تحت المراجعة').length,
    inProgress: cards.filter(c => c.status === 'قيد التنفيذ').length,
    completed: cards.filter(c => c.status === 'مكتمل').length
  };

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

            <div className="mb-6">
              <h1 className="text-3xl font-black mb-2">طلباتي</h1>
              <p className="text-white/90 text-base">تاريخ جميع طلباتك</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-3">
              <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-3 border border-white/30">
                <p className="text-2xl font-black text-white mb-1">{stats.total}</p>
                <p className="text-white/80 text-xs font-medium">الكل</p>
              </div>
              <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-3 border border-white/30">
                <p className="text-2xl font-black text-white mb-1">{stats.pending}</p>
                <p className="text-white/80 text-xs font-medium">انتظار</p>
              </div>
              <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-3 border border-white/30">
                <p className="text-2xl font-black text-white mb-1">{stats.inProgress}</p>
                <p className="text-white/80 text-xs font-medium">تنفيذ</p>
              </div>
              <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-3 border border-white/30">
                <p className="text-2xl font-black text-white mb-1">{stats.completed}</p>
                <p className="text-white/80 text-xs font-medium">مكتمل</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="max-w-md mx-auto px-6 -mt-4 relative z-10">
        {sortedCards.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 shadow-md border border-gray-100 text-center">
            <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <span className="text-4xl">📋</span>
            </div>
            <h3 className="text-[#2D2D2D] font-bold text-xl mb-2">لا توجد طلبات</h3>
            <p className="text-gray-500 text-sm">لم تقم بإنشاء أي طلب بعد</p>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedCards.map((card, index) => {
              const status = statusInfo[card.status] || statusInfo['pending'];
              const mealImage = mealImages[index % mealImages.length];
              
              return (
                <button
                  key={card.id}
                  onClick={() => onViewCard(card)}
                  className="w-full relative overflow-hidden rounded-3xl shadow-lg group"
                >
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <img 
                      src={mealImage} 
                      alt={serviceTypeNames[card.serviceType]}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/30"></div>
                  </div>

                  {/* Content */}
                  <div className="relative p-5">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <h3 className="text-white font-black text-lg mb-1">
                            {serviceTypeNames[card.serviceType]}
                          </h3>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-3.5 h-3.5 text-white/80" />
                            <p className="text-white/90 text-xs">{card.date}</p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Status Badge */}
                      <div className={`px-3 py-1.5 bg-gradient-to-r ${status.color} rounded-full`}>
                        <span className="text-white text-xs font-bold">{status.label}</span>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-white/90">
                        <User className="w-4 h-4" />
                        <span className="text-sm font-medium">هدى ايمن</span>
                      </div>
                      <div className="flex items-center gap-2 text-white/90">
                        <Phone className="w-4 h-4" />
                        <span className="text-sm font-medium">{card.contactInfo.phone}</span>
                      </div>
                    </div>

                    {/* Info Pills */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <div className="px-3 py-1.5 bg-white/20 backdrop-blur-xl rounded-full border border-white/30">
                        <span className="text-white text-xs font-bold">👥 {card.numberOfPeople} {card.numberOfPeople === 1 ? 'شخص' : 'أشخاص'}</span>
                      </div>
                      <div className="px-3 py-1.5 bg-white/20 backdrop-blur-xl rounded-full border border-white/30">
                        <span className="text-white text-xs font-bold">📅 {card.duration}</span>
                      </div>
                      {card.startDate && (
                        <div className="px-3 py-1.5 bg-white/20 backdrop-blur-xl rounded-full border border-white/30">
                          <span className="text-white text-xs font-bold">🗓️ {card.startDate}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Hover Shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}