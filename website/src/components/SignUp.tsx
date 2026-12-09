import { useState } from 'react';
import { User as UserIcon, Mail, Lock, Eye, EyeOff, CheckCircle, ChevronRight } from 'lucide-react';
import { User } from '../App';
import profileImage from 'figma:asset/45b33d4f0f850ef787f5b7d59d433f9263136a87.png';

interface SignUpProps {
  onSignUp: (user: User) => void;
  onBack: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function SignUp({ onSignUp, onBack, onPrivacy, onTerms }: SignUpProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('كلمات المرور غير متطابقة');
      return;
    }

    if (password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    if (!acceptTerms) {
      setError('يجب الموافقة على الشروط والأحكام');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      const newUser: User = {
        name: name,
        email: email,
        photoURL: profileImage
      };
      onSignUp(newUser);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center p-6 max-w-[430px] mx-auto" dir="rtl">
      <div className="w-full">
        {/* Header */}
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 group"
        >
          <div className="p-2 bg-white rounded-xl group-hover:bg-gray-100 transition-all shadow-sm">
            <ChevronRight className="w-5 h-5 text-gray-600 group-hover:-translate-x-1 transition-transform" />
          </div>
          <span className="font-semibold text-gray-700">رجوع</span>
        </button>

        <div className="bg-white rounded-3xl p-8 shadow-xl">
          {/* Logo */}
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 bg-gradient-to-br from-[#4CAF50] to-[#388E3C] rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-4xl">🥗</span>
            </div>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-[#2D2D2D] mb-2">إنشاء حساب جديد</h1>
            <p className="text-gray-600 text-sm">انضم إلينا واستمتع بوجبات صحية لذيذة</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Field */}
            <div className="relative">
              <div className="absolute right-4 top-1/2 -translate-y-1/2 z-10">
                <UserIcon className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="الاسم الكامل"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-gray-50 border-2 border-gray-200 rounded-2xl py-4 pr-12 pl-4 text-[#2D2D2D] placeholder-gray-400 focus:border-[#4CAF50] focus:outline-none focus:bg-white transition-all"
                required
              />
            </div>

            {/* Email Field */}
            <div className="relative">
              <div className="absolute right-4 top-1/2 -translate-y-1/2 z-10">
                <Mail className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type="email"
                placeholder="البريد الإلكتروني"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-50 border-2 border-gray-200 rounded-2xl py-4 pr-12 pl-4 text-[#2D2D2D] placeholder-gray-400 focus:border-[#4CAF50] focus:outline-none focus:bg-white transition-all"
                required
              />
            </div>

            {/* Password Field */}
            <div className="relative">
              <div className="absolute right-4 top-1/2 -translate-y-1/2 z-10">
                <Lock className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="كلمة المرور"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-50 border-2 border-gray-200 rounded-2xl py-4 pr-12 pl-12 text-[#2D2D2D] placeholder-gray-400 focus:border-[#4CAF50] focus:outline-none focus:bg-white transition-all"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {/* Confirm Password Field */}
            <div className="relative">
              <div className="absolute right-4 top-1/2 -translate-y-1/2 z-10">
                <Lock className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="تأكيد كلمة المرور"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-gray-50 border-2 border-gray-200 rounded-2xl py-4 pr-12 pl-12 text-[#2D2D2D] placeholder-gray-400 focus:border-[#4CAF50] focus:outline-none focus:bg-white transition-all"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4">
                <p className="text-red-600 text-sm text-center">{error}</p>
              </div>
            )}

            {/* Terms Checkbox */}
            <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-2xl">
              <input
                type="checkbox"
                id="terms"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="mt-1 w-5 h-5 text-[#4CAF50] rounded focus:ring-[#4CAF50] cursor-pointer"
              />
              <label htmlFor="terms" className="text-sm text-gray-600 leading-relaxed cursor-pointer">
                أوافق على{' '}
                <button
                  type="button"
                  onClick={onTerms}
                  className="text-[#4CAF50] font-semibold hover:text-[#388E3C]"
                >
                  الشروط والأحكام
                </button>
                {' '}و{' '}
                <button
                  type="button"
                  onClick={onPrivacy}
                  className="text-[#4CAF50] font-semibold hover:text-[#388E3C]"
                >
                  سياسة الخصوصية
                </button>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-[#4CAF50] to-[#388E3C] hover:from-[#388E3C] hover:to-[#2E7D32] text-white font-bold py-4 rounded-2xl transition-all shadow-lg disabled:opacity-50"
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>جاري إنشاء الحساب...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <span>إنشاء الحساب</span>
                  <CheckCircle className="w-5 h-5" />
                </div>
              )}
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              لديك حساب بالفعل؟{' '}
              <button
                onClick={onBack}
                className="text-[#4CAF50] font-bold hover:text-[#388E3C] transition-colors"
              >
                تسجيل الدخول
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
