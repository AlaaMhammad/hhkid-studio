import { LogOut, ShoppingBag, Star, Clock, Trash2, ChevronLeft } from 'lucide-react';
import { User } from '../App';
import profileImage from 'figma:asset/45b33d4f0f850ef787f5b7d59d433f9263136a87.png';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  onDeleteAccount: () => void;
  onAccountInfo: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function Profile({ user, onLogout, onDeleteAccount, onAccountInfo, onHelp, onPrivacy, onTerms }: ProfileProps) {
  const stats = {
    totalOrders: 12,
    favoriteCategory: 'إفطار صحي',
    completedOrders: 9
  };

  const menuItems = [
    { label: 'إعدادات الحساب', icon: '⚙️', onClick: onAccountInfo },
    { label: 'المساعدة والدعم', icon: '💡', onClick: onHelp },
    { label: 'سياسة الخصوصية', icon: '🔒', onClick: onPrivacy },
    { label: 'الشروط والأحكام', icon: '📜', onClick: onTerms }
  ];

  return (
    <div className="min-h-screen bg-white pb-28 max-w-[430px] mx-auto" dir="rtl">
      {/* Header */}
      <div className="px-6 pt-16 pb-8 border-b border-gray-100">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-gray-200">
            <img 
              src={profileImage} 
              alt={user.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <h2 className="text-[#2D2D2D] text-xl font-bold mb-1">{user.name}</h2>
            <p className="text-gray-500 text-sm">{user.email}</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Stats */}
        <div className="mb-8">
          <h3 className="text-[#2D2D2D] font-bold mb-4">الإحصائيات</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center border border-gray-200 rounded-2xl p-4">
              <ShoppingBag className="w-6 h-6 text-[#4CAF50] mx-auto mb-2" />
              <p className="text-2xl font-bold text-[#2D2D2D] mb-1">{stats.totalOrders}</p>
              <p className="text-xs text-gray-500">إجمالي</p>
            </div>
            <div className="text-center border border-gray-200 rounded-2xl p-4">
              <Star className="w-6 h-6 text-[#FF9800] mx-auto mb-2" />
              <p className="text-2xl font-bold text-[#2D2D2D] mb-1">{stats.completedOrders}</p>
              <p className="text-xs text-gray-500">مكتملة</p>
            </div>
            <div className="text-center border border-gray-200 rounded-2xl p-4">
              <Clock className="w-6 h-6 text-[#2196F3] mx-auto mb-2" />
              <p className="text-2xl font-bold text-[#2D2D2D] mb-1">3</p>
              <p className="text-xs text-gray-500">نشطة</p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-2 mb-8">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={item.onClick}
              className="w-full border border-gray-200 rounded-2xl p-4 hover:bg-gray-50 transition-colors flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{item.icon}</span>
                <span className="text-[#2D2D2D] font-semibold">{item.label}</span>
              </div>
              <ChevronLeft className="w-5 h-5 text-gray-400" />
            </button>
          ))}
        </div>

        {/* Logout Button */}
        <button
          onClick={onLogout}
          className="w-full bg-[#4CAF50] hover:bg-[#388E3C] text-white font-bold py-4 rounded-2xl transition-colors mb-3"
        >
          <div className="flex items-center justify-center gap-2">
            <LogOut className="w-5 h-5" />
            <span>تسجيل الخروج</span>
          </div>
        </button>

        {/* Delete Account Button */}
        <button
          onClick={onDeleteAccount}
          className="w-full border border-gray-200 text-gray-500 hover:border-red-200 hover:bg-red-50 hover:text-red-500 py-3 rounded-2xl transition-colors"
        >
          <div className="flex items-center justify-center gap-2">
            <Trash2 className="w-4 h-4" />
            <span className="text-sm font-semibold">حذف الحساب</span>
          </div>
        </button>

        {/* App Version */}
        <div className="text-center mt-8">
          <p className="text-gray-400 text-xs">HHKid Studio v1.0.0</p>
        </div>
      </div>
    </div>
  );
}
