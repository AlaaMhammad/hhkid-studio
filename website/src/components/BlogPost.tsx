import { ChevronRight, Clock, User, Share2, Globe, Twitter, Linkedin } from 'lucide-react';
import { blogPosts } from '../blogData';

interface BlogPostProps {
  postId: string;
  onBack: () => void;
}

export function BlogPost({ postId, onBack }: BlogPostProps) {
  const post = blogPosts.find(p => p.id === postId);

  if (!post) {
    return (
      <div className="min-h-screen bg-white max-w-[430px] mx-auto flex items-center justify-center" dir="rtl">
        <div className="text-center p-6">
          <h2 className="text-2xl font-bold text-[#2D2D2D] mb-4">المقال غير موجود</h2>
          <button
            onClick={onBack}
            className="bg-[#4CAF50] text-white px-6 py-3 rounded-xl font-semibold"
          >
            العودة للمدونة
          </button>
        </div>
      </div>
    );
  }

  // Convert markdown-style content to JSX
  const renderContent = (content: string) => {
    const lines = content.trim().split('\n');
    const elements: JSX.Element[] = [];
    let key = 0;

    lines.forEach((line, index) => {
      // Headers
      if (line.startsWith('# ')) {
        elements.push(
          <h1 key={key++} className="text-2xl font-black text-[#2D2D2D] mb-4 mt-6">
            {line.replace('# ', '')}
          </h1>
        );
      } else if (line.startsWith('## ')) {
        elements.push(
          <h2 key={key++} className="text-xl font-bold text-[#2D2D2D] mb-3 mt-6">
            {line.replace('## ', '')}
          </h2>
        );
      } else if (line.startsWith('### ')) {
        elements.push(
          <h3 key={key++} className="text-lg font-bold text-[#2D2D2D] mb-2 mt-4">
            {line.replace('### ', '')}
          </h3>
        );
      }
      // Bold text with links
      else if (line.includes('**[') && line.includes('](') && line.includes(')**')) {
        const text = line.replace(/\*\*/g, '');
        const linkMatch = text.match(/\[([^\]]+)\]\(([^)]+)\)/);
        if (linkMatch) {
          const beforeLink = text.substring(0, text.indexOf('['));
          const afterLink = text.substring(text.indexOf(')') + 1);
          elements.push(
            <p key={key++} className="text-gray-700 mb-3 leading-relaxed">
              {beforeLink}
              <a
                href={linkMatch[2]}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4CAF50] font-bold hover:underline"
              >
                {linkMatch[1]}
              </a>
              {afterLink}
            </p>
          );
        }
      }
      // Links
      else if (line.includes('[') && line.includes('](') && line.includes(')')) {
        const parts = line.split(/(\[[^\]]+\]\([^)]+\))/g);
        elements.push(
          <p key={key++} className="text-gray-700 mb-3 leading-relaxed">
            {parts.map((part, i) => {
              const linkMatch = part.match(/\[([^\]]+)\]\(([^)]+)\)/);
              if (linkMatch) {
                return (
                  <a
                    key={i}
                    href={linkMatch[2]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#4CAF50] font-semibold hover:underline"
                  >
                    {linkMatch[1]}
                  </a>
                );
              }
              return part;
            })}
          </p>
        );
      }
      // Bold text
      else if (line.includes('**')) {
        const parts = line.split('**');
        elements.push(
          <p key={key++} className="text-gray-700 mb-3 leading-relaxed">
            {parts.map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part))}
          </p>
        );
      }
      // Code blocks
      else if (line.startsWith('```')) {
        // Skip code block markers for simplicity
      }
      // Bullet points
      else if (line.startsWith('- ')) {
        elements.push(
          <li key={key++} className="text-gray-700 mb-2 mr-6">
            {line.replace('- ', '')}
          </li>
        );
      }
      // Horizontal rule
      else if (line.trim() === '---') {
        elements.push(<hr key={key++} className="my-6 border-gray-200" />);
      }
      // Regular paragraphs
      else if (line.trim() && !line.startsWith('`')) {
        elements.push(
          <p key={key++} className="text-gray-700 mb-3 leading-relaxed">
            {line}
          </p>
        );
      }
      // Empty lines
      else if (!line.trim()) {
        elements.push(<div key={key++} className="h-2"></div>);
      }
    });

    return elements;
  };

  return (
    <div className="min-h-screen bg-white w-full mx-auto pb-12" dir="rtl">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
          >
            <ChevronRight className="w-5 h-5" />
            <span className="text-base md:text-lg">رجوع</span>
          </button>
        </div>
      </div>

      {/* Featured Image */}
      <div className="relative h-56 md:h-80 lg:h-96 overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4 max-w-4xl mx-auto">
          <span className="inline-block bg-[#4CAF50] text-white px-3 py-1 rounded-lg text-xs md:text-sm font-bold mb-2">
            {post.category}
          </span>
        </div>
      </div>

      {/* Article Header */}
      <div className="px-6 py-6 md:py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-black text-[#2D2D2D] mb-4 md:mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Meta */}
          <div className="flex items-center gap-4 md:gap-6 mb-4 md:mb-6 text-sm md:text-base text-gray-600 pb-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 md:w-5 md:h-5" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 md:w-5 md:h-5" />
              <span>{post.readTime}</span>
            </div>
          </div>

          {/* Hoska Dev Badge */}
          <div className="mb-6 md:mb-8 bg-[#4CAF50]/10 border border-[#4CAF50]/20 rounded-2xl p-4 md:p-6">
            <div className="flex items-center gap-3">
              <Globe className="w-8 h-8 md:w-12 md:h-12 text-[#4CAF50]" />
              <div className="flex-1">
                <p className="text-sm md:text-base text-gray-700 mb-1">
                  مقال تقني من فريق
                </p>
                <a
                  href="https://hoskadev.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#4CAF50] font-bold text-lg md:text-2xl hover:underline"
                >
                  Hoska Dev
                </a>
              </div>
            </div>
          </div>

          {/* Content */}
          <article className="prose prose-sm md:prose-base lg:prose-lg max-w-none">
            {renderContent(post.content)}
          </article>

          {/* Share */}
          <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-gray-200">
            <h3 className="font-bold text-[#2D2D2D] text-base md:text-lg mb-4 flex items-center gap-2">
              <Share2 className="w-5 h-5 md:w-6 md:h-6" />
              شارك المقال
            </h3>
            <div className="flex gap-3">
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent('https://hhkidstudio.site')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 border border-gray-200 rounded-xl py-3 md:py-4 px-4 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
              >
                <Twitter className="w-5 h-5 md:w-6 md:h-6 text-[#1DA1F2]" />
                <span className="text-sm md:text-base font-semibold">Twitter</span>
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent('https://hhkidstudio.site')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 border border-gray-200 rounded-xl py-3 md:py-4 px-4 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
              >
                <Linkedin className="w-5 h-5 md:w-6 md:h-6 text-[#0077B5]" />
                <span className="text-sm md:text-base font-semibold">LinkedIn</span>
              </a>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-8 bg-gradient-to-br from-[#4CAF50] to-[#388E3C] rounded-2xl p-6 md:p-8 text-center">
            <h3 className="text-white font-bold text-lg md:text-xl mb-2">هل أعجبك المقال؟</h3>
            <p className="text-white/90 text-sm md:text-base mb-4">
              تابع المزيد من المقالات التقنية على موقع Hoska Dev
            </p>
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-[#4CAF50] font-bold px-6 md:px-8 py-3 md:py-4 text-base md:text-lg rounded-xl transition-colors"
            >
              <Globe className="w-5 h-5 md:w-6 md:h-6" />
              <span>زيارة موقع Hoska Dev</span>
            </a>
          </div>

          {/* Author Info */}
          <div className="mt-6 border border-gray-200 rounded-2xl p-5 md:p-6">
            <h3 className="font-bold text-[#2D2D2D] text-base md:text-lg mb-3">عن الكاتب</h3>
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-[#4CAF50] rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-lg md:text-2xl">HD</span>
              </div>
              <div className="flex-1">
                <p className="font-bold text-[#2D2D2D] text-base md:text-lg mb-1">{post.author}</p>
                <p className="text-gray-600 text-sm md:text-base mb-3">
                  فريق متخصص في تطوير تطبيقات الويب والموبايل الحديثة
                </p>
                <div className="flex gap-2 flex-wrap">
                  <a
                    href="https://hoskadev.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#4CAF50] text-sm md:text-base font-semibold hover:underline flex items-center gap-1"
                  >
                    <Globe className="w-4 h-4" />
                    الموقع
                  </a>
                  <span className="text-gray-300">•</span>
                  <a
                    href="https://twitter.com/hoskadev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#4CAF50] text-sm md:text-base font-semibold hover:underline flex items-center gap-1"
                  >
                    <Twitter className="w-4 h-4" />
                    Twitter
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}