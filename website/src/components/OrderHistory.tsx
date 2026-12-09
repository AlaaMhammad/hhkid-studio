import { ChevronRight, Clock, CheckCircle2, Truck, Package, Calendar, MapPin } from 'lucide-react';
import { OrderData } from '../App';

interface OrderHistoryProps {
  onBack: () => void;
  orders: OrderData[];
}

const statusConfig = {
  preparing: {
    label: 'قيد التحضير',
    icon: Package,
    color: 'text-[#FF9800]',
    bg: 'bg-[#FF9800]/10'
  },
  delivering: {
    label: 'جاري التوصيل',
    icon: Truck,
    color: 'text-[#2196F3]',
    bg: 'bg-[#2196F3]/10'
  },
  delivered: {
    label: 'تم التوصيل',
    icon: CheckCircle2,
    color: 'text-[#4CAF50]',
    bg: 'bg-[#4CAF50]/10'
  }
};

const categoryEmojis: Record<string, string> = {
  breakfast: '🌅',
  main: '🍽️',
  salads: '🥗',
  smoothies: '🥤',
  desserts: '🍰',
  snacks: '🥜'
};

export function OrderHistory({ onBack, orders }: OrderHistoryProps) {
  const sortedOrders = [...orders].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const activeOrders = sortedOrders.filter(order => order.status !== 'delivered');
  const completedOrders = sortedOrders.filter(order => order.status === 'delivered');

  return (
    <div className="min-h-screen bg-white pb-28 max-w-[430px] mx-auto" dir="rtl">
      {/* Header */}
      <div className="px-6 pt-16 pb-8 border-b border-gray-100">
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          <ChevronRight className="w-5 h-5" />
          <span>رجوع</span>
        </button>
        <h1 className="text-[#2D2D2D] text-2xl font-bold mb-1">طلباتي</h1>
        <p className="text-gray-500 text-sm">إجمالي {orders.length} طلب</p>
      </div>

      <div className="px-6 py-6">
        {/* Active Orders */}
        {activeOrders.length > 0 && (
          <div className="mb-8">
            <h2 className="text-[#2D2D2D] font-bold mb-4">الطلبات النشطة</h2>
            <div className="space-y-4">
              {activeOrders.map((order) => {
                const config = statusConfig[order.status];
                const Icon = config.icon;
                
                return (
                  <div key={order.id} className="border border-gray-200 rounded-2xl p-4">
                    <div className="flex items-start gap-3 mb-4">
                      <span className="text-3xl">{categoryEmojis[order.category] || '🍽️'}</span>
                      <div className="flex-1">
                        <h3 className="text-[#2D2D2D] font-bold mb-1">{order.mealName}</h3>
                        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${config.bg} ${config.color}`}>
                          <Icon className="w-4 h-4" />
                          <span className="text-sm font-semibold">{config.label}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between text-gray-600">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>{order.deliveryTime}</span>
                        </div>
                        <span className="font-bold text-[#4CAF50]">{order.price} ر.س</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span>{order.deliveryAddress}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Completed Orders */}
        {completedOrders.length > 0 && (
          <div>
            <h2 className="text-[#2D2D2D] font-bold mb-4">الطلبات المكتملة</h2>
            <div className="space-y-3">
              {completedOrders.map((order) => (
                <div key={order.id} className="border border-gray-100 rounded-2xl p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{categoryEmojis[order.category] || '🍽️'}</span>
                    <div className="flex-1">
                      <h3 className="text-[#2D2D2D] font-semibold mb-1">{order.mealName}</h3>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">
                          {new Date(order.date).toLocaleDateString('ar-SA')}
                        </span>
                        <span className="font-bold text-[#4CAF50]">{order.price} ر.س</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {orders.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-[#2D2D2D] font-bold text-lg mb-2">لا توجد طلبات</h3>
            <p className="text-gray-500 text-sm mb-6">ابدأ بطلب وجبتك الأولى</p>
            <button
              onClick={onBack}
              className="bg-[#4CAF50] text-white font-semibold px-6 py-3 rounded-2xl hover:bg-[#388E3C] transition-colors"
            >
              اطلب الآن
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
