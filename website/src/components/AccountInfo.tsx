import { ChevronRight, User as UserIcon, Mail, Camera, Save } from 'lucide-react';
import { useState } from 'react';
import { User } from '../App';
import profileImage from 'figma:asset/45b33d4f0f850ef787f5b7d59d433f9263136a87.png';

interface AccountInfoProps {
  user: User;
  onBack: () => void;
  onUpdateUser: (user: User) => void;
}

export function AccountInfo({ user, onBack, onUpdateUser }: AccountInfoProps) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [photoURL, setPhotoURL] = useState(user.photoURL);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      onUpdateUser({ name, email, photoURL });
      setIsEditing(false);
      setIsSaving(false);
    }, 1000);
  };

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
        <h1 className="text-[#2D2D2D] text-2xl font-bold">معلومات الحساب</h1>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {/* Profile Photo */}
        <div className="mb-8 text-center">
          <div className="relative inline-block mb-4">
            <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-200">
              <img 
                src={profileImage} 
                alt={name}
                className="w-full h-full object-cover"
              />
            </div>
            <button 
              className="absolute -bottom-1 -right-1 p-2 bg-[#4CAF50] hover:bg-[#388E3C] rounded-full transition-colors"
              onClick={() => setIsEditing(true)}
            >
              <Camera className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-4">
          {/* Name Field */}
          <div>
            <label className="block text-sm text-gray-600 mb-2">
              الاسم الكامل
            </label>
            <div className="relative">
              <UserIcon className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setIsEditing(true);
                }}
                className="w-full border border-gray-200 rounded-2xl py-3 pr-12 pl-4 focus:border-[#4CAF50] focus:outline-none"
                placeholder="أدخل اسمك"
              />
            </div>
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-sm text-gray-600 mb-2">
              البريد الإلكتروني
            </label>
            <div className="relative">
              <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setIsEditing(true);
                }}
                className="w-full border border-gray-200 rounded-2xl py-3 pr-12 pl-4 focus:border-[#4CAF50] focus:outline-none"
                placeholder="example@email.com"
              />
            </div>
          </div>

          {/* Save Button */}
          {isEditing && (
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="w-full bg-[#4CAF50] hover:bg-[#388E3C] text-white font-bold py-4 rounded-2xl transition-colors disabled:opacity-50"
            >
              {isSaving ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>جاري الحفظ...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <Save className="w-5 h-5" />
                  <span>حفظ التغييرات</span>
                </div>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}