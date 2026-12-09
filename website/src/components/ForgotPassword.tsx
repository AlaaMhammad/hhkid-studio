import { useState } from 'react';
import { ChevronRight, Mail, CheckCircle, KeyRound } from 'lucide-react';

interface ForgotPasswordProps {
  onBack: () => void;
}

export function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center p-6 max-w-[430px] mx-auto" dir="rtl">
        <div className="w-full">
          {/* Success State */}
          <div className="bg-white rounded-3xl p-8 shadow-xl text-center">
            {/* Success Icon */}
            <div className="mb-6 flex justify-center">
              <div className="w-20 h-20 bg-[#4CAF50]/10 rounded-full flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-[#4CAF50]" />
              </div>
            </div>

            <h2 className="text-2xl font-bold text-[#2D2D2D] mb-3">تم إرسال الرابط!</h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-8">
              تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني. يرجى التحقق من صندوق الوارد.
            </p>

            <button
              onClick={onBack}
              className="w-full bg-gradient-to-r from-[#4CAF50] to-[#388E3C] hover:from-[#388E3C] hover:to-[#2E7D32] text-white font-bold py-4 rounded-2xl transition-all shadow-lg"
            >
              العودة لتسجيل الدخول
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center p-6 max-w-[430px] mx-auto" dir="rtl">
      <div className="w-full">
        {/* Header */}
        <button
          onClick={onBack}
          className="mb-8 flex items-center gap-2 group"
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
              <KeyRound className="w-10 h-10 text-white" />
            </div>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-[#2D2D2D] mb-2">نسيت كلمة المرور؟</h1>
            <p className="text-gray-600 text-sm">
              أدخل بريدك الإلكتروني وسنرسل لك رابط لإعادة تعيين كلمة المرور
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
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

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-[#4CAF50] to-[#388E3C] hover:from-[#388E3C] hover:to-[#2E7D32] text-white font-bold py-4 rounded-2xl transition-all shadow-lg disabled:opacity-50"
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>جاري الإرسال...</span>
                </div>
              ) : (
                <span>إرسال رابط إعادة التعيين</span>
              )}
            </button>
          </form>

          {/* Info */}
          <div className="mt-6 bg-[#4CAF50]/10 rounded-2xl p-4">
            <p className="text-xs text-gray-600 text-center leading-relaxed">
              💡 تحقق من مجلد البريد المزعج إذا لم تجد الرسالة في صندوق الوارد
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
