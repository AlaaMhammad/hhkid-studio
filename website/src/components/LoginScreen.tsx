import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (email: string, password: string) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
  onBack?: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onPrivacy, onTerms, onBack }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      onLogin(email, password);
      setIsLoading(false);
    }, 1000);
  };

  const handleDemoLogin = () => {
    setEmail('demo@hhkidstudio.site');
    setPassword('123456');
    setIsLoading(true);
    setTimeout(() => {
      onLogin('demo@hhkidstudio.site', '123456');
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col max-w-[430px] mx-auto" dir="rtl">
      {/* Back to Website Button */}
      {onBack && (
        <div className="px-6 pt-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
          >
            <ChevronRight className="w-5 h-5" />
            <span className="text-sm">رجوع للموقع</span>
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex-1 flex flex-col justify-center px-6 py-12">
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-[#4CAF50] rounded-3xl flex items-center justify-center mx-auto mb-6">
            <span className="text-5xl">🥗</span>
          </div>
          <h1 className="text-3xl font-bold text-[#2D2D2D] mb-2">
            HHKid Studio
          </h1>
          <p className="text-gray-500">توصيل أكل صحي</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-sm text-gray-600 mb-2">
              البريد الإلكتروني
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-200 rounded-2xl py-3 px-4 focus:border-[#4CAF50] focus:outline-none"
              placeholder="example@email.com"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-gray-600 mb-2">
              كلمة المرور
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-200 rounded-2xl py-3 px-4 focus:border-[#4CAF50] focus:outline-none"
              placeholder="••••••••"
              required
            />
          </div>

          {/* Forgot Password */}
          <div className="text-left">
            <button
              type="button"
              onClick={onForgotPassword}
              className="text-[#4CAF50] text-sm hover:underline"
            >
              نسيت كلمة المرور؟
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-[#4CAF50] hover:bg-[#388E3C] text-white font-bold py-4 rounded-2xl transition-colors"
          >
            تسجيل الدخول
          </button>

          {/* Demo Account */}
          <button
            type="button"
            onClick={handleDemoLogin}
            className="w-full border border-gray-200 hover:bg-gray-50 text-gray-700 font-semibold py-4 rounded-2xl transition-colors"
          >
            تجربة الحساب التجريبي
          </button>
        </form>

        {/* Sign Up */}
        <div className="text-center mt-8">
          <span className="text-gray-500 text-sm">ليس لديك حساب؟ </span>
          <button
            onClick={onSignUp}
            className="text-[#4CAF50] text-sm font-semibold hover:underline"
          >
            إنشاء حساب
          </button>
        </div>

        {/* Footer Links */}
        <div className="flex items-center justify-center gap-3 mt-8">
          <button
            onClick={onPrivacy}
            className="text-gray-400 hover:text-gray-600 text-xs"
          >
            سياسة الخصوصية
          </button>
          <span className="text-gray-300">•</span>
          <button
            onClick={onTerms}
            className="text-gray-400 hover:text-gray-600 text-xs"
          >
            الشروط والأحكام
          </button>
        </div>
      </div>
    </div>
  );
}