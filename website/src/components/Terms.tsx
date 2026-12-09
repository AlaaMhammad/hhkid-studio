import { ChevronRight, FileText, CheckCircle2, Scale, AlertCircle, Shield, XCircle, RefreshCw } from 'lucide-react';

interface TermsProps {
  onBack: () => void;
}

const sections = [
  {
    icon: CheckCircle2,
    title: 'قبول الشروط',
    content: 'باستخدامك لخدمات HHKid Studio، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى عدم استخدام خدماتنا.',
    emoji: '✅'
  },
  {
    icon: Scale,
    title: 'الخدمات المقدمة',
    content: 'نقدم خدمة توصيل وجبات صحية طازجة حسب الطلب. نحتفظ بالحق في تعديل أو إيقاف أي خدمة دون إشعار مسبق. نبذل قصارى جهدنا لضمان جودة الوجبات وتوصيلها في الوقت المحدد.',
    emoji: '🥗'
  },
  {
    icon: AlertCircle,
    title: 'الطلبات والأسعار',
    content: 'جميع الأسعار المعروضة بالريال السعودي وقابلة للتغيير دون إشعار مسبق. يجب تأكيد الطلب خلال 24 ساعة. نحتفظ بالحق في رفض أو إلغاء أي طلب لأسباب تشمل عدم توفر المنتج أو أخطاء في السعر.',
    emoji: '💰'
  },
  {
    icon: RefreshCw,
    title: 'سياسة الإلغاء والاسترجاع',
    content: 'يمكن إلغاء الطلب قبل بدء التحضير. لا يمكن استرجاع المبلغ بعد بدء تحضير الوجبة. في حالة وجود مشكلة في جودة الوجبة، يرجى التواصل معنا خلال ساعة من الاستلام.',
    emoji: '🔄'
  },
  {
    icon: Shield,
    title: 'المسؤولية',
    content: 'نلتزم بتقديم وجبات عالية الجودة ومطابقة لمعايير الصحة والسلامة. لسنا مسؤولين عن أي حساسية غذائية لم يتم الإبلاغ عنها مسبقاً. يجب على العميل التحقق من مكونات الوجبة قبل الطلب.',
    emoji: '🛡️'
  },
  {
    icon: XCircle,
    title: 'الاستخدام المحظور',
    content: 'يُحظر استخدام التطبيق لأي أغراض غير قانونية أو غير مصرح بها. يُحظر محاولة الوصول غير المصرح به إلى أي جزء من التطبيق أو خوادمنا. أي انتهاك لهذه الشروط قد يؤدي إلى إنهاء حسابك.',
    emoji: '⛔'
  }
];

export function Terms({ onBack }: TermsProps) {
  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-28 max-w-[430px] mx-auto" dir="rtl">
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
          <div className="w-16 h-16 bg-gradient-to-br from-[#FF9800] to-[#FF5722] rounded-2xl flex items-center justify-center shadow-md">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#2D2D2D] mb-1">الشروط والأحكام</h1>
            <p className="text-gray-500 text-sm">يرجى القراءة بعناية</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 mt-6">
        {/* Intro Card */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-12 h-12 bg-[#FF9800]/10 rounded-2xl flex items-center justify-center">
              <span className="text-2xl">📜</span>
            </div>
            <div className="flex-1">
              <h2 className="text-[#2D2D2D] font-bold text-base mb-3">مقدمة</h2>
              <p className="text-gray-500 text-sm leading-relaxed">
                مرحباً بك في HHKid Studio. هذه الشروط والأحكام تحكم استخدامك لخدماتنا. يرجى قراءتها بعناية قبل البدء باستخدام التطبيق.
              </p>
            </div>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-4">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <div key={index} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#FF9800]/10 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-[#FF9800]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-[#2D2D2D] font-bold text-base mb-2 flex items-center gap-2">
                        {section.title}
                        <span className="text-lg">{section.emoji}</span>
                      </h3>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed pr-16">
                    {section.content}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Important Notice */}
        <div className="mt-6 bg-gradient-to-br from-[#FF9800] to-[#FF5722] rounded-2xl p-6 text-white">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <span className="text-2xl">⚠️</span>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-base mb-2">ملاحظة مهمة</h3>
              <p className="text-white/90 text-sm leading-relaxed">
                باستمرارك في استخدام خدماتنا، فإنك تقر بأنك قد قرأت وفهمت ووافقت على جميع الشروط والأحكام المذكورة أعلاه.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-6 bg-white rounded-2xl border border-gray-100 p-5">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-10 h-10 bg-[#4CAF50]/10 rounded-xl flex items-center justify-center">
              <span className="text-xl">📧</span>
            </div>
            <div className="flex-1">
              <h3 className="text-[#2D2D2D] font-bold text-sm mb-2">للاستفسارات</h3>
              <p className="text-gray-700 text-sm leading-relaxed mb-3">
                إذا كان لديك أي استفسار حول الشروط والأحكام، يرجى التواصل معنا عبر:
              </p>
              <p className="text-[#4CAF50] font-semibold mt-2 text-sm">
                demo@hhkidstudio.site
              </p>
            </div>
          </div>
        </div>

        {/* Last Update */}
        <div className="mt-6 text-center pb-4">
          <p className="text-gray-400 text-xs">
            آخر تحديث: 8 مارس 2026
          </p>
        </div>
      </div>
    </div>
  );
}