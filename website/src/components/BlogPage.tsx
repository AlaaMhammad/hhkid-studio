import { ArrowLeft, Clock, ChevronRight, BookOpen, TrendingUp } from 'lucide-react';
import { blogPosts } from '../blogData';

interface BlogPageProps {
  onBack: () => void;
  onSelectPost: (postId: string) => void;
}

export function BlogPage({ onBack, onSelectPost }: BlogPageProps) {
  return (
    <div className="min-h-screen bg-white w-full mx-auto" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#4CAF50] to-[#388E3C] pt-16 pb-12 px-6 md:pt-24 md:pb-16">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="mb-6 flex items-center gap-2 text-white hover:text-white/80"
          >
            <ChevronRight className="w-5 h-5" />
            <span className="text-base md:text-lg">رجوع</span>
          </button>
          
          <div className="text-center">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 md:w-10 md:h-10 text-white" />
            </div>
            <h1 className="text-white text-3xl md:text-5xl lg:text-6xl font-black mb-2">المدونة التقنية</h1>
            <p className="text-white/90 text-base md:text-xl">مقالات عن تطوير الويب والتقنية</p>
          </div>
        </div>
      </div>

      {/* Powered by Hoska Dev */}
      <div className="px-6 -mt-6 mb-8">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-4 md:p-6 max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-8 h-8 md:w-10 md:h-10 text-[#4CAF50]" />
            <div className="flex-1">
              <h3 className="font-bold text-[#2D2D2D] text-sm md:text-base">بقلم فريق</h3>
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4CAF50] font-bold text-base md:text-lg hover:underline"
              >
                Hoska Dev
              </a>
            </div>
            <ArrowLeft className="w-5 h-5 md:w-6 md:h-6 text-[#4CAF50]" />
          </div>
        </div>
      </div>

      {/* Blog Posts */}
      <div className="px-6 pb-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-[#2D2D2D] font-black text-xl md:text-2xl lg:text-3xl mb-6">أحدث المقالات</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {blogPosts.map((post) => (
              <button
                key={post.id}
                onClick={() => onSelectPost(post.id)}
                className="w-full border border-gray-200 rounded-2xl overflow-hidden hover:border-[#4CAF50] hover:shadow-xl transition-all text-right"
              >
                {/* Image */}
                <div className="relative h-48 md:h-56 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-lg">
                    <span className="text-xs font-bold text-[#4CAF50]">{post.category}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 md:p-5">
                  <h3 className="text-[#2D2D2D] font-bold text-base md:text-lg mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm md:text-base mb-3 line-clamp-2">
                    {post.excerpt}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                    <span>{new Date(post.date).toLocaleDateString('ar-SA')}</span>
                  </div>

                  {/* Author */}
                  <div className="mt-3 pt-3 border-t border-gray-100 flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#4CAF50] rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">HD</span>
                    </div>
                    <span className="text-sm font-semibold text-gray-700">{post.author}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-8 bg-gradient-to-br from-[#4CAF50] to-[#388E3C] rounded-2xl p-6 md:p-8 text-center">
            <h3 className="text-white font-bold text-lg md:text-xl mb-2">هل لديك مشروع؟</h3>
            <p className="text-white/90 text-sm md:text-base mb-4">
              تواصل مع Hoska Dev لتحويل فكرتك إلى واقع
            </p>
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white hover:bg-gray-50 text-[#4CAF50] font-bold px-6 md:px-8 py-3 md:py-4 text-base md:text-lg rounded-xl transition-colors"
            >
              زيارة موقعنا
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}