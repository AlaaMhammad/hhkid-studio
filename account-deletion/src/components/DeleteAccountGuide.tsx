import { User, FileText, CheckCircle, AlertTriangle, ArrowDown } from "lucide-react";
import step1Image from "figma:asset/a522b49075edce70852ff61b3740f93e26b6cafb.png";
import step2Image from "figma:asset/d8283fe88de63a7e224fee72c83d3f48e9feb90e.png";
import step3Image from "figma:asset/d06c142a575d41697f36d7a1e4e9614e7559af87.png";
import logoImage from "figma:asset/394fd018d348f58e2ffe9fcc074d2cba72d6c4ef.png";

export function DeleteAccountGuide() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "اضغط على أيقونة الحساب",
      description: "في أسفل التطبيق، اضغط على أيقونة الحساب (أيقونة المستخدم في أقصى اليسار من شريط التنقل السفلي) للوصول إلى صفحة الملف الشخصي والإعدادات.",
      image: step1Image
    },
    {
      number: 2,
      icon: FileText,
      title: "ابحث عن زر حذف الحساب",
      description: 'قم بالتمرير للأسفل في صفحة الإعدادات، ثم اضغط على زر "حذف الحساب" مع أيقونة سلة المهملات في أسفل الصفحة.',
      image: step2Image
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "تأكيد حذف الحساب",
      description: 'ستظهر نافذة منبثقة لتأكيد الحذف. اقرأ التحذير ثم اضغط على زر "حذف الحساب" الأحمر لإتمام العملية، أو "إلغاء" للعودة.',
      image: step3Image
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-400 via-green-500 to-green-600 text-white py-16 px-4 shadow-lg">
        <div className="max-w-6xl mx-auto text-center">
          <img
            src={logoImage} 
            alt="HHKid Studio Logo" 
            className="w-64 h-64 mx-auto mb-6 object-contain drop-shadow-2xl"
          />
          <h1 className="text-4xl mb-2 font-bold">حذف الحساب على التطبيق</h1>
          <h2 className="text-3xl mb-1">HHKid Studio</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="bg-gradient-to-r from-red-50 to-red-100 border-r-4 border-red-500 p-6 rounded-3xl mb-12 flex gap-4 shadow-md">
          <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-red-800 text-lg mb-2 font-semibold">تحذير هام</h3>
            <p className="text-red-700">
              حذف حسابك إجراء نهائي ولا يمكن التراجع عنه. سيتم حذف جميع بياناتك ومعلوماتك الشخصية بشكل نهائي من HHKid Studio.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-shadow border border-green-100">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content Side */}
                  <div className="order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-green-600 text-white rounded-full flex items-center justify-center text-2xl font-bold flex-shrink-0 shadow-lg">
                        {step.number}
                      </div>
                      <step.icon className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-3xl text-gray-800 mb-4 font-bold">{step.title}</h3>
                    <p className="text-gray-700 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image Side */}
                  <div className="order-1 md:order-2">
                    <div className="relative">
                      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-4 shadow-inner">
                        <img
                          src={step.image} 
                          alt={`الخطوة ${step.number}`}
                          className="w-full h-auto rounded-2xl shadow-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-8">
                  <ArrowDown className="w-10 h-10 text-green-500 animate-bounce" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
