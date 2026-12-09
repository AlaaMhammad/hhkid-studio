import { ChevronRight, Shield, Lock, Eye, Database, UserCheck, FileText } from 'lucide-react';

interface PrivacyProps {
  onBack: () => void;
}

const sections = [
  {
    icon: Database,
    title: 'جمع المعلومات',
    content: 'نقوم بجمع المعلومات التي تقدمها لنا عند إنشاء حساب أو تقديم طلب، بما في ذلك: الاسم، البريد الإلكتروني، رقم الهاتف، وعنوان التوصيل. هذه المعلومات ضرورية لتقديم خدمة التوصيل.',
    emoji: '📊'
  },
  {
    icon: Lock,
    title: 'استخدام المعلومات',
    content: 'نستخدم معلوماتك لمعالجة طلباتك، التواصل معك بخصوص الطلبات، تحسين خدماتنا، وإرسال إشعارات حول حالة الطلب. لن نستخدم معلوماتك لأغراض تسويقية دون موافقتك.',
    emoji: '🔐'
  },
  {
    icon: Shield,
    title: 'حماية البيانات',
    content: 'نتخذ تدابير أمنية صارمة لحماية معلوماتك الشخصية من الوصول غير المصرح به، التغيير، الإفصاح أو التدمير. نستخدم تقنيات التشفير وبروتوكولات الأمان المتقدمة.',
    emoji: '🛡️'
  },
  {
    icon: Eye,
    title: 'مشاركة المعلومات',
    content: 'لا نبيع أو نؤجر أو نشارك معلوماتك الشخصية مع أطراف ثالثة لأغراض تسويقية. قد نشارك معلومات محدودة مع شركاء التوصيل لإتمام طلبك فقط.',
    emoji: '👁️'
  },
  {
    icon: UserCheck,
    title: 'حقوقك',
    content: 'يحق لك الوصول إلى معلوماتك الشخصية، تحديثها، أو حذفها في أي وقت. يمكنك أيضاً طلب نسخة من بياناتك أو إلغاء حسابك من خلال إعدادات التطبيق.',
    emoji: '✅'
  },
  {
    icon: FileText,
    title: 'ملفات تعريف الارتباط',
    content: 'نستخدم ملفات تعريف الارتباط (Cookies) لتحسين تجربتك في التطبيق، حفظ تفضيلاتك، وتحليل استخدام التطبيق. يمكنك التحكم في إعدادات ملفات تعريف الارتباط من متصفحك.',
    emoji: '🍪'
  }
];

export function Privacy({ onBack }: PrivacyProps) {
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
          <div className="w-16 h-16 bg-gradient-to-br from-[#4CAF50] to-[#388E3C] rounded-2xl flex items-center justify-center shadow-md">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#2D2D2D] mb-1">سياسة الخصوصية</h1>
            <p className="text-gray-500 text-sm">حماية بياناتك أولويتنا</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 mt-6">
        {/* Intro Card */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-12 h-12 bg-[#4CAF50]/10 rounded-2xl flex items-center justify-center">
              <span className="text-2xl">🛡️</span>
            </div>
            <div className="flex-1">
              <h2 className="text-[#2D2D2D] font-bold text-base mb-3">التزامنا بالخصوصية</h2>
              <p className="text-gray-500 text-sm leading-relaxed">
                في HHKid Studio، نحن ملتزمون بحماية خصوصيتك وأمان معلوماتك الشخصية. نوضح لك في هذه السياسة كيفية جمع واستخدام وحماية بياناتك.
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
                    <div className="flex-shrink-0 w-12 h-12 bg-[#4CAF50]/10 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-[#4CAF50]" />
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

        {/* Contact Info */}
        <div className="mt-6 bg-gradient-to-br from-[#4CAF50] to-[#388E3C] rounded-2xl p-6 text-white">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <span className="text-2xl">📧</span>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-base mb-2">تواصل معنا</h3>
              <p className="text-white/90 text-sm leading-relaxed mb-3">
                إذا كان لديك أي استفسار حول سياسة الخصوصية، يرجى التواصل معنا عبر:
              </p>
              <p className="text-white font-semibold mt-2 text-sm">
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