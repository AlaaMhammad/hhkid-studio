import { ChevronRight, HelpCircle } from 'lucide-react';
import { useState } from 'react';

interface HelpProps {
  onBack: () => void;
}

const faqs = [
  {
    question: 'كيف أطلب وجبة؟',
    answer: 'اضغط على "اطلب الآن" من القائمة السفلية، ثم اختر فئة الوجبة المناسبة، وحدد الوجبة والكمية، ثم أدخل عنوان التوصيل والوقت المفضل.',
    emoji: '🥗'
  },
  {
    question: 'ما هي أوقات التوصيل المتاحة؟',
    answer: 'نقدم خدمة التوصيل يومياً من الساعة 8 صباحاً حتى 11 مساءً. يمكنك اختيار الوقت المناسب لك عند إتمام الطلب.',
    emoji: '🕐'
  },
  {
    question: 'هل يمكنني إلغاء الطلب؟',
    answer: 'نعم، يمكنك إلغاء الطلب قبل بدء التحضير. بعد بدء التحضير، لا يمكن إلغاء الطلب أو استرجاع المبلغ.',
    emoji: '❌'
  },
  {
    question: 'كيف أعرف حالة طلبي؟',
    answer: 'يمكنك متابعة حالة طلبك من قسم "طلباتي" في القائمة السفلية. ستحصل على إشعارات بتحديثات الطلب (قيد التحضير، جاري التوصيل، تم التوصيل).',
    emoji: '📦'
  },
  {
    question: 'هل الوجبات مناسبة للحساسية الغذائية؟',
    answer: 'نوفر معلومات تفصيلية عن مكونات كل وجبة. يرجى التحقق من المكونات قبل الطلب والتواصل معنا إذا كان لديك أي حساسية غذائية.',
    emoji: '🌾'
  },
  {
    question: 'ما هي طرق الدفع المتاحة؟',
    answer: 'نقبل الدفع عند الاستلام (كاش) أو الدفع الإلكتروني عبر بطاقات الائتمان، مدى، Apple Pay، وSTC Pay.',
    emoji: '💳'
  },
  {
    question: 'هل توجد رسوم توصيل؟',
    answer: 'رسوم التوصيل تختلف حسب المنطقة والمسافة. سيتم عرض رسوم التوصيل قبل تأكيد الطلب. التوصيل مجاني للطلبات أكثر من 100 ريال.',
    emoji: '🚚'
  },
  {
    question: 'كيف أقوم بتحديث معلومات حسابي؟',
    answer: 'اذهب إلى "حسابي" من القائمة السفلية، ثم اضغط على "معلومات الحساب" لتحديث اسمك، بريدك الإلكتروني، أو صورة الملف الشخصي.',
    emoji: '👤'
  },
  {
    question: 'ماذا أفعل إذا كانت هناك مشكلة في الطلب؟',
    answer: 'إذا واجهت أي مشكلة في جودة الوجبة أو التوصيل، يرجى التواصل معنا فوراً عبر البريد الإلكتروني أو الهاتف المذكور أدناه.',
    emoji: '🆘'
  }
];

export function Help({ onBack }: HelpProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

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
          <div className="w-16 h-16 bg-gradient-to-br from-[#2196F3] to-[#1976D2] rounded-2xl flex items-center justify-center shadow-md">
            <HelpCircle className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#2D2D2D] mb-1">المساعدة</h1>
            <p className="text-gray-500 text-sm">الأسئلة الشائعة</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 mt-6">
        {/* Intro Card */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-12 h-12 bg-[#2196F3]/10 rounded-2xl flex items-center justify-center">
              <span className="text-2xl">💡</span>
            </div>
            <div className="flex-1">
              <h2 className="text-[#2D2D2D] font-bold text-base mb-3">كيف يمكننا مساعدتك؟</h2>
              <p className="text-gray-500 text-sm leading-relaxed">
                تصفح الأسئلة الشائعة أدناه للحصول على إجابات سريعة. إذا لم تجد ما تبحث عنه، لا تتردد في التواصل معنا.
              </p>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all"
            >
              <button
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                className="w-full p-5 flex items-start gap-3 text-right hover:bg-gray-50 transition-colors"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-[#2196F3]/10 rounded-xl flex items-center justify-center">
                  <span className="text-xl">{faq.emoji}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-[#2D2D2D] font-semibold text-sm mb-1">
                    {faq.question}
                  </h3>
                  {expandedIndex === index && (
                    <p className="text-gray-600 text-sm leading-relaxed mt-3 animate-in fade-in slide-in-from-top-2 duration-200">
                      {faq.answer}
                    </p>
                  )}
                </div>
                <div className="flex-shrink-0">
                  <div className={`w-6 h-6 flex items-center justify-center transition-transform ${
                    expandedIndex === index ? 'rotate-90' : ''
                  }`}>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>

        {/* Contact Card */}
        <div className="mt-6 bg-gradient-to-br from-[#4CAF50] to-[#388E3C] rounded-2xl p-6 text-white">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <span className="text-2xl">📞</span>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-base mb-2">تواصل معنا</h3>
              <p className="text-white/90 text-sm leading-relaxed mb-4">
                فريق الدعم متاح للمساعدة يومياً من 8 صباحاً حتى 11 مساءً
              </p>
              <div className="space-y-2">
                <p className="text-white font-semibold text-sm">
                  📧 demo@hhkidstudio.site
                </p>
                <p className="text-white font-semibold text-sm">
                  📱 +966 50 123 4567
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* App Version */}
        <div className="mt-6 text-center pb-4">
          <p className="text-gray-400 text-xs">
            HHKid Studio v1.0.0
          </p>
        </div>
      </div>
    </div>
  );
}