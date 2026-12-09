import { ChevronRight, Star, Plus, Minus, MapPin, Clock, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { MealCategory, OrderData } from '../App';

interface MealOrderScreenProps {
  onBack: () => void;
  onSubmitOrder: (order: Omit<OrderData, 'id' | 'date' | 'status'>) => void;
}

const mealCategories = [
  { id: 'breakfast' as MealCategory, title: 'إفطار', emoji: '🌅' },
  { id: 'main' as MealCategory, title: 'وجبات رئيسية', emoji: '🍽️' },
  { id: 'salads' as MealCategory, title: 'سلطات', emoji: '🥗' },
  { id: 'smoothies' as MealCategory, title: 'مشروبات', emoji: '🥤' },
  { id: 'desserts' as MealCategory, title: 'حلويات', emoji: '🍰' },
  { id: 'snacks' as MealCategory, title: 'وجبات خفيفة', emoji: '🥜' }
];

const meals: Record<MealCategory, Array<{ name: string; price: number; description: string; rating: number }>> = {
  breakfast: [
    { name: 'بول أساي مع الفواكه', price: 45, description: 'توت أساي مع موز وفراولة وجرانولا', rating: 4.8 },
    { name: 'شوفان بالعسل والمكسرات', price: 30, description: 'شوفان طبيعي مع عسل نحل ومكسرات صحية', rating: 4.7 },
    { name: 'توست أفوكادو مع البيض', price: 35, description: 'توست قمح كامل مع أفوكادو وبيض مسلوق', rating: 4.9 }
  ],
  main: [
    { name: 'سلمون مشوي مع الخضار', price: 85, description: 'سلمون طازج مع خضار مشكلة', rating: 4.9 },
    { name: 'دجاج مشوي مع الكينوا', price: 65, description: 'صدور دجاج مع كينوا وخضار', rating: 4.8 },
    { name: 'ستيك لحم مع البطاطا الحلوة', price: 95, description: 'لحم طري مع بطاطا حلوة مشوية', rating: 4.7 }
  ],
  salads: [
    { name: 'سلطة سيزر بالدجاج', price: 40, description: 'خس روماني مع دجاج مشوي وجبنة بارميزان', rating: 4.8 },
    { name: 'سلطة يونانية', price: 35, description: 'خضار طازجة مع جبنة فيتا وزيتون', rating: 4.6 },
    { name: 'سلطة الكينوا والأفوكادو', price: 45, description: 'كينوا مع أفوكادو وطماطم كرزية', rating: 4.9 }
  ],
  smoothies: [
    { name: 'سموذي التوت والموز', price: 20, description: 'توت مشكل مع موز وحليب لوز', rating: 4.7 },
    { name: 'سموذي المانجو الاستوائي', price: 22, description: 'مانجو طازجة مع أناناس وجوز هند', rating: 4.8 },
    { name: 'سموذي السبانخ الأخضر', price: 25, description: 'سبانخ مع تفاح أخضر وموز', rating: 4.6 }
  ],
  desserts: [
    { name: 'كرات الطاقة بالتمر', price: 15, description: 'تمر مع مكسرات وكاكاو خام', rating: 4.9 },
    { name: 'موس الشوكولاتة الصحي', price: 25, description: 'موس أفوكادو بالكاكاو والعسل', rating: 4.7 },
    { name: 'تشيز كيك بالفراولة', price: 30, description: 'تشيز كيك صحي بقاعدة الشوفان', rating: 4.8 }
  ],
  snacks: [
    { name: 'مكسرات مشكلة محمصة', price: 18, description: 'لوز وكاجو وجوز محمص قليلاً', rating: 4.7 },
    { name: 'قطع الفواكه المجففة', price: 15, description: 'فواكه طبيعية مجففة بدون سكر', rating: 4.6 },
    { name: 'ألواح البروتين', price: 20, description: 'ألواح طبيعية غنية بالبروتين', rating: 4.8 }
  ]
};

export function MealOrderScreen({ onBack, onSubmitOrder }: MealOrderScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState<MealCategory>('breakfast');
  const [selectedMeal, setSelectedMeal] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [deliveryAddress, setDeliveryAddress] = useState('حي النرجس، الرياض');
  const [deliveryTime, setDeliveryTime] = useState('10:00 صباحاً');
  const [showOrderForm, setShowOrderForm] = useState(false);

  const currentMeals = meals[selectedCategory];
  const selectedMealData = currentMeals.find(m => m.name === selectedMeal);

  const handleSelectMeal = (mealName: string) => {
    setSelectedMeal(mealName);
    setQuantity(1);
    setShowOrderForm(true);
  };

  const handleSubmit = () => {
    if (!selectedMeal || !selectedMealData) return;

    const order: Omit<OrderData, 'id' | 'date' | 'status'> = {
      category: selectedCategory,
      mealName: selectedMeal,
      quantity: quantity,
      price: selectedMealData.price * quantity,
      deliveryAddress: deliveryAddress,
      deliveryTime: deliveryTime,
      customerInfo: {
        name: 'هدى ايمن',
        phone: '+966 50 123 4567',
        email: 'demo@hhkidstudio.site'
      }
    };

    onSubmitOrder(order);
  };

  if (showOrderForm && selectedMealData) {
    return (
      <div className="min-h-screen bg-white pb-28 max-w-[430px] mx-auto" dir="rtl">
        {/* Header */}
        <div className="px-6 pt-16 pb-8 border-b border-gray-100">
          <button
            onClick={() => setShowOrderForm(false)}
            className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-900"
          >
            <ChevronRight className="w-5 h-5" />
            <span>رجوع</span>
          </button>
          <h1 className="text-[#2D2D2D] text-2xl font-bold">تأكيد الطلب</h1>
        </div>

        <div className="px-6 py-6 space-y-6">
          {/* Meal Info */}
          <div>
            <div className="flex items-start gap-3 mb-4">
              <span className="text-4xl">{mealCategories.find(c => c.id === selectedCategory)?.emoji}</span>
              <div className="flex-1">
                <h3 className="text-[#2D2D2D] font-bold text-lg mb-1">{selectedMeal}</h3>
                <p className="text-gray-500 text-sm mb-2">{selectedMealData.description}</p>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-[#FF9800] fill-[#FF9800]" />
                  <span className="text-sm font-semibold">{selectedMealData.rating}</span>
                </div>
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center justify-between border border-gray-200 rounded-2xl p-4">
              <span className="text-[#2D2D2D] font-semibold">الكمية</span>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 border border-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-50"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-lg font-bold min-w-[2rem] text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 border border-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-50"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Delivery Info */}
          <div className="space-y-4">
            <div>
              <label className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <MapPin className="w-4 h-4" />
                عنوان التوصيل
              </label>
              <input
                type="text"
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                className="w-full border border-gray-200 rounded-2xl py-3 px-4 focus:border-[#4CAF50] focus:outline-none"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <Clock className="w-4 h-4" />
                وقت التوصيل
              </label>
              <select
                value={deliveryTime}
                onChange={(e) => setDeliveryTime(e.target.value)}
                className="w-full border border-gray-200 rounded-2xl py-3 px-4 focus:border-[#4CAF50] focus:outline-none"
              >
                <option>08:00 صباحاً</option>
                <option>09:00 صباحاً</option>
                <option>10:00 صباحاً</option>
                <option>11:00 صباحاً</option>
                <option>12:00 ظهراً</option>
                <option>13:00 مساءً</option>
                <option>14:00 مساءً</option>
                <option>15:00 مساءً</option>
                <option>16:00 مساءً</option>
                <option>17:00 مساءً</option>
                <option>18:00 مساءً</option>
                <option>19:00 مساءً</option>
                <option>20:00 مساءً</option>
                <option>21:00 مساءً</option>
              </select>
            </div>
          </div>

          {/* Total */}
          <div className="border border-gray-200 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">السعر × {quantity}</span>
              <span className="font-semibold">{selectedMealData.price * quantity} ر.س</span>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <span className="font-bold">الإجمالي</span>
              <span className="text-2xl font-bold text-[#4CAF50]">{selectedMealData.price * quantity} ر.س</span>
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            className="w-full bg-[#4CAF50] hover:bg-[#388E3C] text-white font-bold py-4 rounded-2xl transition-colors"
          >
            تأكيد الطلب
          </button>
        </div>
      </div>
    );
  }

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
        <h1 className="text-[#2D2D2D] text-2xl font-bold">اختر وجبتك</h1>
      </div>

      <div className="px-6 py-6">
        {/* Categories */}
        <div className="mb-8">
          <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
            {mealCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  setSelectedCategory(category.id);
                  setSelectedMeal(null);
                }}
                className={`flex-shrink-0 px-4 py-2 rounded-full border transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-[#4CAF50] text-white border-[#4CAF50]'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                }`}
              >
                <span className="mr-2">{category.emoji}</span>
                {category.title}
              </button>
            ))}
          </div>
        </div>

        {/* Meals */}
        <div className="space-y-4">
          {currentMeals.map((meal) => (
            <button
              key={meal.name}
              onClick={() => handleSelectMeal(meal.name)}
              className="w-full border border-gray-200 rounded-2xl p-4 hover:border-gray-300 transition-colors text-right"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-[#2D2D2D] font-bold mb-1">{meal.name}</h3>
                  <p className="text-gray-500 text-sm mb-2">{meal.description}</p>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-[#FF9800] fill-[#FF9800]" />
                    <span className="text-sm font-semibold">{meal.rating}</span>
                  </div>
                </div>
                <div className="text-[#4CAF50] font-bold text-lg mr-4">{meal.price} ر.س</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}