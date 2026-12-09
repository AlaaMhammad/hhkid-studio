import { ArrowLeft, Clock, MapPin, ShoppingBag, Star } from 'lucide-react';
import { OrderData } from '../App';

interface HomeScreenProps {
  userName: string;
  onOrderNow: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  ordersData: OrderData[];
}

const mealCategories = [
  {
    id: 'breakfast',
    title: 'إفطار',
    emoji: '🌅',
    image: 'https://images.unsplash.com/photo-1564093497595-593b96d80180?w=600'
  },
  {
    id: 'main',
    title: 'وجبات رئيسية',
    emoji: '🍽️',
    image: 'https://images.unsplash.com/photo-1758157836016-3f3fbc5bf796?w=600'
  },
  {
    id: 'salads',
    title: 'سلطات',
    emoji: '🥗',
    image: 'https://images.unsplash.com/photo-1654458804670-2f4f26ab3154?w=600'
  },
  {
    id: 'smoothies',
    title: 'مشروبات',
    emoji: '🥤',
    image: 'https://images.unsplash.com/photo-1709139068234-f83a548f3bec?w=600'
  },
  {
    id: 'desserts',
    title: 'حلويات',
    emoji: '🍰',
    image: 'https://images.unsplash.com/photo-1600648832373-6f5e75b71ce3?w=600'
  },
  {
    id: 'snacks',
    title: 'وجبات خفيفة',
    emoji: '🥜',
    image: 'https://images.unsplash.com/photo-1621926036641-596caba94387?w=600'
  }
];

const features = [
  { icon: Clock, text: 'توصيل خلال 30 دقيقة' },
  { icon: Star, text: 'مكونات طبيعية 100%' },
  { icon: MapPin, text: 'توصيل مجاني +100 ر.س' }
];

export function HomeScreen({ userName, onOrderNow, onViewHistory, ordersData }: HomeScreenProps) {
  const activeOrders = ordersData.filter(order => order.status !== 'delivered');

  return (
    <div className="min-h-screen bg-white pb-28 max-w-[430px] mx-auto" dir="rtl">
      {/* Header */}
      <div className="px-6 pt-16 pb-8">
        <h1 className="text-[#2D2D2D] text-3xl font-bold mb-2">
          مرحباً، {userName}
        </h1>
        <p className="text-gray-500">ماذا تريد أن تطلب اليوم؟</p>
      </div>

      {/* Search/Order Button */}
      <div className="px-6 mb-8">
        <button
          onClick={onOrderNow}
          className="w-full bg-[#4CAF50] hover:bg-[#388E3C] text-white rounded-2xl p-5 transition-colors flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-6 h-6" />
            <span className="font-semibold">ابدأ الطلب</span>
          </div>
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Active Orders */}
      {activeOrders.length > 0 && (
        <div className="px-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[#2D2D2D] font-bold text-lg">طلباتك النشطة</h2>
            <button
              onClick={onViewHistory}
              className="text-[#4CAF50] text-sm hover:underline"
            >
              عرض الكل
            </button>
          </div>
          <div className="space-y-3">
            {activeOrders.slice(0, 2).map((order) => (
              <div key={order.id} className="border border-gray-200 rounded-2xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-[#2D2D2D] font-semibold">{order.mealName}</h3>
                  <span className="text-[#4CAF50] font-bold">{order.price} ر.س</span>
                </div>
                <p className="text-gray-500 text-sm">
                  {order.status === 'preparing' ? 'قيد التحضير' : 'جاري التوصيل'}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Features */}
      <div className="px-6 mb-8">
        <div className="flex gap-3 overflow-x-auto hide-scrollbar">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="flex-shrink-0 border border-gray-200 rounded-2xl px-4 py-3 flex items-center gap-2">
                <Icon className="w-4 h-4 text-[#4CAF50]" />
                <span className="text-sm text-gray-700 whitespace-nowrap">{feature.text}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Categories */}
      <div className="px-6">
        <h2 className="text-[#2D2D2D] font-bold text-lg mb-4">الفئات</h2>
        <div className="grid grid-cols-2 gap-4">
          {mealCategories.map((category) => (
            <button
              key={category.id}
              onClick={onOrderNow}
              className="relative overflow-hidden rounded-2xl aspect-square group"
            >
              <img 
                src={category.image}
                alt={category.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="text-3xl mb-2">{category.emoji}</div>
                <h3 className="text-white font-bold">{category.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
